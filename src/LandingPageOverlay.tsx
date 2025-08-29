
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
                A music video game of<br/>
                <a href="https://goslins.com/how-long-are-you-just-gonna-sit-there.php">
                “How Long are You Just Going to Sit There?”</a><br/>
                by The Goslins
            </p>

            <p>
                When every day life feels impossible, overwhelming...<br/>
                <b>Do you have what it takes to get up and get living?</b>
            </p>

            <button onClick={() => pub_sub.pub("game_menu", "playing")}>Click to start</button>
        </div>
    )
}
