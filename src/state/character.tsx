import { useEffect, useRef, useState } from "preact/hooks"

import CONSTANTS from "../constants"
import { clamp } from "../utils/clamp"
import pub_sub from "./pub_sub"



export interface HabitPatternLayer
{
    depresziety: number
    equanimity: number
    igitation: number
}

const { HOUSE_LENGTH, CHARACTER_INITIAL_STATE } = CONSTANTS

export function CharacterState()
{
    const [state, set_state] = useState(CHARACTER_INITIAL_STATE)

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
                const position = { x: Math.max(s.position.x - movement_speed_ref.current, -HOUSE_LENGTH/2 + 0.5) }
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
        pub_sub.pub("emotional_state", {
            habit_pattern_layers: state.habit_pattern_layers,
            current: state.current_emotional_state,
            movement_speed,
        })
    }, [state.habit_pattern_layers, state.current_emotional_state])

    return <div style={{ position: "absolute", top: 0, left: 0, color: "white", padding: 10 }}>
        {`Position: ${state.position.x.toFixed(2)} | Emotional State: ${state.current_emotional_state.toFixed(2)} | movement_speed: ${movement_speed.toFixed(2)}`}
    </div>
}
