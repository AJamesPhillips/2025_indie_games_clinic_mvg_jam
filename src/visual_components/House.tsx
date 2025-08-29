import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const {
    WALL_HEIGHT,
    COLOUR_WALL,
    WALLS,
} = CONSTANTS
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
        const wall_meshes = WALLS.map(wall =>
        {
            const wall_geometry = new THREE.BoxGeometry(wall.width, WALL_HEIGHT, wall.depth)
            const wall_mesh = new THREE.Mesh(wall_geometry, wall_material)
            wall_mesh.position.x = wall.x
            wall_mesh.position.z = wall.z
            wall_mesh.position.y = WALL_HEIGHT / 2
            if (wall.y) wall_mesh.position.y = wall.y
            if (wall.height) wall_mesh.scale.y = wall.height / WALL_HEIGHT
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
