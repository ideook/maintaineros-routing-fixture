import assert from "node:assert/strict";
import test from "node:test";
import { routeIssue } from "./router.js";

test("routes bugs to agent-solvable", () => {
  assert.equal(routeIssue({ labels: ["bug"] }), "agent-solvable");
});

test("routes security issues to maintainer review", () => {
  assert.equal(routeIssue({ labels: ["security"] }), "maintainer-review");
});

