import { expect } from "chai"

import { piece_wise_decay } from "./piece_wise_decay"


describe("piece_wise_decay", () =>
{
    it("should return correct values", () =>
    {
        const test_cases = [
            { energy_level: 0.0, expected: 1 },
            { energy_level: 0.1, expected: 1 },
            { energy_level: 0.2, expected: 1 },
            { energy_level: 0.3, expected: 1 },
            { energy_level: 0.4, expected: 1 },
            { energy_level: 0.5, expected: 1 },
            { energy_level: 0.6, expected: 1 },
            { energy_level: 0.7, expected: 1 },
            { energy_level: 0.8, expected: 0.96 },
            { energy_level: 0.9, expected: 0.64 },
            { energy_level: 1.0, expected: 0 },
        ]

        test_cases.forEach(test_case =>
        {
            const result = piece_wise_decay(test_case.energy_level, 2, 4, 1)
            expect(result).to.be.approximately(test_case.expected, 0.0001)
        })
    })

    it("should return correct values scaled for base energy_level addition", () =>
    {
        const result = piece_wise_decay(0)
        expect(result).to.be.approximately(0.12, 0.01)
    })
})
