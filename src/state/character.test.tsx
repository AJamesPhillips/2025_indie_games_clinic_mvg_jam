// #############################################################################
// Make sure not to add too many tests here, try to keep them as high level as
// possible so that we can more easily change the model logic, weights,
// parameters etc. without having to update a lot of tests.
// #############################################################################

import { expect } from "chai"
import { describe, it } from "mocha"

import { __testing_CharacterState as _CharacterState } from "./character"
import { factory_pub_sub } from "./pub_sub"


describe("Character State", () =>
{
    const base_character = new _CharacterState()

    const maturer_character = new _CharacterState({
        position: { x: 0 },
        energy_level: 0.5,
        habitual_maturity: 0.5,
    })

    it("should initialise", () =>
    {
        expect(base_character.position_x).equals(-7)
        expect(base_character.energy_level).equals(0.1)
    })

    it("habitual_maturity should effect the depresxiety values", () =>
    {
        expect(base_character.depresxiety).equals(0.95)
        expect(maturer_character.depresxiety).equals(0.5)
    })

    it("habitual_maturity should effect the character movement speed", () =>
    {
        expect(base_character.movement_speed).approximately(0.024, 0.0001)
        expect(maturer_character.movement_speed).approximately(0.06, 0.0001)
    })

    describe("effect energy_level", () =>
    {
        let custom_pub_sub = factory_pub_sub()
        beforeEach(() =>
        {
            custom_pub_sub = factory_pub_sub()
        })

        it("should have a base energy addition", () =>
        {
            const enlightened_character = new _CharacterState({
                position: { x: 0 },
                energy_level: 0.5,
                habitual_maturity: 1.0,
            }, custom_pub_sub)

            custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            expect(enlightened_character.energy_level).equals(0.506)

            // let i = 0
            // while(i < 20)
            // {
            //     custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            //     i++
            // }
            // expect(enlightened_character.energy_level).approximately(0.626, 0.0001)
        })


        it("should have a depresxiety reductions", () =>
        {
            const base_character = new _CharacterState({
                position: { x: 0 },
                energy_level: 0.5,
                habitual_maturity: 0.1,
            }, custom_pub_sub)

            custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            expect(base_character.energy_level).equals(0.49025)
        })


        it("movement should decrease energy_level", () =>
        {
            const enlightened_character = new _CharacterState({
                position: { x: 0 },
                energy_level: 1.0,
                habitual_maturity: 1.0,
            }, custom_pub_sub)

            custom_pub_sub.pub("key_down", "ArrowRight")
            custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            expect(enlightened_character.energy_level).equals(0.99955)
        })


        it("work should decrease energy_level", () =>
        {
            const enlightened_character = new _CharacterState({
                position: { x: 0 },
                energy_level: 1.0,
                habitual_maturity: 1.0,
            }, custom_pub_sub)

            custom_pub_sub.pub("character_work", { work_type: "laundry", success: 0 })
            custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            expect(enlightened_character.energy_level).equals(0.9955)

            // let i = 0
            // while(i < 1005)
            // {
            //     custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            //     i++
            // }
            // expect(enlightened_character.energy_level).approximately(0.937, 0.0001)
        })


        it("once can not move, must return to chair", () =>
        {
            const enlightened_character = new _CharacterState({
                position: { x: 0 },
                energy_level: 0.05,
                habitual_maturity: 0.05,
            }, custom_pub_sub)

            expect(enlightened_character.exhausted).equals(true)
            custom_pub_sub.pub("character_work", { work_type: "laundry", success: 0 })
            // Used a large step size to simulation a "lot" of work
            custom_pub_sub.pub("simulation_step", { step_size_seconds: 1 })
            expect(enlightened_character.energy_level).equals(0)
            expect(enlightened_character.exhausted).equals(false)
        })
    })


    describe("effect equanimity", () =>
    {
        it("doing work should slowly increase equanimity permanently", () =>
        {
            // const enlightened_character = new _CharacterState({
            //     position: { x: 0 },
            //     energy_level: 1.0,
            //     habitual_maturity: 1.0,
            // }, custom_pub_sub)

            // custom_pub_sub.pub("character_work", { work_type: "laundry", success: 0 })
            // custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            // expect(enlightened_character.energy_level).equals(0.9955)

            // // let i = 0
            // // while(i < 1005)
            // // {
            // //     custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            // //     i++
            // // }
            // // expect(enlightened_character.energy_level).approximately(0.937, 0.0001)
        })


        it("success at work should increase tolerance a.k.a. equanimity (temporarily) and (if not careful) slightly decrease equanimity long term", () =>
        {
            // const enlightened_character = new _CharacterState({
            //     position: { x: 0 },
            //     energy_level: 1.0,
            //     habitual_maturity: 1.0,
            // }, custom_pub_sub)

            // custom_pub_sub.pub("character_work", { work_type: "laundry", success: 0 })
            // custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            // expect(enlightened_character.energy_level).equals(0.9955)

            // // let i = 0
            // // while(i < 1005)
            // // {
            // //     custom_pub_sub.pub("simulation_step", { step_size_seconds: 0.05 })
            // //     i++
            // // }
            // // expect(enlightened_character.energy_level).approximately(0.937, 0.0001)
        })
    })
})
