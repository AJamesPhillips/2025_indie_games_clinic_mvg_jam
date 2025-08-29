import type { HabitPatternLayer } from "./state/interface"


const WALL_HEIGHT = 3
const WALL_THICKNESS = 0.01

const HOUSE_LENGTH = 20
const CHAIR_POSITION = { x: -HOUSE_LENGTH/2 + 3, y: 0, z: 2 }

const CHARACTER_INITIAL_POSITION = { ...CHAIR_POSITION }
const CHARACTER_ENERGY_GAIN = 0.01
const CHARACTER_INITIAL_STATE = {
    energy_level: 0.1,
    position: { x: CHARACTER_INITIAL_POSITION.x },
    habit_pattern_layers: [
        {
            depresziety: 0.8,
            equanimity: 0.05,
            igitation: 0.15,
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

const SINK_SIZE = { x: 1.5, y: 1, z: 0.8 }
const LAUNDRY_MACHINE_SIZE = { x: 0.8, y: 1, z: 0.8 }
const RUBBISH_BIN_SIZE = { radius: 0.25, y: 0.7 }
const SNEAKERS_SIZE = { x: 0.3, y: 0.15, z: 0.3 }
const DOOR_POSITION = { x: HOUSE_LENGTH/2, y: 1, z: 2 }

export default {
    WALL_HEIGHT,
    WALL_THICKNESS,
    HOUSE_LENGTH,

    CHARACTER_HEIGHT: 1.8,
    CHARACTER_WIDTH: 0.7,
    CHARACTER_HEAD_TO_HEIGHT_RATIO: 0.15,
    CHARACTER_BODY_TO_HEIGHT_RATIO: 0.35,

    COLOUR_WALL: 0x999999,
    COLOUR_CHARACTER_BODY: 0x555577,

    CHARACTER_ENERGY_GAIN,
    CHARACTER_INITIAL_STATE,
    CHARACTER_DEPRESZIETY_EFFECT_ON_ENERGY_LEVEL: -0.1,
    CHARACTER_IGITATION_EFFECT_ON_ENERGY_LEVEL: -0.1,

    CHARACTER_INITIAL_POSITION,
    CHAIR_POSITION,
    FIREPLACE_POSITION: { x: -HOUSE_LENGTH / 2 + 0.5, y: 0.5, z: 3 },
    // Put it behind the character on the wall: it's broken, like them, and
    // they're ignoring it despite being right next to it.
    CLOCK_POSITION: { x: -HOUSE_LENGTH/2 + 3, y: WALL_HEIGHT - 1, z: 0.1 },
    BED_POSITION: { x: -HOUSE_LENGTH/2 + 5, y: 0, z: -3 },
    SINK_SIZE,
    SINK_AND_DISHES_POSITION: { x: -3, y: SINK_SIZE.y / 2, z: SINK_SIZE.z / 2 },
    LAUNDRY_MACHINE_SIZE,
    LAUNDRY_AND_MACHINE_POSITION: { x: HOUSE_LENGTH/2 - 5, y: LAUNDRY_MACHINE_SIZE.y / 2, z: LAUNDRY_MACHINE_SIZE.z / 2 },
    RUBBISH_BIN_SIZE,
    RUBBISH_BIN_POSITION: { x: 1, y: RUBBISH_BIN_SIZE.y / 2, z: RUBBISH_BIN_SIZE.radius },
    SNEAKERS_SIZE,
    // By the door so they have to step over them to leave?
    SNEAKERS_POSITION: { x: DOOR_POSITION.x - 0.6, y: SNEAKERS_SIZE.y/2, z: DOOR_POSITION.z + 0.6 },
    DOOR_SIZE: { x: 1, y: 2, z: 0.2 },
    DOOR_POSITION,
    WINDOW_SIZE: { x: 0.8, y: 2, z: 0.1 },
    WINDOW_AND_BLIND_POSITION: { x: HOUSE_LENGTH/2, y: 1, z: 3 },
}
