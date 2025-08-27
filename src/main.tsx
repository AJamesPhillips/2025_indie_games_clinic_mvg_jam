import { render } from "preact"
import "./index.css"

import "./monkey_patch"

import { Game } from "./Game.tsx"


function App ()
{
    return <>
        <Game />
        <div id="debug_output"></div>
    </>
}

render(<App />, document.getElementById("app")!)
