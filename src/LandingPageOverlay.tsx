import { useEffect, useState } from "preact/hooks"

import CONSTANTS from "./constants"
import "./LandingPageOverlay.css"
import pub_sub from "./state/pub_sub"


export type GAME_MENU_STATE = "landing_page" | "playing" | "game_finished"


export const LandingPageOverlay = () =>
{
    const [show_landing_page, set_show_landing_page] = useState(CONSTANTS.DEVELOPING ? false : true)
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
            <h1>Start to Live</h1>
            <p>
                A music video game of<br/>
                <a href="https://goslins.com/how-long-are-you-just-gonna-sit-there.php">
                “How Long are You Just Going to Sit There?”</a><br/>
                by The Goslins
            </p>

            <p>
                When every day life feels impossible, overwhelming...<br/>
                <b>Even the smallest steps can start to open the way ahead.</b>
            </p>

            <button onClick={() => pub_sub.pub("game_menu", "playing")}>Click to start</button>
            <p></p>
            <button onClick={() => set_show_help(true)}>Disclaimer and How to play</button>

            <div
                class={`help ${show_help ? "visible" : "hidden"}`}
                onClick={() => set_show_help(false)}
            >
                <h2>Controls</h2>
                {/* <p>To rouse your character press <span className="key">↑</span></p>
                <p>To calm your character press <span className="key">↓</span></p> */}
                <p>Move your character in the house using <span className="key">←</span><span className="key">→</span></p>
                {/* <p>Interact<span className="key">Enter</span></p> */}
                <p>Return to main menu<span className="key">Esc</span></p>

                <hr style={{ width: 600 }} />
                <h2>Disclaimer</h2>
                <p style={{ width: 600 }}>
                    This game focuses on the simple act of taking small steps to improve
                    daily life. While it uses themes of depression and anxiety, it does not
                    attempt to represent the full complexity of mental health. Recovery can
                    involve many different approaches - work, socializing, exercise, therapy,
                    medication, meditation, and much more.
                </p>
                <p style={{ width: 600 }}>
                    For a deep and brutally grim simulation of depression please
                    see <a href="http://www.depressionquest.com">
                    depressionquest.com</a> who have done a fantastic job at a
                    gut wrenchingly depressing interactive narrative.
                </p>

                {/* <h2>Small print ;-)</h2>

                <p>Post a message, get some extra love in the game :-)</p>
                <button
                    onClick={() => {
                        const message = "This is a message of love for all beings and indie game devs in particular! 💙 Playing 'Start to Live' by @thegoslins, made for #"
                        const blueskyUrl = `https://bsky.app/intent/compose?text=${encodeURIComponent(message)}`
                        window.open(blueskyUrl, '_blank')

                        // Give them the health bonus immediately (honor system)
                        // pub_sub.pub("extra_health", { reason: "bluesky_love" })
                    }}
                >
                    💙 Share some love & get extra health
                </button> */}
            </div>
        </div>
    )
}
