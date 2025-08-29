import { useEffect, useRef, useState } from "preact/hooks"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"

import { Audio } from "./Audio"
import { Chair } from "./Chair"
import { Character } from "./Character"
import { ControlsManager } from "./ControlsManager"
import "./Game.css"
import { House } from "./House"
import { Lighting } from "./Lighting"
import { CharacterState } from "./state/character"
import pub_sub from "./state/pub_sub"
import { UIEmotionalState } from "./UIEmotionalState"


const CAMERA_MOVE = true

export const Game = () =>
{
    const canvas_ref = useRef<HTMLCanvasElement>(null)
    const [scene, set_scene] = useState<THREE.Scene>()

    useEffect(() =>
    {
        if (!canvas_ref.current) return

        const canvas = canvas_ref.current

        // Create scene
        const scene = new THREE.Scene()
        set_scene(scene)
        scene.background = new THREE.Color(0x555555)

        // Create camera
        const camera = new THREE.PerspectiveCamera(100, canvas.clientWidth / canvas.clientHeight, 0.1, 1000)
        // camera.position.copy({ x: 6, y: 6, z: 10 })
        camera.position.copy({ x: 2, y: 4, z: 10 })
        camera.lookAt(0, 0, 0)

        // Add axes helper
        const axes_helper = new THREE.AxesHelper(5)
        scene.add(axes_helper)

        const controls = new OrbitControls(camera, canvas)
        controls.target.set(0, 0, 0)
        controls.update()

        // Create renderer
        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true
        })
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        renderer.setPixelRatio(window.devicePixelRatio)


        const clock = new THREE.Clock()
        // Animation loop
        const animate = () =>
        {
            requestAnimationFrame(animate)

            if (CAMERA_MOVE) controls.update()

            const delta_seconds = clock.getDelta() // Must be called before getElapsedTime()
            const elapsed_seconds = clock.getElapsedTime()
            pub_sub.pub("animation_tick", { delta_seconds, elapsed_seconds })

            renderer.render(scene, camera)
        }
        animate()


        // Handle window resize
        const handle_resize = () =>
        {
            const width = window.innerWidth
            const height = window.innerHeight

            camera.aspect = width / height
            camera.updateProjectionMatrix()
            renderer.setSize(width, height)
        }

        window.addEventListener("resize", handle_resize)

        // Cleanup
        return () => {
            window.removeEventListener("resize", handle_resize)
            renderer.dispose()
        }
    }, [])

    return <>
        <canvas ref={canvas_ref} id="scene-3d"/>
        {/* <h3>Sit There?</h3> */}

        <div style={{ position: "absolute", top: 10, right: 10, color: "white", zIndex: 1 }}>
            <button onClick={() => pub_sub.pub("audio", { play: true, playback_rate: 0.7 })}>Play Audio</button>
            <button onClick={() => pub_sub.pub("audio", { play: false })}>Pause</button>
            <button onClick={() => pub_sub.pub("audio", { playback_rate: 1.3 })}>Faster</button>
        </div>

        <ControlsManager />
        <Audio />
        <Lighting scene={scene} />
        <House scene={scene} />
        <Character scene={scene} />
        <Chair scene={scene} />
        <UIEmotionalState scene={scene} />
        <CharacterState />
    </>
}
