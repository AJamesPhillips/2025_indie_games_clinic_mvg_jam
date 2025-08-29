import * as THREE from "three"

import { useEffect, useState } from "preact/hooks"
import CONSTANTS from "./constants"
import pub_sub from "./state/pub_sub"


const {
    CHARACTER_HEIGHT,
    CHARACTER_WIDTH,
    CHARACTER_BODY_HEAD_RATIO,
    CHARACTER_INITIAL_POSITION,
} = CONSTANTS
const head_height = CHARACTER_HEIGHT * CHARACTER_BODY_HEAD_RATIO
const body_height = CHARACTER_HEIGHT - head_height

const character = new THREE.Group()
const target_x = { current: CHARACTER_INITIAL_POSITION.x }
const smoothing = { current: 0.1 }
export const Character = ({ scene }: { scene: THREE.Scene | undefined }) =>
{

    const [bump, set_bump] = useState({})

    useEffect(() =>
    {
        if (!scene) return

        character.position.copy(CHARACTER_INITIAL_POSITION)
        scene.add(character)

        const body = new THREE.Mesh(
            new THREE.CapsuleGeometry(CHARACTER_WIDTH/2, body_height/2, 4, 8),
            new THREE.MeshStandardMaterial({ color: 0x00ff00 })
        )
        body.position.y = body_height/2
        character.add(body)

        const head = new THREE.Mesh(
            new THREE.SphereGeometry(head_height, 16, 16),
            new THREE.MeshStandardMaterial({ color: 0xffcc99 })
        )
        head.position.y = body_height + head_height
        character.add(head)


        const unsub_character_position = pub_sub.sub("character_position", state =>
        {
            target_x.current = state.x
        })


        const unsub_emotional_state = pub_sub.sub("emotional_state", state =>
        {
            smoothing.current = state.movement_speed
        })

        const unsub_animation_tick = pub_sub.sub("animation_tick", _ =>
        {
            set_bump({}) // allows/forces the debug UI to update
            const diff = target_x.current - character.position.x
            if (Math.abs(diff) < 0.01)
            {
                character.position.x = target_x.current
                return
            }
            character.position.x += Math.min(diff * 0.15, smoothing.current)
        })

        // Cleanup on unmount
        return () =>
        {
            scene.remove(character)
            unsub_character_position()
            unsub_emotional_state()
            unsub_animation_tick()
        }
    }, [scene])

    return <div style={{ position: "absolute", bottom: 10, left: 10, color: "white", textAlign: "left" }}>
        Character position x {character.position.x.toFixed(2)} (target {target_x.current.toFixed(2)})<br />
        Smoothing {smoothing.current.toFixed(2)}
        (target_x.current - character.position.x) {((target_x.current - character.position.x) * 0.1).toFixed(4)}
    </div>
}
