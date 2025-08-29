import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { WINDOW_SIZE, WINDOW_AND_BLIND_POSITION } = CONSTANTS

export const WindowAndBlind = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        const group = new THREE.Group()
        group.position.copy(WINDOW_AND_BLIND_POSITION)
        group.rotation.y = Math.PI / 2
        scene.add(group)

        // Window
        const window_geometry = new THREE.BoxGeometry(WINDOW_SIZE.x, WINDOW_SIZE.y, WINDOW_SIZE.z)
        const window_material = new THREE.MeshStandardMaterial({ color: 0x666633, transparent: true, opacity: 0.2 })
        const window_mesh = new THREE.Mesh(window_geometry, window_material)
        group.add(window_mesh)

        // Blind
        const blind_thickness = 0.01
        const blind_geometry = new THREE.BoxGeometry(WINDOW_SIZE.x, WINDOW_SIZE.y, blind_thickness)
        const blind_material = new THREE.MeshStandardMaterial({ color: 0x333344 })
        const blind_mesh = new THREE.Mesh(blind_geometry, blind_material)
        blind_mesh.position.z -= (WINDOW_SIZE.z / 2 + blind_thickness)
        group.add(blind_mesh)


        // Cleanup on unmount
        return () =>
        {
            scene.remove(group)
            window_geometry.dispose()
            window_material.dispose()
            blind_geometry.dispose()
            blind_material.dispose()
        }
    }, [scene])

    return null
}
