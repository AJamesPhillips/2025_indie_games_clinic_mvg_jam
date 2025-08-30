
export interface ICharacterState
{
    position_x: number
    current_emotional_state: number
    progress: number
    active_working: boolean
    had_success: boolean
    received_love: boolean
}

export interface HabitualPattern
{
    depresxiety: { current: number, target: number }
    equanimity: { current: number, target: number }
    igitation: { current: number, target: number }
}

export interface HabitPatternLayer
{
    depresxiety: number
    equanimity: number
    igitation: number
}

export type WORK_TYPE = false | "laundry" | "dishes" | "rubbish"
