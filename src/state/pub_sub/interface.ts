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
