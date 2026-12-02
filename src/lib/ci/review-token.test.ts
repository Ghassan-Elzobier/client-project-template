import { test } from "node:test";
import assert from "node:assert/strict";
import { missingNote, NO_TOKEN } from "./review.ts";

// What a pull request is told when the repository can't sign Claude in to review it.

test("a review that can't sign in says which secret is missing and how to add it", () => {
  assert.match(NO_TOKEN, /CLAUDE_CODE_OAUTH_TOKEN/);
  assert.match(NO_TOKEN, /bash scripts\/github-setup\.sh secrets/);
  assert.match(NO_TOKEN, /claude setup-token/);
  assert.equal(missingNote(NO_TOKEN).endsWith(NO_TOKEN), true);
});
