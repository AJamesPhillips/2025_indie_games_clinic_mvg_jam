import * as THREE from "three"

import { useEffect } from "preact/hooks"
// import CONSTANTS from "./constants"



export const UIEmotionalState = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    useEffect(() =>
    {
        if (!scene) return


        // Cleanup on unmount
        return () =>
        {

        }
    }, [scene])

    return null
}
