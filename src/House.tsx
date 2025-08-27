import * as THREE from "three"


const WALL_HEIGHT = 2
const WALL_THICKNESS = 0.01
const wall_material = new THREE.MeshStandardMaterial({ color: 0x999999 })

export const House = ({ scene }: { scene?: THREE.Scene }) =>
{
    if (!scene) return null

    // Add lights
    const light_ambient = new THREE.AmbientLight(0x404040) // soft white light
    scene.add(light_ambient)

    const light_directional = new THREE.DirectionalLight(0xffffff, 0.5)
    light_directional.position.set(1, 1, 1)
    scene.add(light_directional)

    // isometric grid helper
    const size = 100
    const divisions = 100
    const grid_helper = new THREE.GridHelper(size, divisions, 0x888888, 0x444444)
    scene.add(grid_helper)

    // Walls
    const walls: { x: number, z: number, width: number, depth: number }[] = [
        { x: -10, z: 3, width: WALL_THICKNESS, depth: 6 },
        { x: 10, z: 2, width: WALL_THICKNESS, depth: 4 },
        { x: 0, z: 0, width: 20, depth: WALL_THICKNESS },
    ]
    for (const wall of walls)
    {
        const wall_geometry = new THREE.BoxGeometry(wall.width, WALL_HEIGHT, wall.depth)
        const wall_mesh = new THREE.Mesh(wall_geometry, wall_material)
        wall_mesh.position.x = wall.x
        wall_mesh.position.z = wall.z
        wall_mesh.position.y = WALL_HEIGHT / 2
        scene.add(wall_mesh)
    }

    return null
}
