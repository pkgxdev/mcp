import { strict as assert } from "node:assert";
import test from "node:test";
import { normaliseContext7LibraryId } from "./context7";

test("normaliseContext7LibraryId keeps leading slash", () => {
  assert.equal(normaliseContext7LibraryId("/reactjs/react.dev"), "/reactjs/react.dev");
});

test("normaliseContext7LibraryId adds leading slash", () => {
  assert.equal(normaliseContext7LibraryId("reactjs/react.dev"), "/reactjs/react.dev");
});
