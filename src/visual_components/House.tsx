import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const {
    WALL_HEIGHT,
    WALL_THICKNESS,
    COLOUR_WALL,
    HOUSE_LENGTH,
    DOOR_SIZE,
    DOOR_POSITION,
    WINDOW_SIZE,
    WINDOW_AND_BLIND_POSITION,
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
        const door_start_z = DOOR_POSITION.z - DOOR_SIZE.x / 2
        const above_door_height = WALL_HEIGHT - DOOR_SIZE.y
        const door_end_z = DOOR_POSITION.z + DOOR_SIZE.x / 2
        const window_start_z = WINDOW_AND_BLIND_POSITION.z - WINDOW_SIZE.x / 2
        const window_end_z = WINDOW_AND_BLIND_POSITION.z + WINDOW_SIZE.x / 2
        const extra_wall_width = 3
        const walls: { x: number, z: number, width: number, depth: number, y?: number, height?: number }[] = [
            { x: -HOUSE_LENGTH/2, z: 2, width: WALL_THICKNESS, depth: 4 },
            { x: 0, z: 0, width: HOUSE_LENGTH, depth: WALL_THICKNESS },

            { x: HOUSE_LENGTH/2, z: door_start_z / 2, width: WALL_THICKNESS, depth: door_start_z },
            { x: HOUSE_LENGTH/2, z: door_start_z + DOOR_SIZE.x / 2, width: WALL_THICKNESS, depth: DOOR_SIZE.x, y: DOOR_SIZE.y + above_door_height / 2, height: above_door_height },
            { x: HOUSE_LENGTH/2, z: (door_end_z + window_start_z) / 2, width: WALL_THICKNESS, depth: window_start_z - door_end_z },
            { x: HOUSE_LENGTH/2, z: window_start_z + WINDOW_SIZE.x / 2, width: WALL_THICKNESS, depth: WINDOW_SIZE.x, y: WINDOW_SIZE.y + above_door_height / 2, height: above_door_height },
            { x: HOUSE_LENGTH/2, z: window_end_z + extra_wall_width / 2, width: WALL_THICKNESS, depth: extra_wall_width },
        ]
        const wall_meshes = walls.map(wall =>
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
