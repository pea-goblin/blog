const assert = require("node:assert");
const { test, describe } = require("node:test");
const average = require('../utils/for_testing').average;

describe('average', () => {

    test("of many is calculate right", () => {
        const arr = [1, 2, 3, 4, 5, 6];
        assert.strictEqual(average(arr), 3.5);
    })

    test("of one value is ther value itself", () => {
        const arr = [1];
        assert.strictEqual(average(arr), 1);
    })


    test("of array is zero", () => {
        const arr = [];
        assert.strictEqual(average(arr), 0);
    })

});
