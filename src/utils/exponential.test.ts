import { expect } from "chai"

import { exponential } from "./exponential"


describe("exponential", () =>
{
    it("should return correct values for depresxiety effect on energy_level", () =>
    {
        const test_cases = [
            { x: 0, depresxiety: 0.97, expected: 0.097 },
            { x: 0.1, depresxiety: 0.97, expected: 0.1067 },
            { x: 0.2, depresxiety: 0.97, expected: 0.1358 },
            { x: 0.3, depresxiety: 0.97, expected: 0.1843 },
            { x: 0.4, depresxiety: 0.97, expected: 0.2522 },
            { x: 0.5, depresxiety: 0.97, expected: 0.3395 },
            { x: 0.6, depresxiety: 0.97, expected: 0.4462 },
            { x: 0.7, depresxiety: 0.97, expected: 0.5723 },
            { x: 0.8, depresxiety: 0.97, expected: 0.7178 },
            { x: 0.9, depresxiety: 0.97, expected: 0.8827 },
            { x: 0.97, depresxiety: 0.97, expected: 1 },
            { x: 1, depresxiety: 0.97, expected: 1 },

            { x: 0.0, depresxiety: 0.1, expected: 0.01 },
            { x: 0.5, depresxiety: 0.1, expected: 0.035 },
            { x: 1.0, depresxiety: 0.1, expected: 0.11 },
        ]

        test_cases.forEach(test_case =>
        {
            const result = exponential(test_case.x, test_case.depresxiety)
            expect(result).to.be.approximately(test_case.expected, 0.0001)
        })
    })

    it("should clamp x to 0-1", () =>
    {
        expect(exponential(-0.5, 0.5)).equals(0.05)
        expect(exponential(1.5, 0.5)).equals(0.55)
    })
})
