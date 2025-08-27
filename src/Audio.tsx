import { useEffect, useRef } from "preact/hooks"

import pub_sub from "./state/pub_sub"


export const Audio = () =>
{
    const audio_ref = useRef<HTMLAudioElement>(null)

    // Play/pause audio every second
    useEffect(() =>
    {
        const audio = audio_ref.current
        if (!audio) return

        const unsub = pub_sub.sub("audio", data =>
            {
                if (data.play === false) audio.pause()
                else audio.play()

                audio.playbackRate = data.playback_rate || audio.playbackRate
            })

        return () =>
        {
            unsub()
            audio.pause()
            audio.playbackRate = 1
        }
    }, [])

    return <audio ref={audio_ref}>
        <source src="/The Goslins - Just Sit There.mp3" type="audio/mpeg"/>
    </audio>
}
