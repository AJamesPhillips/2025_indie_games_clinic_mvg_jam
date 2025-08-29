import { StateUpdater } from "preact/hooks"

import CONSTANTS from "../constants"
import pub_sub from "../state/pub_sub"


export function handle_character_task(x_location: number, set_item_count: StateUpdater<number>, max_value: number)
{
    const character_position = { ...CONSTANTS.CHARACTER_INITIAL_POSITION }

    const unsub_character_position = pub_sub.sub("character_position", position => {
        character_position.x = position.x
    })

    let last_removed_at = 0
    let last_generated_at = 0
    const time_to_remove_1 = 1000 // ms
    const time_to_generate_1 = 5000 // ms
    const unsub_animation_tick = pub_sub.sub("animation_tick", _ => {
        const distance = Math.abs(x_location - character_position.x)
        if (distance < 1.5)
        {
            set_item_count(current_target =>
            {
                if (last_removed_at < Date.now() - time_to_remove_1 && current_target > 0) {
                    last_removed_at = Date.now()
                    --current_target
                }
                return current_target
            })
        }
        else if (last_generated_at < Date.now() - time_to_generate_1)
        {
            set_item_count(current_target =>
            {
                last_generated_at = Date.now()
                current_target = Math.min(current_target + 1, max_value)
                return current_target
            })
        }
    })

    return () =>
    {
        unsub_character_position()
        unsub_animation_tick()
    }
}
