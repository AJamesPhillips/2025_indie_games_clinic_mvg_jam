import { useEffect, useRef, useState } from "preact/hooks"

import CONSTANTS from "../constants"
import { clamp } from "../utils/clamp"
import { HabitPatternLayer, HabitualPattern, ICharacterState, WORK_TYPE } from "./interface"
import pub_sub from "./pub_sub"


const { CHARACTER_INITIAL_STATE } = CONSTANTS

class _CharacterState
{
    private _energy_level = CHARACTER_INITIAL_STATE.energy_level
    private _position_x = 0
    private _current_emotional_state = 0.1
    private _habit_pattern_layers: HabitPatternLayer[] = JSON.parse(JSON.stringify(CHARACTER_INITIAL_STATE.habit_pattern_layers))
    private _habitual: HabitualPattern = get_default_habitual_patten(CHARACTER_INITIAL_STATE)
    private _progress = 0 // integer

    private _active_working: WORK_TYPE = false

    private _history: ICharacterState[] = []

    step()
    {
        this._energy_level = (
            CONSTANTS.CHARACTER_ENERGY_GAIN
            + (this._energy_level + this.work_effect_on_energy_level) * (1 + this.depresziety_effect_on_energy_level)
            // (this.work_effect_on_energy_level)// * (1 + this.depresziety_effect_on_energy_level)
        )

        this._energy_level = clamp(this._energy_level, 0, 1)
    }

    start_working(task: WORK_TYPE)
    {
        this._active_working = task
    }

    private get depresziety_effect_on_energy_level(): number
    {
        return Math.max(0, this.depresziety - this._current_emotional_state) * CONSTANTS.CHARACTER_DEPRESZIETY_EFFECT_ON_ENERGY_LEVEL
    }

    private get igitation_effect_on_energy_level(): number
    {
        return Math.max(0, this._current_emotional_state - (1 - this.igitation)) * CONSTANTS.CHARACTER_IGITATION_EFFECT_ON_ENERGY_LEVEL
    }

    // Anticipatory anxiety covered by depresziety and igitation, this is just
    // the negative effect of working whilst feeling in a bad state about
    // everything including the work.
    private get work_effect_on_energy_level(): number
    {
        return this._active_working
            ? (this.depresziety_effect_on_energy_level + this.igitation_effect_on_energy_level)
            : 0
    }

    get energy_level() { return this._energy_level }
    get position_x() { return this._position_x }
    get current_emotional_state() { return this._current_emotional_state }
    get progress() { return this._progress }
    get active_working() { return this._active_working }

    get depresziety() { return this._habitual.depresziety.current }
    get igitation() { return this._habitual.igitation.current }

    private make_progress()
    {
        if (this._habitual.depresziety.current > 0.01 || this._habitual.igitation.current > 0.01) return
        if (this._progress >= this._habit_pattern_layers.length - 1) return
        this._progress += 1
    }

    // This is the difficulty that the character is currently facing (not the
    // game difficulty).
    get difficulty(): number
    {
        return 0
    }
}

export const __testing_CharacterState = _CharacterState



const { HOUSE_LENGTH } = CONSTANTS


export function get_default_habitual_patten(state: typeof CHARACTER_INITIAL_STATE): HabitualPattern
{
    const layer = state.habit_pattern_layers[0]!
    return {
        depresziety: { current: layer.depresziety, target: layer.depresziety },
        equanimity: { current: layer.equanimity, target: layer.equanimity },
        igitation: { current: layer.igitation, target: layer.igitation },
    }
}


