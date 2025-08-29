import * as THREE from "three"

import { useEffect } from "preact/hooks"
import CONSTANTS from "./constants"


const { WALL_HEIGHT, WALL_THICKNESS, COLOUR_WALL, HOUSE_LENGTH } = CONSTANTS
const wall_material = new THREE.MeshStandardMaterial({ color: COLOUR_WALL })

export const House = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // isometric grid helper
        const size = 100
        const divisions = 100
        const grid_helper = new THREE.GridHelper(size, divisions, 0x888888, 0x444444)
        scene.add(grid_helper)

        // Walls
        const walls: { x: number, z: number, width: number, depth: number }[] = [
            { x: -HOUSE_LENGTH/2, z: 3, width: WALL_THICKNESS, depth: 6 },
            { x: HOUSE_LENGTH/2, z: 2, width: WALL_THICKNESS, depth: 4 },
            { x: 0, z: 0, width: HOUSE_LENGTH, depth: WALL_THICKNESS },
        ]
        const wall_meshes = walls.map(wall =>
        {
            const wall_geometry = new THREE.BoxGeometry(wall.width, WALL_HEIGHT, wall.depth)
            const wall_mesh = new THREE.Mesh(wall_geometry, wall_material)
            wall_mesh.position.x = wall.x
            wall_mesh.position.z = wall.z
            wall_mesh.position.y = WALL_HEIGHT / 2
            scene.add(wall_mesh)

            return wall_mesh
        })

        // Cleanup on unmount
        return () =>
        {
            scene.remove(grid_helper)
            wall_meshes.forEach(wall_mesh => scene.remove(wall_mesh))
        }
    }, [scene])

    return null
}
