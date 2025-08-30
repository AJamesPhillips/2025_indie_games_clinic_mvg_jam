import pub_sub from "../state/pub_sub"


export class LowPass
{
    private _current_value: number
    private _target_value: number
    private _unsub_simulation_step: () => void

    /**
     *
     * @param initial_value
     * @param smoothing normally refered to as alpha, and normally between 0 and 1. Default 0.1
     * @param delta the threshold below which we snap to the target value. Default 0.0001
     */
    constructor(initial_value: number, smoothing: number = 0.1, delta: number = 1e-4)
    {
        this._current_value = initial_value
        this._target_value = initial_value

        this._unsub_simulation_step = pub_sub.sub("simulation_step", _ =>
        {
            const diff = this._target_value - this._current_value
            if (Math.abs(diff) < delta)
            {
                this._current_value = this._target_value
                return
            }

            this._current_value += diff * smoothing
        })
    }

    public new_target(value: number)
    {
        this._target_value = value
    }

    public get value(): number
    {
        return this._current_value
    }

    public get target(): number
    {
        return this._target_value
    }

    public dispose(): void
    {
        this._unsub_simulation_step()
    }
}
