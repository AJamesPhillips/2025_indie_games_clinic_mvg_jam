import { HabitPatternLayer } from "../character"

export interface PublishableEvents
{
    animation_tick:
    {
        delta_seconds: number
        elapsed_seconds: number
    }

    audio:
    {
        play?: boolean
        playback_rate?: number
        play_from?: number
        play_to?: number
        fade_in_duration?: number
        fade_out_duration?: number
    }

    key_down: string

    emotional_state:
    {
        habit_pattern_layers: HabitPatternLayer[]
        current: number
        movement_speed: number
    }

    character_position:
    {
        x: number
    }
}
