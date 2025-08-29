import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { SINK_SIZE, SINK_AND_DISHES_POSITION } = CONSTANTS

export const Kitchen = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        const dish_count = { target: 10 }

        const FRIDGE_FREEZER_HEIGHT = 2
        const COOKER_WIDTH = 1

        const kitchen = new THREE.Group()
        scene.add(kitchen)

        // Fridge Freezer
        const fridge_freezer_geometry = new THREE.BoxGeometry(0.8, FRIDGE_FREEZER_HEIGHT, SINK_SIZE.z)
        const fridge_freezer_material = new THREE.MeshStandardMaterial({ color: 0xffffff })
        const fridge_freezer_mesh = new THREE.Mesh(fridge_freezer_geometry, fridge_freezer_material)
        fridge_freezer_mesh.position.copy({ ...SINK_AND_DISHES_POSITION, x: SINK_AND_DISHES_POSITION.x - COOKER_WIDTH - SINK_SIZE.x - 0.2, y: FRIDGE_FREEZER_HEIGHT / 2 })
        kitchen.add(fridge_freezer_mesh)

        // Cooker
        const cooker_geometry = new THREE.BoxGeometry(COOKER_WIDTH, SINK_SIZE.y, SINK_SIZE.z)
        const cooker_material = new THREE.MeshStandardMaterial({ color: 0x222222 })
        const cooker_mesh = new THREE.Mesh(cooker_geometry, cooker_material)
        cooker_mesh.position.copy({ ...SINK_AND_DISHES_POSITION, x: SINK_AND_DISHES_POSITION.x - SINK_SIZE.x - 0.1 })
        kitchen.add(cooker_mesh)

        // Sink
        const sink_geometry = new THREE.BoxGeometry(SINK_SIZE.x, SINK_SIZE.y, SINK_SIZE.z)
        const sink_material = new THREE.MeshStandardMaterial({ color: 0xcccccc })
        const sink_mesh = new THREE.Mesh(sink_geometry, sink_material)
        sink_mesh.position.copy(SINK_AND_DISHES_POSITION)
        kitchen.add(sink_mesh)


        const dishes = new Dishes(kitchen)
        dishes.update_dishes(dish_count.target)


        // Cleanup on unmount
        return () =>
        {
            scene.remove(kitchen)
            fridge_freezer_geometry.dispose()
            fridge_freezer_material.dispose()
            cooker_geometry.dispose()
            cooker_material.dispose()
            sink_geometry.dispose()
            sink_material.dispose()
        }
    }, [scene])

    return null
}


class Dishes
{
    private _MAX_DISHES = 50
    private _dishes: THREE.Mesh[] = []

    constructor(kitchen: THREE.Group)
    {

        const DISH_THICKNESS = 0.02
        const dish_geometry = new THREE.CylinderGeometry(0.12, 0.12, DISH_THICKNESS, 32)
        const dish_material = new THREE.MeshStandardMaterial({ color: 0xffffff })

        const x_positions = [0.2, 0.42, 0.26, 0.43, 0.31]
        const z_positions = [0.04, 0.12, -0.29, -0.23, 0.34]
        const stack_sizes = [0, 0, 0, 0, 0] // number of dishes in each stack
        function spawn_dish()
        {
            const stack_index = Math.floor(Math.random() * 5)
            const x = x_positions[stack_index]!
            const z = z_positions[stack_index]!

            const dish_mesh = new THREE.Mesh(dish_geometry, dish_material)
            dish_mesh.position.set(
                SINK_AND_DISHES_POSITION.x + x * (SINK_SIZE.x - 0.1),
                SINK_AND_DISHES_POSITION.y + SINK_SIZE.y / 2 + 0.01 + (DISH_THICKNESS + 0.01) * stack_sizes[stack_index]!,
                SINK_AND_DISHES_POSITION.z + z * (SINK_SIZE.z - 0.1)
            )
            stack_sizes[stack_index]! += 1

            kitchen.add(dish_mesh)
            return dish_mesh
        }

        for (let i = 0; i < this._MAX_DISHES; ++i)
        {
            this._dishes.push(spawn_dish())
        }
    }

    update_dishes(dish_count_target: number)
    {
        // Make sure we only display dishes up to the target and hide the
        // rest until they are needed
        for (let i = 0; i < this._MAX_DISHES; ++i)
        {
            this._dishes[i]!.visible = (i < dish_count_target)
        }
    }
}
