import { WORK_TYPE } from "../interface"

export interface PublishableEvents
{
    game_menu: "landing_page" | "playing" | "game_finished"

    animation_tick:
    {
        delta_seconds: number
        elapsed_seconds: number
    }

    simulation_step: { step_size_seconds: number }

    audio:
    {
        play?: boolean
        playback_rate?: number
        play_from?: number
        play_to?: number
        fade_in_duration?: number
        fade_out_duration?: number
    }
    // "audio:beat": true

    key_down: string

    character_moved_to: { x: number }

    character_work:
    {
        work_type: WORK_TYPE
        success: number
    }

    tilt_world: number
}
