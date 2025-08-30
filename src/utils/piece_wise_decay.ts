

export function piece_wise_decay(energy_level: number, n = 2, t = 4, scale = 0.12): number
{
    return (1 - Math.pow(Math.max(0, energy_level * t - (t - 1)), n)) * scale
}
