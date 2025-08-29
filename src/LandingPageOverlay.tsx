
import { useEffect, useState } from "preact/hooks"

import "./LandingPageOverlay.css"
import pub_sub from "./state/pub_sub"


export const LandingPageOverlay = () =>
{
    const [show_landing_page, set_show_landing_page] = useState(true)

    useEffect(() =>
    {
        return pub_sub.sub("game_menu", state =>
        {
            set_show_landing_page(state === "landing_page")
        })
    }, [])

    return (
        <div class={`landing-page-overlay ${show_landing_page ? "visible" : "hidden"}`}>
            <h1>Can I Start to Live?</h1>
            <p>
                A music video game
                of <a href="https://goslins.com/how-long-are-you-just-gonna-sit-there.php">
                “How Long are You Just Going to Sit There?”</a> by The Goslins
            </p>

            <h3>Can you get up and out of the house?</h3>
            <button onClick={() => pub_sub.pub("game_menu", "playing")}>Click to start</button>
        </div>
    )
}
