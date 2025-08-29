import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { RUBBISH_BIN_SIZE, RUBBISH_BIN_POSITION } = CONSTANTS

export const RubbishBin = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Rubbish bin
        const rubbish_bin_geometry = new THREE.CylinderGeometry(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y, 32)
        const rubbish_bin_material = new THREE.MeshStandardMaterial({ color: 0x222222 })
        const rubbish_bin_mesh = new THREE.Mesh(rubbish_bin_geometry, rubbish_bin_material)
        rubbish_bin_mesh.position.copy(RUBBISH_BIN_POSITION)
        scene.add(rubbish_bin_mesh)

        // Recycling bin
        const recycling_geometry = new THREE.CylinderGeometry(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y, 32)
        const recycling_material = new THREE.MeshStandardMaterial({ color: 0xbbaa66 })
        const recycling_mesh = new THREE.Mesh(recycling_geometry, recycling_material)
        recycling_mesh.position.copy({ ...RUBBISH_BIN_POSITION, x: RUBBISH_BIN_POSITION.x - RUBBISH_BIN_SIZE.radius * 2 - 0.1 })
        scene.add(recycling_mesh)


        // Cleanup on unmount
        return () =>
        {
            scene.remove(rubbish_bin_mesh)
            rubbish_bin_geometry.dispose()
            rubbish_bin_material.dispose()
        }
    }, [scene])

    return null
}
