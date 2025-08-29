import * as THREE from "three"

import { useEffect, useRef } from "preact/hooks"
import CONSTANTS from "./constants"
import { get_default_habitual_patten } from "./state/character"
import pub_sub from "./state/pub_sub"


const { HOUSE_LENGTH, CHARACTER_INITIAL_STATE } = CONSTANTS

export const FirePlace = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    const habitual_ref = useRef(get_default_habitual_patten(CHARACTER_INITIAL_STATE))

    useEffect(() =>
    {
        if (!scene) return

        const emotional_state = {
            current: CHARACTER_INITIAL_STATE.current_emotional_state,
            target: CHARACTER_INITIAL_STATE.current_emotional_state,
        }

        // Fire place
        // Render emotional state
        // Experiment with using a box for a fire place and when
        // emotional_state.current is <= depresziety.current then the fire is
        // between out, then embers, then bigger embers and choking black smoke
        // then when emotional_state.current is >= (1 - igitation.current) then
        // the fire is roaring out of control with big flames and sparks flying
        // everywhere.
        // Otherwise the fire is a nice steady burn.
        // For now just use a box it's either black, orange or red depending on
        // logic above.
        const fireplace_geometry = new THREE.BoxGeometry(1, 1, 1)
        const fireplace_material = new THREE.MeshStandardMaterial({ color: 0x222222 })
        const fireplace_mesh = new THREE.Mesh(fireplace_geometry, fireplace_material)
        fireplace_mesh.position.set((-HOUSE_LENGTH / 2 + 0.5), 0.5, 3)
        scene.add(fireplace_mesh)


        const unsub_emotional_state = pub_sub.sub("emotional_state", state =>
        {
            emotional_state.target = state.transient_emotion
        })

        const unsub_emotional_state_habitual = pub_sub.sub("emotional_state:habitual", state =>
        {
            habitual_ref.current = state
        })

        // Smoothly move current to target
        const SMOOTHING = 0.1
        const unsub_animation_tick = pub_sub.sub("animation_tick", _ =>
        {
            const { depresziety, igitation } = habitual_ref.current

            emotional_state.current += (emotional_state.target - emotional_state.current) * SMOOTHING

            // Update emotional state mesh colour
            if (emotional_state.current <= depresziety.current)
            {
                // Fire is out or embers
                fireplace_mesh.material.color.set(0x222222)
            }
            else if (emotional_state.current >= (1 - igitation.current))
            {
                // Fire is out of control
                fireplace_mesh.material.color.set(0xff4444)
            }
            else
            {
                // Nice steady burn
                fireplace_mesh.material.color.set(0xaa6622)
            }
        })

        // Cleanup on unmount
        return () =>
        {
            unsub_emotional_state()
            unsub_emotional_state_habitual()
            unsub_animation_tick()

            scene.remove(fireplace_mesh)
            fireplace_geometry.dispose()
            fireplace_material.dispose()
        }
    }, [scene])

    return null
}
