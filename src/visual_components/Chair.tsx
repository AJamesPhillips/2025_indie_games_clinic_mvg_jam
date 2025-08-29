import { useEffect } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"


const { CHAIR_POSITION } = CONSTANTS

export const Chair = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return

        const chair = new THREE.Group()
        scene.add(chair)

        const seat = new THREE.Mesh(
            new THREE.BoxGeometry(0.5, 0.05, 0.5),
            new THREE.MeshStandardMaterial({ color: 0x8B4513 })
        )
        seat.position.y = 0.5
        chair.add(seat)

        const backrest = new THREE.Mesh(
            new THREE.BoxGeometry(0.5, 0.5, 0.05),
            new THREE.MeshStandardMaterial({ color: 0x8B4513 })
        )
        backrest.position.y = 0.75
        backrest.position.z = -0.225
        chair.add(backrest)

        const leg_positions = [
            [-0.225, 0.25, -0.225],
            [0.225, 0.25, -0.225],
            [-0.225, 0.25, 0.225],
            [0.225, 0.25, 0.225],
        ]
        leg_positions.forEach(pos =>
        {
            const leg = new THREE.Mesh(
                new THREE.CylinderGeometry(0.025, 0.025, 0.5),
                new THREE.MeshStandardMaterial({ color: 0x8B4513 })
            )
            leg.position.set(pos[0]!, pos[1]!, pos[2]!)
            chair.add(leg)
        })

        chair.position.copy(CHAIR_POSITION)
        chair.rotation.y -= Math.PI / 4

        return () =>
        {
            scene.remove(chair)
        }
    }, [scene])

    return null
}


// export const ArmChair = ({ scene }: { scene: THREE.Scene | undefined }) =>
// {
//     useEffect(() =>
//     {
//         if (!scene) return

//         const chair = new THREE.Group()
//         scene.add(chair)

//         const seat = new THREE.Mesh(
//             new THREE.BoxGeometry(0.7, 0.05, 0.7),
//             new THREE.MeshStandardMaterial({ color: 0x8B4513 })
//         )
//         seat.position.y = 0.5
//         chair.add(seat)

//         const backrest = new THREE.Mesh(
//             new THREE.BoxGeometry(0.7, 0.7, 0.05),
//             new THREE.MeshStandardMaterial({ color: 0x8B4513 })
//         )
//         backrest.position.y = 0.85
//         backrest.position.z = -0.325
//         chair.add(backrest)

//         const armrest_left = new THREE.Mesh(
//             new THREE.BoxGeometry(0.1, 0.4, 0.7),
//             new THREE.MeshStandardMaterial({ color: 0x8B4513 })
//         )
//         armrest_left.position.y = 0.7
//         armrest_left.position.x = -0.35
//         chair.add(armrest_left)

//         const armrest_right = new THREE.Mesh(
//             new THREE.BoxGeometry(0.1, 0.4, 0.7),
//             new THREE.MeshStandardMaterial({ color: 0x8B4513 })
//         )
//         armrest_right.position.y = 0.7
//         armrest_right.position.x = 0.35
//         chair.add(armrest_right)

//         const leg_positions = [
//             [-0.325, 0.25, -0.325],
//             [0.325, 0.25, -0.325],
//             [-0.325, 0.25, 0.325],
//             [0.325, 0.25, 0.325],
//         ]
//         leg_positions.forEach(pos =>
//         {
//             const leg = new THREE.Mesh(
//                 new THREE.CylinderGeometry(0.03, 0.03, 0.5),
//                 new THREE.MeshStandardMaterial({ color: 0x8B4513 })
//             )
//             leg.position.set(pos[0]!, pos[1]!, pos[2]!)
//             chair.add(leg)
//         })

//         chair.position.set(-HOUSE_LENGTH/2 + 5, 0, 2)
//         chair.rotation.y -= Math.PI / 4
//         return () =>
//         {
//             scene.remove(chair)
//         }
//     }, [scene])
//     return null
// }
