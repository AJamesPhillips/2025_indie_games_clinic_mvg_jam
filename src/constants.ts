import type { HabitPatternLayer } from "./state/interface"

const HOUSE_LENGTH = 20
const DOOR_SIZE = { x: 1, y: 2, z: 0.2 }
const DOOR_POSITION = { x: HOUSE_LENGTH/2, y: 1, z: 2 }
const WINDOW_SIZE = { x: 0.8, y: 2, z: 0.1 }
const WINDOW_AND_BLIND_POSITION = { x: HOUSE_LENGTH/2, y: 1, z: 3 }

// +++  Walls  +++
const WALL_HEIGHT = 3
const WALL_THICKNESS = 0.01

const door_start_z = DOOR_POSITION.z - DOOR_SIZE.x / 2
const above_door_height = WALL_HEIGHT - DOOR_SIZE.y
const door_end_z = DOOR_POSITION.z + DOOR_SIZE.x / 2
const window_start_z = WINDOW_AND_BLIND_POSITION.z - WINDOW_SIZE.x / 2
const window_end_z = WINDOW_AND_BLIND_POSITION.z + WINDOW_SIZE.x / 2
const extra_wall_width = 3
const BACK_WALL = { x: 0, z: 0, width: HOUSE_LENGTH, depth: WALL_THICKNESS, height: WALL_HEIGHT }
const WALLS: { x: number, z: number, width: number, depth: number, y?: number, height?: number }[] = [
    { x: -HOUSE_LENGTH/2, z: 2, width: WALL_THICKNESS, depth: 4 },
    BACK_WALL,
    // wall parts near and around door and window
    { x: HOUSE_LENGTH/2, z: door_start_z / 2, width: WALL_THICKNESS, depth: door_start_z },
    { x: HOUSE_LENGTH/2, z: door_start_z + DOOR_SIZE.x / 2, width: WALL_THICKNESS, depth: DOOR_SIZE.x, y: DOOR_SIZE.y + above_door_height / 2, height: above_door_height },
    { x: HOUSE_LENGTH/2, z: (door_end_z + window_start_z) / 2, width: WALL_THICKNESS, depth: window_start_z - door_end_z },
    { x: HOUSE_LENGTH/2, z: window_start_z + WINDOW_SIZE.x / 2, width: WALL_THICKNESS, depth: WINDOW_SIZE.x, y: WINDOW_SIZE.y + above_door_height / 2, height: above_door_height },
    { x: HOUSE_LENGTH/2, z: window_end_z + extra_wall_width / 2, width: WALL_THICKNESS, depth: extra_wall_width },
]
// ---  Walls  ---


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

export default {
    HOUSE_LENGTH,

    WALL_HEIGHT,
    WALL_THICKNESS,
    WALLS,
    BACK_WALL,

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
    DOOR_SIZE,
    DOOR_POSITION,
    WINDOW_SIZE,
    WINDOW_AND_BLIND_POSITION,
}
