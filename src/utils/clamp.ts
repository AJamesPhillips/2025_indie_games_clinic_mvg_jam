

export function clamp(value: number, min: number, max: number, error?: boolean): number
{
    const new_value = Math.max(min, Math.min(max, value))

    if (error && new_value !== value)
    {
        throw new Error(`Value ${value} clamped to ${new_value} within range [${min}, ${max}]`)
    }

    return new_value
}
