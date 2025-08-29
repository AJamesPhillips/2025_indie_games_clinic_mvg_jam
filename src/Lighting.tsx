import * as THREE from "three"

import { useEffect } from "preact/hooks"


export const Lighting = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        // Add lights
        // const light_ambient = new THREE.AmbientLight(0x404040) // dim white light
        const light_ambient = new THREE.AmbientLight(0xffffff) // dim white light
        scene.add(light_ambient)

        const light_directional = new THREE.DirectionalLight(0xffffff, 0.5)
        light_directional.position.set(1, 1, 1)
        scene.add(light_directional)

        // Cleanup on unmount
        return () =>
        {
            scene.remove(light_ambient)
            scene.remove(light_directional)
        }
    }, [scene])

    return null
}
