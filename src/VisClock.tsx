import * as THREE from "three"

import { useEffect } from "preact/hooks"
import CONSTANTS from "./constants"


const { CLOCK_POSITION } = CONSTANTS

export const VisClock = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Clock
        const clock_geometry = new THREE.CircleGeometry(0.35, 32)
        const clock_material = new THREE.MeshStandardMaterial({ color: 0xffffff })
        const clock_mesh = new THREE.Mesh(clock_geometry, clock_material)
        clock_mesh.position.set(CLOCK_POSITION.x, CLOCK_POSITION.y, CLOCK_POSITION.z)
        scene.add(clock_mesh)

        // Clock hands
        const hour_hand_rotation = new THREE.Group()
        hour_hand_rotation.position.set(CLOCK_POSITION.x, CLOCK_POSITION.y, CLOCK_POSITION.z + 0.01)
        scene.add(hour_hand_rotation)

        const minute_hand_rotation = new THREE.Group()
        minute_hand_rotation.position.set(CLOCK_POSITION.x, CLOCK_POSITION.y, CLOCK_POSITION.z + 0.01)
        scene.add(minute_hand_rotation)

        const hand_material = new THREE.MeshStandardMaterial({ color: 0x000000 })

        const hour_hand_length = 0.15
        const hour_hand_geometry = new THREE.BoxGeometry(0.04, hour_hand_length, 0.01)
        const hour_hand_mesh = new THREE.Mesh(hour_hand_geometry, hand_material)
        hour_hand_mesh.position.set(0, hour_hand_length / 2, 0) // position relative to rotation center
        hour_hand_rotation.add(hour_hand_mesh)

        const minute_hand_length = 0.3
        const minute_hand_geometry = new THREE.BoxGeometry(0.02, minute_hand_length, 0.01)
        const minute_hand_mesh = new THREE.Mesh(minute_hand_geometry, hand_material)
        minute_hand_mesh.position.set(0, minute_hand_length / 2, 0) // position relative to rotation center
        minute_hand_rotation.add(minute_hand_mesh)


        function set_clock_time(date: Date)
        {
            const hours = date.getHours() % 12
            const minutes = date.getMinutes()
            const minute_ratio = minutes / 60
            const hour_ratio = (hours + minute_ratio) / 12
            const hour_angle = -hour_ratio * Math.PI * 2
            const minute_angle = -minute_ratio * Math.PI * 2
            hour_hand_rotation.rotation.z = hour_angle
            minute_hand_rotation.rotation.z = minute_angle
        }

        const now = new Date()
        // The clock's batteries are low, the minute hand is feebly trying to
        // advance, but it can't even make it round to the next hour.
        now.setMinutes(40)
        set_clock_time(new Date())


        // Replace with a sub to "audio:beat" (if implemented)
        setInterval(() =>
        {
            now.setMinutes(41)
            set_clock_time(now)
            setTimeout(() =>
            {
                now.setMinutes(40)
                set_clock_time(now)
            }, 200)
        }, 1000)

        // Cleanup on unmount
        return () =>
        {
            scene.remove(clock_mesh)
            clock_geometry.dispose()
            clock_material.dispose()

            scene.remove(hour_hand_rotation)
            scene.remove(minute_hand_rotation)
            hour_hand_geometry.dispose()
            minute_hand_geometry.dispose()
            hand_material.dispose()
        }
    }, [scene])

    return null
}
