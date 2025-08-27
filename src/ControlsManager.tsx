import { useEffect } from "preact/hooks"
import pub_sub from "./state/pub_sub"


export const ControlsManager = () =>
{
    useEffect(() =>
    {
        const on_key_down = (e: KeyboardEvent) =>
        {
            pub_sub.pub("key_down", e.key)
        }
        window.addEventListener("keydown", on_key_down)
        return () => window.removeEventListener("keydown", on_key_down)
    }, [])

    return null
}
