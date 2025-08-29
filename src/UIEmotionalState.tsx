import * as THREE from "three"

import { useEffect } from "preact/hooks"
import CONSTANTS from "./constants"
import pub_sub from "./state/pub_sub"

const { HOUSE_LENGTH, CHARACTER_INITIAL_STATE } = CONSTANTS

export const UIEmotionalState = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        const layer = CHARACTER_INITIAL_STATE.habit_pattern_layers[0]!
        // depression & anxiety
        const depresziety = { current: layer.depresziety, target: layer.depresziety }
        const equanimity = { current: layer.equanimity, target: layer.equanimity }
        // irritation and agitation
        const igitation = { current: layer.igitation, target: layer.igitation }
        const emotional_state = { current: CHARACTER_INITIAL_STATE.current_emotional_state, target: CHARACTER_INITIAL_STATE.current_emotional_state }


        // Render roots of depresziety
        // For now just use a box and the thicker it is the worse the state
        const depresziety_geometry = new THREE.BoxGeometry(HOUSE_LENGTH, depresziety.current, depresziety.current)
        const depresziety_material = new THREE.MeshBasicMaterial({ color: 0x393222 })
        const depresziety_mesh = new THREE.Mesh(depresziety_geometry, depresziety_material)
        depresziety_mesh.position.set(-1, -1, 6)
        scene.add(depresziety_mesh)


        // Render whirlwind of igitation
        const wind = create_wind_particles(scene)


        // Render emotional state
        // Experiment with using a box for a fire place and when
        // emotional_state.current is <= depresziety.current then the fire is
        // between out, then embers, then bigger embers and choking black smoke
        // then when emotional_state.current is >= (1 - igitation.current) then
        // the fire is roaring out of control with big flames and sparks flying
        // everywhere.
        // Otherwise the fire is a nice steady burn.
        // For now just use a box it's either black, orange or red depending on
        // logic above.
        const emotional_state_geometry = new THREE.BoxGeometry(1, 1, 1)
        const emotional_state_material = new THREE.MeshBasicMaterial({ color: 0x222222 })
        const emotional_state_mesh = new THREE.Mesh(emotional_state_geometry, emotional_state_material)
        emotional_state_mesh.position.set((-HOUSE_LENGTH / 2 + 0.5), 0.5, 3)
        scene.add(emotional_state_mesh)


        const unsub_emotional_state = pub_sub.sub("emotional_state", state =>
        {
            depresziety.target = state.habit_pattern_layers[0]!.depresziety
            equanimity.target = state.habit_pattern_layers[0]!.equanimity
            igitation.target = state.habit_pattern_layers[0]!.igitation
            emotional_state.target = state.current
        })

        const unsub_animation_tick = pub_sub.sub("animation_tick", _ =>
        {
            // Smoothly move current to target
            const SMOOTHING = 0.1
            depresziety.current += (depresziety.target - depresziety.current) * SMOOTHING
            equanimity.current += (equanimity.target - equanimity.current) * SMOOTHING
            igitation.current += (igitation.target - igitation.current) * SMOOTHING
            emotional_state.current += (emotional_state.target - emotional_state.current) * SMOOTHING


            // Update depresziety mesh
            depresziety_mesh.scale.x = Math.max(depresziety.current, 0.1)
            depresziety_mesh.scale.y = Math.max(depresziety.current, 0.1)
            depresziety_mesh.scale.z = Math.max(depresziety.current, 0.1)
            depresziety_mesh.position.y = depresziety_mesh.scale.y / 2 - 1
            depresziety_mesh.position.z = depresziety_mesh.scale.z / 2 + 6


            // Update igitation mesh
            wind.update(igitation.current)


            // Update emotional state mesh colour
            if (emotional_state.current <= depresziety.current)
            {
                // Fire is out or embers
                emotional_state_material.color.set(0x222222)
            }
            else if (emotional_state.current >= (1 - igitation.current))
            {
                // Fire is out of control
                emotional_state_material.color.set(0xff4444)
            }
            else
            {
                // Nice steady burn
                emotional_state_material.color.set(0xaa6622)
            }
        })

        // Cleanup on unmount
        return () =>
        {
            unsub_emotional_state()
            unsub_animation_tick()

            scene.remove(depresziety_mesh)
            depresziety_geometry.dispose()
            depresziety_material.dispose()

            wind.remove()

            scene.remove(emotional_state_mesh)
            emotional_state_geometry.dispose()
            emotional_state_material.dispose()
        }
    }, [scene])

    return null
}


function create_wind_particles(scene: THREE.Scene)
{
    const START_X = HOUSE_LENGTH
    const END_X_ish = -HOUSE_LENGTH*3
    const END_X_FADE = 0
    const LENGTH = START_X - END_X_ish
    const source = new THREE.Vector3(START_X, 4, 0)
    const PARTICLE_COUNT = 100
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

    const material = new THREE.PointsMaterial({ color: 0xaaaaaa, size: 0.1, transparent: true, opacity: 1 })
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
