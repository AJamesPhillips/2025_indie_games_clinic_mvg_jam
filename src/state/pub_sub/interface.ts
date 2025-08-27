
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
    }

    key_down: string
}
