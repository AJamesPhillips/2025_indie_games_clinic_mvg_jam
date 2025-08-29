import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { LAUNDRY_AND_MACHINE_POSITION, LAUNDRY_MACHINE_SIZE } = CONSTANTS

export const Laundry = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Laundry machine
        const laundry_machine_geometry = new THREE.BoxGeometry(LAUNDRY_MACHINE_SIZE.x, LAUNDRY_MACHINE_SIZE.y, LAUNDRY_MACHINE_SIZE.z)
        const laundry_machine_material = new THREE.MeshStandardMaterial({ color: 0xffffff })
        const laundry_machine_mesh = new THREE.Mesh(laundry_machine_geometry, laundry_machine_material)
        laundry_machine_mesh.position.copy(LAUNDRY_AND_MACHINE_POSITION)
        scene.add(laundry_machine_mesh)

        // Laundry
        const laundry_geometry = new THREE.BoxGeometry(0.4, 0.2, 0.4)
        // They're turned all their clothes pink in the wash again
        const laundry_material = new THREE.MeshStandardMaterial({ color: 0xffbbbb })
        const laundry_mesh = new THREE.Mesh(laundry_geometry, laundry_material)
        laundry_mesh.position.copy({ ...LAUNDRY_AND_MACHINE_POSITION, y: LAUNDRY_AND_MACHINE_POSITION.y + LAUNDRY_MACHINE_SIZE.y / 2 + 0.1 })
        scene.add(laundry_mesh)


        // Cleanup on unmount
        return () =>
        {
            scene.remove(laundry_machine_mesh)
            laundry_machine_geometry.dispose()
            laundry_machine_material.dispose()
        }
    }, [scene])

    return null
}
