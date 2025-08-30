// #############################################################################
// Make sure not to add too many tests here, try to keep them as high level as
// possible so that we can more easily change the model logic, weights,
// parameters etc. without having to update a lot of tests.
// #############################################################################

import { expect } from "chai"
import { describe, it } from "mocha"

import { __testing_CharacterState as _CharacterState } from "./character"


describe("Character State", () =>
{
    it("should initialise", () =>
    {
        const character_state = new _CharacterState()

        expect(character_state.position_x).equals(0)
        expect(character_state.current_emotional_state).equals(0.1)
    })

    // it("should be able to simulate a step", () =>
    // {
    //     const character_state = new _CharacterState()

    //     expect(character_state.energy_level).equals(CONSTANTS.CHARACTER_INITIAL_STATE.energy_level)
    //     character_state.step()
    //     expect(character_state.energy_level).equals(0.103)
    // })

    // it("should be able to simulate a step with work", () =>
    // {
    //     const character_state = new _CharacterState()

    //     expect(character_state.energy_level).equals(CONSTANTS.CHARACTER_INITIAL_STATE.energy_level)
    //     expect(character_state.active_working).equals(false)
    //     character_state.start_working("laundry")
    //     expect(character_state.active_working).equals("laundry")
    //     expect(character_state.energy_level).equals(CONSTANTS.CHARACTER_INITIAL_STATE.energy_level, "energy level should not change on starting work")
    //     character_state.step()
    //     expect(character_state.energy_level).approximately(0.0379, 0.0001)
    // })
})
