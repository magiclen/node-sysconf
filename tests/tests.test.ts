import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { _SC_NPROCESSORS_ONLN, _SC_PAGE_SIZE, _SC_PAGESIZE, sysconf } from "../src/index.ts";

describe("Page Size", () => {
    it("should get the page size", () => {
        const result = sysconf(_SC_PAGE_SIZE);

        assert.ok(result > 0);
        assert.equal(sysconf(_SC_PAGESIZE), result);
    });
});

describe("Processors", () => {
    it("should get the number of online processors", () => {
        assert.ok(sysconf(_SC_NPROCESSORS_ONLN) >= 1);
    });
});

describe("Invalid Name", () => {
    it("should return -1", () => {
        assert.equal(sysconf(-1), -1);
    });
});