export function CharacterState()
{
    const [state, set_state] = useState(CHARACTER_INITIAL_STATE)

    const habitual_ref = useRef<HabitualPattern>(get_default_habitual_patten(CHARACTER_INITIAL_STATE))

    let movement_speed = 0.02
    const layer = state.habit_pattern_layers[0]!

    if (layer.depresziety)
    {
        const depresziety_movement = 1 - (clamp(layer.depresziety - state.current_emotional_state, 0, 1) / layer.depresziety)
        movement_speed += 0.1 * depresziety_movement
    }

    if (layer.igitation)
    {
        const igitation_start = (1 - layer.igitation)
        const igitation_movement = clamp(state.current_emotional_state - igitation_start, 0, 1) / layer.igitation
        movement_speed += 0.6 * igitation_movement
    }


    const movement_speed_ref = useRef(movement_speed)
    movement_speed_ref.current = movement_speed

    useEffect(() =>
    {
        const rate_of_change = 0.02

        return pub_sub.sub("key_down", (key: string) =>
        {
            if (key === "ArrowUp") set_state(s => {
                const current_emotional_state = Math.min(s.current_emotional_state + rate_of_change, 1)
                return { ...s, current_emotional_state }
            })
            if (key === "ArrowDown") set_state(s => {
                const current_emotional_state = Math.max(s.current_emotional_state - rate_of_change, 0)
                return { ...s, current_emotional_state }
            })
            if (key === "ArrowLeft") set_state(s =>
            {
                const position = { x: Math.max(s.position.x - movement_speed_ref.current, -HOUSE_LENGTH/2 + 0.5 + 1) }
                return { ...s, position }
            })
            if (key === "ArrowRight") set_state(s =>
            {
                const position = { x: Math.min(s.position.x + movement_speed_ref.current, HOUSE_LENGTH/2 - 0.5) }
                return { ...s, position }
            })
        })
    })

    useEffect(() => pub_sub.pub("character_position", state.position), [state.position])

    useEffect(() =>
    {
        habitual_ref.current.depresziety.target = layer.depresziety
        habitual_ref.current.equanimity.target = layer.equanimity
        habitual_ref.current.igitation.target = layer.igitation

        pub_sub.pub("emotional_state", {
            habit_pattern_layers: state.habit_pattern_layers,
            transient_emotion: state.current_emotional_state,
            movement_speed,
        })

        // Note that at the moment we don't change state.habit_pattern_layers
        // ever, but adding here just in case we do in future.
    }, [layer, state.current_emotional_state, state.habit_pattern_layers])


    useEffect(() =>
    {
        // Smoothly move current to target
        const SMOOTHING = 0.1
        const unsub_animation_tick = pub_sub.sub("animation_tick", _ =>
        {
            const habitual = habitual_ref.current
            const { depresziety, equanimity, igitation } = habitual

            if (depresziety.current === depresziety.target &&
                equanimity.current === equanimity.target &&
                igitation.current === igitation.target) return

            depresziety.current += (depresziety.target - depresziety.current) * SMOOTHING
            equanimity.current += (equanimity.target - equanimity.current) * SMOOTHING
            igitation.current += (igitation.target - igitation.current) * SMOOTHING

            if (Math.abs(depresziety.current - depresziety.target) < 0.001)
            {
                depresziety.current = depresziety.target
            }
            if (Math.abs(equanimity.current - equanimity.target) < 0.001)
            {
                equanimity.current = equanimity.target
            }
            if (Math.abs(igitation.current - igitation.target) < 0.001)
            {
                igitation.current = igitation.target
            }

            pub_sub.pub("emotional_state:habitual", habitual)
        })

        return () => unsub_animation_tick()
    })


    return <div style={{ position: "absolute", top: 0, left: 0, color: "white", padding: 10 }}>
        {`Position: ${state.position.x.toFixed(2)} | Emotional State: ${state.current_emotional_state.toFixed(2)} | movement_speed: ${movement_speed.toFixed(2)}`}
        <button onClick={() =>
        {
            navigator.clipboard.writeText(JSON.stringify({
                position: state.position,
                current_emotional_state: state.current_emotional_state,
                habit_pattern_layers: state.habit_pattern_layers,
                habitual: habitual_ref.current,
            }, null, 2))
        }}>Copy Data to Clipboard</button>
    </div>
}
