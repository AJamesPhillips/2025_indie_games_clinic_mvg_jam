import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { DOOR_SIZE, DOOR_POSITION } = CONSTANTS

export const Door = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Door
        const door_geometry = new THREE.BoxGeometry(DOOR_SIZE.x, DOOR_SIZE.y, DOOR_SIZE.z)
        const door_material = new THREE.MeshStandardMaterial({ color: 0xffffff })
        const door_mesh = new THREE.Mesh(door_geometry, door_material)
        door_mesh.position.copy(DOOR_POSITION)
        door_mesh.rotation.y = Math.PI / 2
        scene.add(door_mesh)


        // Cleanup on unmount
        return () =>
        {
            scene.remove(door_mesh)
            door_geometry.dispose()
            door_material.dispose()
        }
    }, [scene])

    return null
}
