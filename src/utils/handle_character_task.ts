import { StateUpdater } from "preact/hooks"

import CONSTANTS from "../constants"
import { WORK_TYPE } from "../state/interface"
import pub_sub from "../state/pub_sub"


interface CandidateTask
{
    elapsed_seconds: number
    proximity: number
    work_type: WORK_TYPE
    success: number
}
const tasks_to_publish: { [elapsed_seconds: string]:  CandidateTask } = {}
function submit_canditate_task_for_publishing(candidate_task: CandidateTask)
{
    const existing = tasks_to_publish[candidate_task.elapsed_seconds]
    if (!existing || (candidate_task.proximity < existing.proximity) || (candidate_task.success && !existing.success))
    {
        tasks_to_publish[candidate_task.elapsed_seconds] = candidate_task
    }
}

function publish_tasks()
{
    Object.entries(tasks_to_publish).forEach(([key, task]) =>
    {
        // At the moment, only one of these will be used by the
        // _CharacterState class
        pub_sub.pub("character_work", task)
        // Clear the task
        delete tasks_to_publish[key]
    })
}


export function handle_character_task(x_location: number, work_type: WORK_TYPE, set_item_count: StateUpdater<number>, max_value: number)
{
    const character_position = { ...CONSTANTS.CHARACTER_INITIAL_POSITION }

    const unsub_character_position = pub_sub.sub("character_moved_to", position =>
    {
        character_position.x = position.x
    })

    let last_removed_at = 0
    let last_generated_at = 0
    const time_to_remove_1 = 1000 // ms
    const time_to_generate_1 = 5000 // ms
    const unsub_animation_tick = pub_sub.sub("animation_tick", ({ elapsed_seconds }) =>
    {
        const proximity = Math.abs(x_location - character_position.x)
        if (proximity < CONSTANTS.CHARACTER_TASK_PROXIMITY_THRESHOLD)
        {
            set_item_count(item_count =>
            {
                let success = 0
                // Once we have none left, don't trigger this as work
                if (item_count === 0)
                {
                    submit_canditate_task_for_publishing({ elapsed_seconds, proximity, work_type: false, success })
                    return item_count
                }

                if (last_removed_at < Date.now() - time_to_remove_1 && item_count > 0)
                {
                    last_removed_at = Date.now()
                    --item_count
                    success = 1
                }

                submit_canditate_task_for_publishing({ elapsed_seconds, proximity, work_type, success })
                return item_count
            })

            return
        }

        submit_canditate_task_for_publishing({ elapsed_seconds, proximity, work_type: false, success: 0 })

        if (last_generated_at < Date.now() - time_to_generate_1)
        {
            set_item_count(item_count =>
            {
                // Once we have none left, don't generate any more
                if (item_count === 0) return item_count

                last_generated_at = Date.now()
                item_count = Math.min(item_count + 1, max_value)
                return item_count
            })
        }
    })


    // This pattern means that it will get called multiple times, but should
    // result in only one series of tasks being published per simulation step.
    const unsub_simulation_step = pub_sub.sub("simulation_step", publish_tasks)


    return () =>
    {
        unsub_character_position()
        unsub_animation_tick()
        unsub_simulation_step()
    }
}
