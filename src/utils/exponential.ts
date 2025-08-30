import { clamp } from "./clamp"


const n = 2
export function exponential(energy_level: number, depresxiety: number): number
{
    energy_level = clamp(energy_level, 0, 1, false)
    const a = depresxiety / 10
    return Math.min(1, a + depresxiety * Math.pow(energy_level, n))
}
