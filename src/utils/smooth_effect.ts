

export function smooth_effect(diff: number, scale = 1)
{
    return scale * (1 / (1 + Math.exp(-10 * diff)))
}
