import { useEffect, useRef } from "preact/hooks"

import CONSTANTS from "./constants"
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


        const play_to = {
            target: undefined as number | undefined,
            fade_out_duration: 1.3, // seconds
        }
        const on_time_update = () =>
        {
            if (play_to.target !== undefined && audio.currentTime >= play_to.target)
            {
                audio_fade_out(audio, play_to.fade_out_duration)
            }
        }
        audio.addEventListener("timeupdate", on_time_update)

        const unsub_audio = pub_sub.sub("audio", data =>
        {
            if (data.play === false) audio.pause()
            else if (data.play) audio.play()

            // play_from will default to leaving track currentTime as it is
            // unless play_from is specified
            if (data.play_from !== undefined) audio.currentTime = data.play_from
            // play_to default to playing full track unless specified
            play_to.target = data.play_to
            // default to no fade out unless specified
            play_to.fade_out_duration = data.fade_out_duration ?? 0

            if (data.play === true || data.fade_in_duration) audio_fade_in(audio, data.fade_in_duration)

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
            audio.removeEventListener("timeupdate", on_time_update)
        }
    }, [])

    useEffect(() => pub_sub.sub("game_menu", state =>
    {
        const audio = audio_ref.current
        if (!audio) return

        if (state === "landing_page")
        {
            // Pause audio when showing landing page
            audio.pause()
        }
        else if (state === "playing")
        {
            // Resume / start audio when starting game
            if (audio.currentTime === 0) audio.currentTime = 2
            audio_fade_in(audio, 2)
        }
    }), [])

    return <>
        <audio ref={audio_ref}>
            <source src="./The Goslins - Just Sit There.mp3" type="audio/mpeg"/>
        </audio>

        {CONSTANTS.DEVELOPING && <div style={{ position: "absolute", top: 10, right: 10, color: "white", zIndex: 1 }}>
            <button onClick={() => pub_sub.pub("audio", { play: true, play_from: 5 })}>Play Audio</button>
            <button onClick={() => pub_sub.pub("audio", { play: false })}>Pause</button>
            <button onClick={() => pub_sub.pub("audio", { playback_rate: 0.7 })}>Slower</button>
            <button onClick={() => pub_sub.pub("audio", { playback_rate: 1.3 })}>Faster</button>
            <button onClick={() => pub_sub.pub("audio", { play: true, play_from: 50, play_to: 58.3, fade_in_duration: 0.5, fade_out_duration: 0.5 })}>Play "How Long?"</button>
        </div>}
    </>
}


let fade_in_active = false
function audio_fade_in(audio: HTMLAudioElement, duration: number | undefined)
{
    if (fade_in_active) return
    fade_in_active = true

    if (duration === undefined)
    {
        fade_in_active = false
        audio.play()
        return
    }

    const initial_volume = audio.volume
    audio.volume = 0
    audio.play()

    // Gradually increase volume over duration
    const start_time = audio.currentTime
    const end_time = start_time + duration
    const on_time_update = () =>
    {
        const now = audio.currentTime
        if (now >= end_time)
        {
            audio.volume = initial_volume
            audio.removeEventListener("timeupdate", on_time_update)
            fade_in_active = false
        }
        else
        {
            const t = (now - start_time) / duration
            audio.volume = initial_volume * t
            console.log("fade in volume", audio.volume)
        }
    }
    audio.addEventListener("timeupdate", on_time_update)
}


let fade_out_active = false
function audio_fade_out(audio: HTMLAudioElement, duration: number)
{
    if (fade_out_active) return
    fade_out_active = true

    const initial_volume = audio.volume
    const start_time = audio.currentTime
    const end_time = start_time + duration
    const on_time_update = () =>
    {
        const now = audio.currentTime
        if (now >= end_time)
        {
            audio.pause()
            audio.volume = initial_volume
            audio.removeEventListener("timeupdate", on_time_update)
            fade_out_active = false
        }
        else
        {
            const t = (now - start_time) / duration
            audio.volume = initial_volume * (1 - t)
        }
    }
    audio.addEventListener("timeupdate", on_time_update)
}
