import { useEffect, useRef, useState } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"
import { handle_character_task } from "../utils/handle_character_task"


const { SINK_SIZE, SINK_AND_DISHES_POSITION } = CONSTANTS

export const Kitchen = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    const dishes = useRef<Dishes>()
    const [dish_count_target, set_dish_count_target] = useState(10)


    useEffect(() =>
    {
        if (!scene) return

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

        // Mat on floor in front of sink
        const mat_geometry = new THREE.PlaneGeometry(1.2, 1)
        const mat_material = new THREE.MeshStandardMaterial({ color: 0x444444, side: THREE.DoubleSide })
        const mat_mesh = new THREE.Mesh(mat_geometry, mat_material)
        mat_mesh.rotation.x = Math.PI / 2
        mat_mesh.position.set(SINK_AND_DISHES_POSITION.x - 0.3, 0.01, SINK_AND_DISHES_POSITION.z + 1)
        kitchen.add(mat_mesh)


        dishes.current = new Dishes(kitchen)
        dishes.current.update_dishes(dish_count_target)

        const unsub_handle_character_task = handle_character_task(sink_mesh.position.x, "dishes", set_dish_count_target, dishes.current.MAX_DISHES)


        // Cleanup on unmount
        return () =>
        {
            unsub_handle_character_task()
            scene.remove(kitchen)
            fridge_freezer_geometry.dispose()
            fridge_freezer_material.dispose()
            cooker_geometry.dispose()
            cooker_material.dispose()
            sink_geometry.dispose()
            sink_material.dispose()
        }
    }, [scene])


    dishes.current?.update_dishes(dish_count_target)


    return <div style={{ position: "absolute", top: 70, left: 0, color: "white", padding: 10 }}>
        Dishes count: {dish_count_target}
    </div>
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

        const x_offset = -0.6
        const x_positions = [0.2, 0.42, 0.26, 0.43, 0.31]
        const z_positions = [0.04, 0.12, -0.29, -0.23, 0.34]
        const stack_sizes = [0, 0, 0, 0, 0] // number of dishes in each stack
        function spawn_dish(index: number)
        {
            // First 5 dishes go in their own stacks, then randomise
            const stack_index = index < 5 ? index : Math.floor(Math.random() * 5)
            const x = x_positions[stack_index]! + x_offset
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
            this._dishes.push(spawn_dish(i))
        }
    }

    get MAX_DISHES() { return this._MAX_DISHES }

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
