import { useEffect, useRef, useState } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"
import pub_sub from "../state/pub_sub"
import { LowPass } from "../utils/LowPass"


const {
    CHARACTER_HEIGHT,
    CHARACTER_WIDTH,
    CHARACTER_HEAD_TO_HEIGHT_RATIO,
    CHARACTER_BODY_TO_HEIGHT_RATIO,
    CHARACTER_INITIAL_POSITION,
} = CONSTANTS
const head_height = CHARACTER_HEIGHT * CHARACTER_HEAD_TO_HEIGHT_RATIO
const body_height = CHARACTER_HEIGHT * CHARACTER_BODY_TO_HEIGHT_RATIO
const leg_height = CHARACTER_HEIGHT - (head_height + body_height)

const SMOOTHING = 0.25
export const VisCharacter = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    const target_position_x = useRef(new LowPass(CHARACTER_INITIAL_POSITION.x, SMOOTHING))
    const [_, update_render] = useState({})
    const character = useRef(new THREE.Group())

    useEffect(() =>
    {
        if (!scene) return

        character.current = new THREE.Group()

        character.current.position.copy(CHARACTER_INITIAL_POSITION)
        scene.add(character.current)

        const legs = new THREE.Mesh(
            new THREE.CapsuleGeometry(CHARACTER_WIDTH / 2, leg_height / 2, 4, 8),
            new THREE.MeshStandardMaterial({ color: 0x777777 })
        )
        legs.position.y = leg_height / 2
        character.current.add(legs)

        const body = new THREE.Mesh(
            new THREE.CapsuleGeometry(CHARACTER_WIDTH / 2, body_height / 2, 4, 8),
            new THREE.MeshStandardMaterial({ color: 0x777777 })
        )
        body.position.y = leg_height + body_height / 2
        character.current.add(body)

        const head = new THREE.Mesh(
            new THREE.SphereGeometry(head_height, 16, 16),
            new THREE.MeshStandardMaterial({ color: 0xcccccc })
        )
        head.position.y = leg_height + body_height + head_height / 2
        character.current.add(head)


        const unsub_character_position = pub_sub.sub("character_moved_to", state =>
        {
            target_position_x.current.new_target(state.x)
        })


        const unsub_animation_tick = pub_sub.sub("animation_tick", _ =>
        {
            update_render({}) // allows/forces the debug UI to update
            character.current.position.x = target_position_x.current.value
        })

        // Cleanup on unmount
        return () =>
        {
            scene.remove(character.current)
            unsub_character_position()
            unsub_animation_tick()
            target_position_x.current.dispose()
        }
    }, [scene])

    return <div style={{ position: "absolute", bottom: 10, left: 10, color: "white", textAlign: "left" }}>
        Visual Character position x {character.current.position.x.toFixed(2)} (target {target_position_x.current.target.toFixed(2)})<br />
    </div>
}
