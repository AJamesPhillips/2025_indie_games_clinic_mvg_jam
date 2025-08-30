import { HabitPatternLayer, HabitualPattern, WORK_TYPE } from "../interface"

export interface PublishableEvents
{
    game_menu: "landing_page" | "playing" | "game_finished"

    animation_tick:
    {
        delta_seconds: number
        elapsed_seconds: number
    }

    simulation_step: { step: number } // step in seconds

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

    emotional_state:
    {
        habit_pattern_layers: HabitPatternLayer[]
        transient_emotion: number
        movement_speed: number
    }
    "emotional_state:habitual": HabitualPattern

    character_position: { x: number }

    character_work:
    {
        task: WORK_TYPE
        success: boolean
    }
}
