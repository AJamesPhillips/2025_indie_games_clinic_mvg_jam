import { useEffect, useRef } from "preact/hooks"

import pub_sub from "./state/pub_sub"


export const Audio = () =>
{
    const audio_ref = useRef<HTMLAudioElement>(null)
    const state = { playback_rate: { current: 1, target: 1 } }

    // Play/pause audio every second
    useEffect(() =>
    {
        const audio = audio_ref.current
        if (!audio) return

        const unsub_audio = pub_sub.sub("audio", data =>
        {
            if (data.play === false) audio.pause()
            else audio.play()

            if (data.play_from) audio.currentTime = data.play_from

            state.playback_rate.target = data.playback_rate ?? state.playback_rate.target
        })


        const SMOOTHING_SPEED = 3 // Higher is faster
        const unsub_animation_tick = pub_sub.sub("animation_tick", ({ delta_seconds }) =>
        {
            // Smoothly adjust playback rate
            const rate_diff = state.playback_rate.target - state.playback_rate.current
            if (Math.abs(rate_diff) > 0.01)
            {
                state.playback_rate.current += rate_diff * delta_seconds * SMOOTHING_SPEED
                audio.playbackRate = state.playback_rate.current
            }
            else if (state.playback_rate.current !== state.playback_rate.target)
            {
                state.playback_rate.current = state.playback_rate.target
                audio.playbackRate = state.playback_rate.current
            }
        })


        return () =>
        {
            unsub_audio()
            unsub_animation_tick()
            audio.pause()
            audio.playbackRate = 1
        }
    }, [])

    return <audio ref={audio_ref}>
        <source src="/The Goslins - Just Sit There.mp3" type="audio/mpeg"/>
    </audio>
}
