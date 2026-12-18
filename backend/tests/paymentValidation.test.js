import test from "node:test";
import assert from "node:assert/strict";

import {
    isOrderOwnedByUser
} from "../utils/paymentValidation.js";

test("accepts an order belonging to authenticated user", () => {
    assert.equal(
        isOrderOwnedByUser(
            { userId: "user123" },
            "user123"
        ),
        true
    );
});

test("rejects an order belonging to another user", () => {
    assert.equal(
        isOrderOwnedByUser(
            { userId: "user456" },
            "user123"
        ),
        false
    );
});

test("rejects a missing order", () => {
    assert.equal(
        isOrderOwnedByUser(null, "user123"),
        false
    );
});

test("rejects a missing user ID", () => {
    assert.equal(
        isOrderOwnedByUser(
            { userId: "user123" },
            null
        ),
        false
    );
});

test("supports MongoDB ObjectId-like user IDs", () => {
    const id = {
        toString: () => "user123"
    };

    assert.equal(
        isOrderOwnedByUser(
            { userId: id },
            "user123"
        ),
        true
    );
});
