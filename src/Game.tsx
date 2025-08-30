import { useEffect, useRef, useState } from "preact/hooks"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"

import { Audio } from "./Audio"
import CONSTANTS from "./constants"
import { ControlsManager } from "./ControlsManager"
import "./Game.css"
import { GAME_MENU_STATE, LandingPageOverlay } from "./LandingPageOverlay"
import { Lighting } from "./Lighting"
import { CharacterState } from "./state/character"
import pub_sub from "./state/pub_sub"
import { Chair } from "./visual_components/Chair"
import { Door } from "./visual_components/Door"
import { FirePlace } from "./visual_components/FirePlace"
import { House } from "./visual_components/House"
import { Kitchen } from "./visual_components/Kitchen"
import { Laundry } from "./visual_components/Laundry"
import { RubbishBin } from "./visual_components/RubbishBin"
import { Sneakers } from "./visual_components/Sneakers"
import { VisCharacter } from "./visual_components/VisCharacter"
import { VisClock } from "./visual_components/VisClock"
import { VisEmotionalState } from "./visual_components/VisEmotionalState"
import { WindowAndBlind } from "./visual_components/WindowAndBlind"


export const Game = () =>
{
    const canvas_ref = useRef<HTMLCanvasElement>(null)
    const menu_state_ref = useRef<GAME_MENU_STATE>(CONSTANTS.DEVELOPING ? "playing" : "landing_page")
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
        // Was thinking of using a perspective camera and then as the character
        // moves towards the door (is making progress in overcomming depression
        // and anxiety and moving towards equanimity and leaving the house,
        // starting to live) then they would become larger, however this would
        // complicate hand drawn art assets so for the moment we'll explore
        // using an orthographic camera.
        const orthographic_size = 5.5
        let camera: THREE.PerspectiveCamera | THREE.OrthographicCamera
        let camera_look_at = new THREE.Vector3(0, 0, 0)
        if (!CONSTANTS.USE_ORTHOGRAPHIC_CAMERA)
        {
            camera = new THREE.PerspectiveCamera(100, canvas.clientWidth / canvas.clientHeight, 0.1, 1000)
            // camera.position.copy({ x: 6, y: 6, z: 10 })
            camera.position.copy({ x: 2, y: 4, z: 10 })
        }
        else
        {
            const aspect = canvas.clientWidth / canvas.clientHeight
            camera = new THREE.OrthographicCamera(
                -orthographic_size * aspect, orthographic_size * aspect,
                orthographic_size, -orthographic_size,
                -10, 1000
            )
            // Orthographic view requires this position so that we can hide what's
            // behind the door
            // camera.position.copy({ x: -2, y: 4, z: 10 })
            camera.position.copy({ x: -2, y: 2, z: 8 })
            camera_look_at.x = 2
        }
        camera.lookAt(...camera_look_at.toArray())

        const camera_rotation_axis = new THREE.Vector3(0, 0, 1) // Z axis


        // Add axes helper
        const axes_helper = new THREE.AxesHelper(5)
        scene.add(axes_helper)

        const controls = new OrbitControls(camera, canvas)
        controls.target.copy(camera_look_at)
        controls.update()

        // Create renderer
        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true
        })
        renderer.setSize(canvas.clientWidth, canvas.clientHeight)
        renderer.setPixelRatio(window.devicePixelRatio)


        const clock = new THREE.Clock()
        let simulation_accumulator = 0
        const SIMULATION_STEP = 1 / 20 // Hz of simulation

        // Animation loop
        const animate = () =>
        {
            requestAnimationFrame(animate)

            if (CONSTANTS.DEVELOPING) controls.update()

            const delta_seconds = clock.getDelta() // Must be called before getElapsedTime()
            const elapsed_seconds = clock.getElapsedTime()
            pub_sub.pub("animation_tick", { delta_seconds, elapsed_seconds })

            // --- Fixed timestep simulation ---
            if (menu_state_ref.current === "playing")
            {
                simulation_accumulator += delta_seconds
                while (simulation_accumulator >= SIMULATION_STEP)
                {
                    // Ensure that the `animation_tick` event has been fully processed
                    // before publishing any `simulation_step` events
                    setTimeout(() => pub_sub.pub("simulation_step", { step_size_seconds: SIMULATION_STEP }), 0)
                    simulation_accumulator -= SIMULATION_STEP
                }
            }

            renderer.render(scene, camera)
        }
        animate()


        pub_sub.sub("game_menu", state =>
        {
            menu_state_ref.current = state
        })


        pub_sub.sub("tilt_world", (angle: number) =>
        {
            // Update the camera's up vector based on the new angle
            camera.up.x = Math.sin(angle)
            camera.up.y = Math.cos(angle)
            camera.updateProjectionMatrix() // Force camera to recalculate
            camera.lookAt(...camera_look_at.toArray()) // Reapply lookAt with new up vector
        })


        // Handle window resize
        const handle_resize = () =>
        {
            const width = window.innerWidth
            const height = window.innerHeight
            const aspect = width / height

            if (camera instanceof THREE.PerspectiveCamera) camera.aspect = aspect
            else if (camera instanceof THREE.OrthographicCamera)
            {
                camera.left = -orthographic_size * aspect
                camera.right = orthographic_size * aspect
            }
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

        <LandingPageOverlay />

        <ControlsManager />
        <CharacterState />

        <Audio />

        <Lighting scene={scene} />
        <House scene={scene} />

        <VisCharacter scene={scene} />
        <VisEmotionalState scene={scene} />
        <Chair scene={scene} />
        <FirePlace scene={scene} />
        <VisClock scene={scene} />
        <Kitchen scene={scene} />
        <RubbishBin scene={scene} />
        <Laundry scene={scene} />
        <Sneakers scene={scene} />
        <Door scene={scene} />
        <WindowAndBlind scene={scene} />

    </>
}
