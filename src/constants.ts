import type { HabitPatternLayer } from "./state/character"


const WALL_HEIGHT = 3
const WALL_THICKNESS = 0.01

const HOUSE_LENGTH = 20
const CHAIR_POSITION = { x: -HOUSE_LENGTH/2 + 3, y: 0, z: 2 }
const CHARACTER_INITIAL_POSITION = { ...CHAIR_POSITION }
const CHARACTER_INITIAL_STATE = {
    position: { x: CHARACTER_INITIAL_POSITION.x },
    habit_pattern_layers: [
        {
            depresziety: 0.8,
            equanimity: 0.05,
            igitation: 0.1,
        },
        {
            depresziety: 0.7,
            equanimity: 0.1,
            igitation: 0.15,
        },
        {
            depresziety: 0.6,
            equanimity: 0.15,
            igitation: 0.2,
        },
        {
            depresziety: 0.3,
            equanimity: 0.2,
            igitation: 0.5,
        },
        {
            depresziety: 0.35,
            equanimity: 0.35,
            igitation: 0.3,
        },
        {
            depresziety: 0.1,
            equanimity: 0.8,
            igitation: 0.1,
        },
    ] as HabitPatternLayer[],
    current_emotional_state: 0,
    progress: 0,
}


export default {
    WALL_HEIGHT,
    WALL_THICKNESS,
    HOUSE_LENGTH,

    CHARACTER_HEIGHT: 1.8,
    CHARACTER_WIDTH: 0.7,
    CHARACTER_BODY_HEAD_RATIO: 0.15,

    COLOUR_WALL: 0x999999,
    COLOUR_CHARACTER_BODY: 0x555577,

    CHAIR_POSITION,
    CHARACTER_INITIAL_POSITION,
    CHARACTER_INITIAL_STATE,
    // Put it behind the character on the wall: it's broken, like them, and
    // they're ignoring it despite being right next to it.
    CLOCK_POSITION: { x: -HOUSE_LENGTH/2 + 3, y: WALL_HEIGHT - 1, z: 0.1 },
    BED_POSITION: { x: -HOUSE_LENGTH/2 + 5, y: 0, z: -3 },
    SINK_AND_DISHES_POSITION: { x: HOUSE_LENGTH/2 - 5, y: 0, z: -3 },
    RUBBISH_BIN_POSITION: { x: HOUSE_LENGTH/2 - 3, y: 0, z: 2 },
    SNEAKERS_POSITION: { x: -HOUSE_LENGTH/2 + 3, y: 0, z: -2 },
    DOOR_POSITION: { x: -HOUSE_LENGTH/2, y: 0, z: 0 },
    WINDOW_AND_BLIND_POSITION: { x: 0, y: WALL_HEIGHT/2, z: -WALL_THICKNESS/2 + 0.01 },
}
