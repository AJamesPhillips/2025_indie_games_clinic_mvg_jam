import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { SNEAKERS_SIZE, SNEAKERS_POSITION } = CONSTANTS

export const Sneakers = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Sneakers
        const sneakers_geometry = new THREE.BoxGeometry(SNEAKERS_SIZE.x, SNEAKERS_SIZE.y, SNEAKERS_SIZE.z)
        const sneakers_material = new THREE.MeshStandardMaterial({ color: 0xffffff })
        const sneakers_mesh = new THREE.Mesh(sneakers_geometry, sneakers_material)
        sneakers_mesh.position.copy(SNEAKERS_POSITION)
        scene.add(sneakers_mesh)


        // Cleanup on unmount
        return () =>
        {
            scene.remove(sneakers_mesh)
            sneakers_geometry.dispose()
            sneakers_material.dispose()
        }
    }, [scene])

    return null
}
