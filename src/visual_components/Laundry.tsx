import { useEffect, useRef, useState } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"
import { handle_character_task } from "../utils/handle_character_task"


const { LAUNDRY_AND_MACHINE_POSITION, LAUNDRY_MACHINE_SIZE } = CONSTANTS

export const Laundry = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    const laundry_items = useRef<LaundryItems>()
    const [laundry_count_target, set_laundry_count_target] = useState(20)

    useEffect(() =>
    {
        if (!scene) return

        const laundry = new THREE.Group()
        scene.add(laundry)

        // Laundry machine
        const laundry_machine_geometry = new THREE.BoxGeometry(LAUNDRY_MACHINE_SIZE.x, LAUNDRY_MACHINE_SIZE.y, LAUNDRY_MACHINE_SIZE.z)
        const laundry_machine_material = new THREE.MeshStandardMaterial({ color: 0xffffff })
        const laundry_machine_mesh = new THREE.Mesh(laundry_machine_geometry, laundry_machine_material)
        laundry_machine_mesh.position.copy(LAUNDRY_AND_MACHINE_POSITION)
        laundry.add(laundry_machine_mesh)

        // puddle on floor in front of machine
        const puddle_shape = new THREE.Shape()
        puddle_shape.moveTo(0, 0)
        puddle_shape.bezierCurveTo(0.3, 0.1, 0.5, 0.2, 0.6, 0.0)
        puddle_shape.bezierCurveTo(1.7, -0.2, 0.4, -0.4, 0.2, -0.3)
        puddle_shape.bezierCurveTo(-0.1, -0.4, -0.3, -0.2, -0.4, 0.0)
        puddle_shape.bezierCurveTo(-0.3, 0.2, -0.1, 0.1, 0, 0)

        const puddle_geometry = new THREE.ShapeGeometry(puddle_shape)
        const puddle_material = new THREE.MeshStandardMaterial({ color: 0x0000ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide })
        const puddle_mesh = new THREE.Mesh(puddle_geometry, puddle_material)
        puddle_mesh.rotation.z = -Math.PI / 2
        puddle_mesh.rotation.x = Math.PI / 2
        puddle_mesh.position.set(LAUNDRY_AND_MACHINE_POSITION.x, 0.01, LAUNDRY_AND_MACHINE_POSITION.z + 1.6)
        laundry.add(puddle_mesh)


        laundry_items.current = new LaundryItems(laundry)

        const unsub_handle_character_task = handle_character_task(laundry_machine_mesh.position.x + 0.5, "laundry", set_laundry_count_target, laundry_items.current.MAX_LAUNDRY)

        // Cleanup on unmount
        return () =>
        {
            unsub_handle_character_task()
            scene.remove(laundry)
            laundry_machine_geometry.dispose()
            laundry_machine_material.dispose()
        }
    }, [scene])


    laundry_items.current?.update_laundry_items(laundry_count_target)


    return <div style={{ position: "absolute", top: 130, left: 0, color: "white", padding: 10 }}>
        Laundry count: {laundry_count_target}
    </div>
}



class LaundryItems
{
    private _MAX_LAUNDRY = 50
    private _laundry_items: THREE.Mesh[] = []

    constructor(laundry: THREE.Group)
    {
        const LAUNDRY_ITEM_THICKNESS = 0.1
        const laundry_item_geometry = new THREE.BoxGeometry(0.4, LAUNDRY_ITEM_THICKNESS, 0.4)
        // Turned all the clothes pink in the wash again!
        const laundry_material = new THREE.MeshStandardMaterial({ color: 0xffbbbb })

        const ty = LAUNDRY_ITEM_THICKNESS / 2
        const by = LAUNDRY_AND_MACHINE_POSITION.y + LAUNDRY_MACHINE_SIZE.y / 2 + ty
        const x_positions = [-0.85, 0.42, -0.16, 0.93,  0.91, -0.95]
        const y_positions = [ty,    by,   by,    ty,    ty,   ty]
        const z_positions = [-0.2,  0.12, -0.2,  -0.23, 0.44, 0.44]
        const y_rotation =  [0.3,   0.12, -0.29, -0.23, 0.34, -0.12]
        const stack_sizes = [0, 0, 0, 0, 0, 0] // number of laundry_items in each stack
        function spawn_laundry_item()
        {
            const stack_index = Math.floor(Math.random() * 6)
            const x = x_positions[stack_index]!
            const y = y_positions[stack_index]!
            const z = z_positions[stack_index]!

            const laundry_item_mesh = new THREE.Mesh(laundry_item_geometry, laundry_material)
            laundry_item_mesh.position.set(
                LAUNDRY_AND_MACHINE_POSITION.x + x * (LAUNDRY_MACHINE_SIZE.x - 0.1),
                y + 0.01 + (LAUNDRY_ITEM_THICKNESS + 0.01) * stack_sizes[stack_index]!,
                LAUNDRY_AND_MACHINE_POSITION.z + z * (LAUNDRY_MACHINE_SIZE.z - 0.1)
            )
            laundry_item_mesh.rotation.y = y_rotation[stack_index]!
            stack_sizes[stack_index]! += 1

            laundry.add(laundry_item_mesh)
            return laundry_item_mesh
        }

        for (let i = 0; i < this._MAX_LAUNDRY; ++i)
        {
            this._laundry_items.push(spawn_laundry_item())
        }
    }

    get MAX_LAUNDRY() { return this._MAX_LAUNDRY }

    update_laundry_items(laundry_count_target: number)
    {
        // Make sure we only display laundry_items up to the target and hide the
        // rest until they are needed
        for (let i = 0; i < this._MAX_LAUNDRY; ++i)
        {
            this._laundry_items[i]!.visible = (i < laundry_count_target)
        }
    }
}
