# Flaky Browser Test Cleanup Bounty Brief

## Goal

Isolate and fix flaky browser tests without changing product behavior. This bounty is limited to test reliability work: identifying unstable browser tests, explaining why they are flaky, and landing the smallest safe fixes that make the suite deterministic.

## In Scope

- Browser-facing tests that fail intermittently in CI or local repeat runs.
- Timing, ordering, fixture isolation, shared state, retry, network mock, and async-wait issues in tests.
- Test harness changes that make browser tests deterministic.
- Documentation of each flaky test, its failure signature, and the fix applied.

## Out of Scope

- Product behavior changes that are not required to stabilize tests.
- UI redesigns, routing changes, or feature work.
- Broad refactors unrelated to the identified flaky tests.
- Hiding failures by deleting tests, weakening assertions without justification, or adding unbounded retries.

## Required Investigation

The contributor must provide a short before/after report with:

1. The exact affected test file and test name.
2. The command used to reproduce or stress the failure.
3. The observed failure message, screenshot, trace, or log excerpt.
4. The suspected root cause.
5. The minimal fix applied.
6. Before and after pass/fail counts.

## Reproduction Guidance

Use bounded repeat runs instead of relying on a single pass:

```bash
npm test
npm run lint
```

If browser tests are added later, prefer a deterministic stress command such as:

```bash
for i in $(seq 1 20); do npm test || exit 1; done
```

For suites with screenshots or browser traces, store only the relevant failing artifact links in the PR description. Do not commit generated screenshots, videos, or trace archives unless the repository explicitly expects them.

## Acceptance Criteria

A PR is eligible for bounty review only if all of the following are true:

- Lists every affected flaky test by file and test name.
- Shows a bounded before/after verification result.
- Keeps unrelated UI and product behavior untouched.
- Fixes the root cause of the flake rather than masking it with arbitrary sleeps.
- Uses deterministic waits, isolated fixtures, stable selectors, or controlled mocks where appropriate.
- Keeps retries, if any, limited and justified in the PR description.
- Passes the repository's standard checks:

```bash
npm test
npm run lint
```

## Review Checklist

Maintainers can use this checklist before releasing payout:

- [ ] The PR explains the flake and the fix clearly.
- [ ] The changed files are limited to tests, fixtures, harness code, or directly related documentation.
- [ ] Product behavior is unchanged.
- [ ] Standard checks pass.
- [ ] The contributor provides before/after evidence.
- [ ] No generated artifacts or noisy unrelated changes are included.

## Payout Gate

Payout should be released only after maintainer verification confirms that the affected tests are stable under the documented repeat command and that unrelated behavior remains unchanged.
