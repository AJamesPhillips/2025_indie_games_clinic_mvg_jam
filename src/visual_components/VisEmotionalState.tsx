import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"
import pub_sub from "../state/pub_sub"

const { HOUSE_LENGTH } = CONSTANTS

export const VisEmotionalState = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Render roots of depresxiety
        // For now just use a box and the thicker it is the worse the state
        const depresxiety_geometry = new THREE.BoxGeometry(HOUSE_LENGTH, 1, 1) //habitual_ref.current.depresxiety.current, habitual_ref.current.depresxiety.current)
        const depresxiety_material = new THREE.MeshBasicMaterial({ color: 0x393222 })
        const depresxiety_mesh = new THREE.Mesh(depresxiety_geometry, depresxiety_material)
        depresxiety_mesh.position.set(-1, -1, 6)
        // scene.add(depresxiety_mesh)


        // Render whirlwind of igitation
        const wind = create_wind_particles(scene)


        const wind_strength = { target: 1 }
        const unsub_character_state = pub_sub.sub("character_state", state =>
        {
            // Update depresxiety mesh
            // depresxiety_mesh.scale.x = Math.max(depresxiety.current, 0.1)
            // depresxiety_mesh.scale.y = Math.max(depresxiety.current, 0.1)
            // depresxiety_mesh.scale.z = Math.max(depresxiety.current, 0.1)
            depresxiety_mesh.position.y = depresxiety_mesh.scale.y / 2 - 1
            depresxiety_mesh.position.z = depresxiety_mesh.scale.z / 2 + 6

            wind_strength.target = state.depresxiety
        })

        const unsub_animation_tick = pub_sub.sub("animation_tick", _ =>
        {
            wind.update(wind_strength.target)
        })

        // Cleanup on unmount
        return () =>
        {
            // unsub_emotional_state_habitual()
            unsub_character_state()
            unsub_animation_tick()

            scene.remove(depresxiety_mesh)
            depresxiety_geometry.dispose()
            depresxiety_material.dispose()

            wind.remove()
        }
    }, [scene])

    return null
}


function create_wind_particles(scene: THREE.Scene)
{
    const START_X = HOUSE_LENGTH
    const END_X_ish = -HOUSE_LENGTH * (CONSTANTS.USE_ORTHOGRAPHIC_CAMERA ? 0.5 : 3)
    const END_X_FADE = 0
    const LENGTH = START_X - END_X_ish
    const source = new THREE.Vector3(START_X, 4, 0)
    const PARTICLE_COUNT = CONSTANTS.USE_ORTHOGRAPHIC_CAMERA ? 300 : 100
    const RADIUS = 4

    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++)
    {
        const angle = Math.random() * Math.PI * 2
        const radius = Math.random() * RADIUS

        positions[i * 3] = source.x - (Math.random() * LENGTH)
        positions[i * 3 + 1] = source.y + Math.cos(angle) * radius
        positions[i * 3 + 2] = source.z + Math.sin(angle) * radius

        velocities[i * 3] = 0
        velocities[i * 3 + 1] = 0
        velocities[i * 3 + 2] = 0
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute("velocity", new THREE.BufferAttribute(velocities, 3))

    const material = new THREE.PointsMaterial({
        color: 0xaaaaaa,
        size: CONSTANTS.USE_ORTHOGRAPHIC_CAMERA ? 3.5 : 0.1,
        transparent: true,
        opacity: 1,
    })
    const points = new THREE.Points(geometry, material)
    points.position.set(0, 0, -4)
    scene.add(points)

    return {
        update: (wind_strength: number) =>
        {
            material.opacity = wind_strength
            const positions = geometry.getAttribute("position")
            const velocities = geometry.getAttribute("velocity")
            for (let i = 0; i < PARTICLE_COUNT; i++)
            {
                // Update velocity based on wind strength
                velocities.array[i * 3] = -wind_strength
                velocities.array[i * 3 + 1]! += (Math.random() - 0.5) * wind_strength * 0.001
                velocities.array[i * 3 + 2]! += (Math.random() - 0.5) * wind_strength * 0.001

                // Update position based on velocity
                positions.array[i * 3]! += velocities.array[i * 3]!
                positions.array[i * 3 + 1]! += velocities.array[i * 3 + 1]!
                positions.array[i * 3 + 2]! += velocities.array[i * 3 + 2]!

                // Reset particle if it goes too high or too far out
                const distance_y_from_center = Math.abs(positions.array[i * 3 + 1]! - source.y)
                const distance_z_from_center = Math.abs(positions.array[i * 3 + 2]! - source.z)
                const far_out = distance_y_from_center > RADIUS || distance_z_from_center > RADIUS
                if (positions.array[i * 3]! < (END_X_ish - ((i / PARTICLE_COUNT) * END_X_FADE)) || far_out)
                {
                    const angle = Math.random() * Math.PI * 2
                    const radius = Math.random() * RADIUS
                    positions.array[i * 3] = source.x - (Math.random() * 2)
                    positions.array[i * 3 + 1] = source.y + Math.cos(angle) * radius
                    positions.array[i * 3 + 2] = source.z + Math.sin(angle) * radius

                    velocities.array[i * 3] = 0
                    velocities.array[i * 3 + 1] = 0
                    velocities.array[i * 3 + 2] = 0
                }
            }
            positions.needsUpdate = true
            velocities.needsUpdate = true
        },
        remove: () =>
        {
            scene.remove(points)
            geometry.dispose()
            material.dispose()
        }
    }
}
