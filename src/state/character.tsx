import { useEffect, useRef, useState } from "preact/hooks"

import CONSTANTS from "../constants"
import { ICharacterState, WORK_TYPE } from "./interface"
import pub_sub from "./pub_sub"


const { CHARACTER_INITIAL_STATE } = CONSTANTS

class _CharacterState
{
    private _energy_level = CHARACTER_INITIAL_STATE.energy_level
    private _position_x = 0
    private _current_emotional_state = 0.1
    private _progress = 0 // integer

    private _active_working: WORK_TYPE = false

    private _history: ICharacterState[] = []

    // step()
    // {
    //     this._energy_level = (
    //         CONSTANTS.CHARACTER_ENERGY_GAIN
    //         + (this._energy_level + this.work_effect_on_energy_level) * (1 + this.depresxiety_effect_on_energy_level)
    //         // (this.work_effect_on_energy_level)// * (1 + this.depresxiety_effect_on_energy_level)
    //     )

    //     this._energy_level = clamp(this._energy_level, 0, 1)
    // }

    start_working(task: WORK_TYPE)
    {
        this._active_working = task
    }

    // private get depresxiety_effect_on_energy_level(): number
    // {
    //     return Math.max(0, this.depresxiety - this._current_emotional_state) * CONSTANTS.CHARACTER_DEPRESXIETY_EFFECT_ON_ENERGY_LEVEL
    // }

    // // Anticipatory anxiety covered by depresxiety and igitation, this is just
    // // the negative effect of working whilst feeling in a bad state about
    // // everything including the work.
    // private get work_effect_on_energy_level(): number
    // {
    //     return this._active_working
    //         ? (this.depresxiety_effect_on_energy_level)
    //         : 0
    // }

    get energy_level() { return this._energy_level }
    get position_x() { return this._position_x }
    get current_emotional_state() { return this._current_emotional_state }
    get progress() { return this._progress }
    get active_working() { return this._active_working }

    // This is the difficulty that the character is currently facing (not the
    // game difficulty).
    get difficulty(): number
    {
        return 0
    }
}

export const __testing_CharacterState = _CharacterState



const { HOUSE_LENGTH } = CONSTANTS



export function CharacterState()
{
    const [state, set_state] = useState(CHARACTER_INITIAL_STATE)


    let movement_speed = 0.02


    const movement_speed_ref = useRef(movement_speed)
    movement_speed_ref.current = movement_speed

    useEffect(() =>
    {
        const rate_of_change = 0.02

        return pub_sub.sub("key_down", (key: string) =>
        {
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


    return <div style={{ position: "absolute", top: 0, left: 0, color: "white", padding: 10 }}>
        {`Position: ${state.position.x.toFixed(2)} | movement_speed: ${movement_speed.toFixed(2)}`}
        <button onClick={() =>
        {
            // navigator.clipboard.writeText(JSON.stringify({
            //     position: state.position,
            //     current_emotional_state: state.emotional_level,
            //     habit_pattern_layers: state.habit_pattern_layers,
            //     habitual: habitual_ref.current,
            // }, null, 2))
        }}>Copy Data to Clipboard</button>
    </div>
}
