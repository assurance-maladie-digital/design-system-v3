---
name: review
description: "Use when reviewing code, pull requests, diffs, or changes in this repository. Provides Synapse review criteria for correctness, scope, Vue patterns, tests, accessibility, and public library compatibility."
---

# Synapse Code Review

Review changes from a factual, user-impact perspective. Report findings first, ordered by severity, and ground every finding in the changed code or a verified behavior. Do not present assumptions as facts.

## Review Workflow

### 0. Lock the review target before reviewing code

Do not start from `HEAD` and assume it is the pull request under review. Establish and record:

- the source ref and exact source commit;
- the base ref and exact merge-base;
- whether the source is ahead/behind the base and whether it contains the base tip (i.e. is up to date with it);
- the working-tree status, including staged and untracked files.

When a pull-request URL or number is available, use the `gh` CLI or a GitHub MCP server — whichever is available — to read the PR metadata, description, review comments, requested changes, commits, and CI status. The local checkout does not contain the PR description or review comments. If GitHub metadata cannot be accessed, say so explicitly and do not claim to have verified PR-description fixes.

Prefer the PR's exact head SHA and base SHA over a local branch name. If the local checkout does not match the identified head SHA, stop the review conclusion, report the mismatch, and either inspect the correct ref or clearly scope the result to the local checkout.

For a local-only review, state that the result covers the local source ref and compare it against the requested base. Never silently substitute `origin/dev`, the tracking branch, or another nearby branch.

### 1. Inspect and verify

1. Understand the intended change and inspect the relevant diff, implementation, and focused tests.
2. Turn every claim from the author, checker, or previous review into a concrete verification command or test. Verify generated artifacts from the exact reviewed commit, not from an unrelated or stale build directory.
3. Check existing components, composables, directives, and utilities before recommending new duplicated logic.
4. Check contract/documentation obligations, including release notes, package exports, generated DTS files, and published package contents when applicable.
5. Distinguish clearly between:
   - verified fixed;
   - verified still broken;
   - not verifiable from the available checkout or tools;
   - blocked by the environment or an external service.
6. Report only actionable regressions, risks, or missing coverage. Do not request unrelated refactors.

### 2. Final consistency gate

Before concluding that all review remarks are fixed, re-check the exact source SHA, the base relationship, every requested file/line, and every claimed command result. A clean local build or generated `dist/` directory does not prove that the PR description, review comments, or CI state are up to date.

## Review Criteria

### Scope and maintainability

- The change is minimal and addresses the root cause rather than a downstream symptom.
- The implementation follows existing project naming, structure, and patterns.
- New files are integrated through the required exports, build entry points, or documentation; no orphaned files remain.
- No dead code, `console.log`, `debugger`, temporary comments, or unreachable branches are introduced.
- New dependencies have a clear justification and do not duplicate a local utility or composable.

### Vue state and reactivity

- State stays as close as possible to the component that uses it.
- Each state value has a single source of truth and a single mutation owner; it is lifted or shared only when several consumers genuinely need it.
- Derived values use `computed`; watchers are reserved for side effects.
- The change does not introduce cascading watchers, synchronization flags, arbitrary timers, or direct DOM access where Vue props, emits, models, refs, or directives provide the appropriate mechanism.
- Reusable, stateful, or side-effect-heavy logic belongs in a focused, typed composable.

### API and security

- Public props, emits, slots, exports, and types remain backward-compatible, or the breaking change is explicit and documented.
- A contract change that is breaking for the consumer (props, emits, slots, exports, or observable behavior that forces the consumer to modify its code or usage) is documented in its own file under `dev/ReleasesAlerts/vX.X.X/<Component>/` before the PR is completed (see `dev/ReleasesAlerts/README.md`). Flag a missing release alert only when the change is breaking; do not report one for non-breaking adjustments, even when they are consumer-visible.
- New public props are typed, documented, and represented in stories.
- New code does not introduce `any`; type assertions are limited to justified interoperability cases.
- User-controlled content is not rendered with `v-html` unless it is static or demonstrably sanitized, and inputs are validated before entering component state.

### Testing

- Each bug fix has a regression test that reproduces the failure through public behavior.
- Tests exercise props, slots, user interactions, rendered DOM, and emitted events rather than internal component state.
- Visual changes are manually checked before baseline updates. Visual baselines are produced only by the Linux CI workflow `update-visual-snapshots.yml`; any `*.snap.png` generated locally (macOS, WSL) and committed is a finding.

### Accessibility

The review checks **the same checklists** the author had to satisfy. For any diff touching markup, styles, interactions or a11y tests, load the matching skills and verify each item of their « Critères vérifiables » section:

| Diff touches | Skill |
|---|---|
| Interactive markup, ARIA, keyboard, focus, overlays | `a11y-aria-patterns` |
| Icons, buttons, labels, error messages, `locales`, `ignoreRules` | `a11y-fixes` |
| `*.a11y.spec.ts`, keyboard/focus tests, new or changed component | `a11y-testing` |
| Colours, opacity, outlines, SCSS, theme tokens | `a11y-contrast` |

- Each unmet criterion is a finding; tie it to its RGAA 4.1.2 criterion using the `rgaa` skill (e.g. `RGAA 11.10`).
- A rule added to `ignoreRules` without a justifying comment, or a wait added before `axe` only to make it pass, is at least `high`.
- Known Tanaguru false positives (`doc/Accessibilite/README.md` §5) are not findings.

## Findings Format

For every finding, state:

- Severity: `critical`, `high`, `medium`, or `low`.
- Exact file and line.
- The observable consequence.
- The smallest practical correction.
- Verification status: `verified` from the reviewed commit, `not verifiable` from the available checkout or tools, or `blocked` by the environment or an external service.

When invoking framework, Vuetify, RGAA, or Vue guidance, cite the relevant official documentation, issue, or project documentation. If no issues are found, say so and mention any remaining test gaps or residual risk.
