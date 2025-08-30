
import { useEffect, useState } from "preact/hooks"

import "./LandingPageOverlay.css"
import pub_sub from "./state/pub_sub"


const DEVELOPING = true
export const LandingPageOverlay = () =>
{
    const [show_landing_page, set_show_landing_page] = useState(DEVELOPING ? false : true)
    const [show_help, set_show_help] = useState(false)


    useEffect(() => pub_sub.sub("game_menu", state =>
    {
        set_show_landing_page(state === "landing_page")
    }), [])


    useEffect(() => pub_sub.sub("key_down", key =>
    {
        if (key === "Escape")
        {
            console.log("Escape pressed", { show_landing_page, show_help })
            if (show_help) set_show_help(false)
            else if (!show_landing_page) pub_sub.pub("game_menu", "landing_page")
        }
    }), [show_help, show_landing_page])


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
            <p></p>
            <button onClick={() => set_show_help(true)}>How to play</button>

            <div
                class={`help ${show_help ? "visible" : "hidden"}`}
                onClick={() => set_show_help(false)}
            >
                {/* <p>To rouse your character press <span className="key">↑</span></p>
                <p>To calm your character press <span className="key">↓</span></p> */}
                <p>Move your character in the house using <span className="key">←</span><span className="key">→</span></p>
                {/* <p>Interact<span className="key">Enter</span></p> */}
                <p>Return to main menu<span className="key">Esc</span></p>

                <p>
                    For a deep and brutally grim simulation of depression please
                    see <a href="http://www.depressionquest.com">
                    depressionquest.com</a> who have done a fantastic job at a
                    gut wrenchingly depressing interactive narrative.
                </p>
            </div>
        </div>
    )
}
