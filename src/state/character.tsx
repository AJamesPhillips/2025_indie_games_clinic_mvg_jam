import { useEffect, useRef, useState } from "preact/hooks"

import CONSTANTS from "../constants"
import { clamp } from "../utils/clamp"
import { exponential } from "../utils/exponential"
import { LowPass } from "../utils/LowPass"
import { piece_wise_decay } from "../utils/piece_wise_decay"
import { ICharacterState, WORK_TYPE } from "./interface"
import pub_sub from "./pub_sub"


const { CHARACTER_INITIAL_STATE, HOUSE_LENGTH } = CONSTANTS

export type ICharacterStatePublic = typeof _CharacterState.prototype
class _CharacterState
{
    private static _singleton: _CharacterState | null = null
    public static singleton() { return this._singleton ?? (this._singleton = new _CharacterState()) }

    private _position_x: number
    private _energy_level!: number
    private _habitual_maturity!: number

    private _active_working: WORK_TYPE = false
    private _character_moved: number
    private _exhausted: boolean | "recovering"

    private _history: ICharacterState[] = []
    private _pub_sub: typeof pub_sub
    private _unsub: () => void

    constructor(initial_state = CHARACTER_INITIAL_STATE, pub_sub_instance = pub_sub)
    {
        this._position_x = initial_state.position.x
        this.energy_level = initial_state.energy_level
        this.habitual_maturity = initial_state.habitual_maturity

        this._character_moved = 0
        this._pub_sub = pub_sub_instance
        this._exhausted = false

        const unsub_simulation_step = this._pub_sub.sub("simulation_step", ({ step_size_seconds }) =>
        {
            // this._history.push(this.current_state)
            // if (this._history.length > 100) this._history.shift()

            // update habitual maturity
            if (this._active_working)
            {
                this.habitual_maturity = clamp(this.habitual_maturity + (step_size_seconds * CONSTANTS.CHARACTER_LEARNING_RESILIENCE), 0, 1)
            }

            // update energy level
            const energy_level_change = (
                piece_wise_decay(this.energy_level)
                - exponential(this.energy_level, this.depresxiety)
                - (this._active_working ? CONSTANTS.CHARACTER_WORK_ENERGY_COST : 0)
                - (this._character_moved * CONSTANTS.CHARACTER_MOVEMENT_ENERGY_COST)
            ) * step_size_seconds

            this.energy_level += energy_level_change
            this._character_moved = 0

            if (!this._exhausted && this.energy_level <= 0)
            {
                this._exhausted = true
            }

            if (this._exhausted === true)
            {
                // So that character has penalty to recover before being able to
                // move again
                this.energy_level = CONSTANTS.CHARACTER_EXHAUSTION_PENTALTY
                let new_x = this.calc_new_position_moving_left()
                new_x = Math.max(new_x, CONSTANTS.CHAIR_POSITION.x)
                if (new_x !== this.position_x) this.move_to(new_x)
                else this._exhausted = "recovering"
            }

            if (this._exhausted === "recovering" && this.energy_level >= 0)
            {
                this._exhausted = false
            }

            this._pub_sub.pub("character_state", this)
        })

        const unsub_character_work = this._pub_sub.sub("character_work", task =>
        {
            this._active_working = task.work_type
        })

        const unsub_key_down = this._pub_sub.sub("key_down", key =>
        {
            if (this._exhausted) return

            let new_x = this.position_x

            if (key === "ArrowLeft")
            {
                new_x = this.calc_new_position_moving_left()
            }

            if (key === "ArrowRight")
            {
                new_x = Math.min(this.position_x + this.movement_speed, HOUSE_LENGTH/2 - 0.5)
            }

            this.move_to(new_x)
        })

        this._unsub = () =>
        {
            unsub_simulation_step()
            unsub_character_work()
            unsub_key_down()
        }
    }

    private calc_new_position_moving_left()
    {
        return Math.max(this.position_x - this.movement_speed, -HOUSE_LENGTH/2 + 0.5 + 1)
    }

    private set energy_level(new_value: number)
    {
        // Allow negative values when exhausted to force recovery
        this._energy_level = clamp(new_value, -0.5, 1, false)
    }

    private set habitual_maturity(new_value: number)
    {
        this._habitual_maturity = clamp(new_value, 0, 1, true)
    }

    get position_x() { return this._position_x }
    get energy_level() { return this._energy_level }
    get habitual_maturity() { return this._habitual_maturity }
    get depresxiety() { return 1 - this._habitual_maturity }
    get active_working() { return this._active_working }

    get exhausted() { return this._exhausted }
    get movement_speed()
    {
        return CONSTANTS.CHARACTER_BASE_SPEED + CONSTANTS.CHARACTER_VARIABLE_SPEED * this._habitual_maturity
    }

    private move_to(new_x: number)
    {
        if (new_x === this._position_x) return
        this._character_moved += Math.abs(new_x - this._position_x)
        this._position_x = new_x
        this._pub_sub.pub("character_moved_to", { x: new_x })
    }

    // The angle (in radians) to tilt the world to reflect how hard life is
    private _tile_angle = new LowPass(0, 0.05)
    public get life_is_so_hard()
    {
        let angle = 0 // normal upright camera angle

        if (this.energy_level <= CONSTANTS.CHARACTER_LOW_ENERGY_WARNING_THRESHOLD)
        {
            const range = CONSTANTS.CHARACTER_LOW_ENERGY_WARNING_THRESHOLD - CONSTANTS.CHARACTER_EXHAUSTION_PENTALTY
            const diff = (CONSTANTS.CHARACTER_LOW_ENERGY_WARNING_THRESHOLD - this.energy_level)
            const ratio = diff / range

            angle += (Math.PI / 2 * ratio * 0.4)
        }

        this._tile_angle.new_target(angle)
        return this._tile_angle.value
    }

    public dispose()
    {
        this._unsub()
    }
}

export const __testing_CharacterState = _CharacterState


export function CharacterState()
{
    const state = useRef(_CharacterState.singleton())
    const [_, update_render] = useState({})

    useEffect(() => pub_sub.sub("animation_tick", () =>
    {
        pub_sub.pub("tilt_world", state.current.life_is_so_hard)

        update_render({})
    }), [])


    useEffect(() => pub_sub.sub("simulation_step", () =>
    {
        const slow = state.current.energy_level <= CONSTANTS.CHARACTER_LOW_ENERGY_WARNING_THRESHOLD
        pub_sub.pub("audio", { playback_rate: slow ? 0.8 : 1.0 })
    }), [])


    return <div style={{ position: "absolute", bottom: 30, left: 0, color: "white", padding: 10, textAlign: "left" }}>
        {`Position: ${state.current.position_x.toFixed(2)} | movement_speed: ${state.current.movement_speed.toFixed(2)}`}
        Character Data: <button onClick={() =>
        {
            // navigator.clipboard.writeText(JSON.stringify({
            //     position: state.position,
            //     current_emotional_state: state.emotional_level,
            //     habit_pattern_layers: state.habit_pattern_layers,
            //     habitual: habitual_ref.current,
            // }, null, 2))
        }}>Copy to Clipboard</button>
        <br/>
        {`habitual_maturity: ${state.current.habitual_maturity.toFixed(4)}`}
        <br/>
        {`Energy level: ${state.current.energy_level.toFixed(4)} | Exhausted: ${state.current.exhausted}`}
        <br/>
    </div>
}
