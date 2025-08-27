import * as THREE from "three"

import { useEffect } from "preact/hooks"
import CONSTANTS from "./constants"
import pub_sub from "./state/pub_sub"


const { CHARACTER_HEIGHT, CHARACTER_WIDTH, CHARACTER_BODY_HEAD_RATIO } = CONSTANTS
const head_height = CHARACTER_HEIGHT * CHARACTER_BODY_HEAD_RATIO
const body_height = CHARACTER_HEIGHT - head_height

export const Character = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        const character = new THREE.Group()
        character.position.set(0, 0, 3)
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

        const un_sub = pub_sub.sub("key_down", key =>
        {
            if (key === "ArrowUp") character.position.x += 0.1
            if (key === "ArrowDown") character.position.x -= 0.1
        })

        // Cleanup on unmount
        return () =>
        {
            scene.remove(character)
            un_sub()
        }
    }, [scene])

    return null
}
