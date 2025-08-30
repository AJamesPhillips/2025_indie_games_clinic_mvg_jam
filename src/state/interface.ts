
export interface ICharacterState
{
    position_x: number
    current_emotional_state: number
    progress: number
    active_working: boolean
    had_success: boolean
    received_love: boolean
}

export type WORK_TYPE = false | "laundry" | "dishes" | "rubbish"
