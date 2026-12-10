---
name: review
description: "Use when reviewing code, pull requests, diffs, or changes in this repository. Provides Synapse review criteria for correctness, scope, Vue patterns, tests, accessibility, and public library compatibility."
---

# Synapse Code Review

Review changes from a factual, user-impact perspective. Report findings first, ordered by severity, and ground every finding in the changed code or a verified behavior. Do not present assumptions as facts.

## Companion Skills

This review does not stand alone: it builds on other repository skills. Load them via the skill-invocation mechanism of your tool (Skill tool for Claude, equivalent for other agents) **before** applying the corresponding criteria. Do not restate or paraphrase their content in the review — apply it.

- `vue-best-practices` — load as soon as the diff touches `.vue` files, composables, Vue Router, or Pinia code. Its reactivity, props/emits, and SSR rules are the reference for the "Vue state and reactivity" criteria below.
- `rgaa` — load when the diff touches markup, templates, or accessibility-relevant attributes (ARIA, labels, focus, contrast, keyboard). Use its 13 thematic criteria to assess the changed code, with these adjustments:
  - Do **not** run its full audit workflow: no C/NC/NA compliance report, no exported report file. Report only the violations that apply to the changed code, each as a review finding citing the RGAA criterion number.
  - Do not flag criteria that are out of scope for the diff; the review covers the change, not the whole component history.
- `antfu` — load for TypeScript/JavaScript convention checks on changed `.ts` files (code organization, type separation, explicit return types, runtime-environment indicators). Repository conventions (`AGENTS.md` §7 and §11, test and Git hook rules) take precedence over antfu preferences where they conflict.

If a companion skill is unavailable in the current tool, fall back to the criteria in this file plus the project's `AGENTS.md` (`CLAUDE.md` is a symlink to it), and state so explicitly in the review output.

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

1. Identify which companion skills the diff requires (see "Companion Skills") and load them before judging the code.
2. Understand the intended change and inspect the relevant diff, implementation, and focused tests.
3. Turn every claim from the author, checker, or previous review into a concrete verification command or test. Verify generated artifacts from the exact reviewed commit, not from an unrelated or stale build directory.
4. Check existing components, composables, directives, and utilities before recommending new duplicated logic.
5. Check contract/documentation obligations, including release notes, package exports, generated DTS files, and published package contents when applicable.
6. Cross-check the documented API against the actual contract of every public component in the diff (see "Documentation contract" below): read the component's `*.mdx` side by side with its `defineSlots`/`defineProps`/`defineEmits` and the stories it references — do not review the implementation and the stories without reading the doc, and vice versa.
7. Distinguish clearly between:
   - verified fixed;
   - verified still broken;
   - not verifiable from the available checkout or tools;
   - blocked by the environment or an external service.
8. Report only actionable regressions, risks, or missing coverage. Do not request unrelated refactors.

### 2. Final consistency gate

Before concluding that all review remarks are fixed, re-check the exact source SHA, the base relationship, every requested file/line, and every claimed command result. A clean local build or generated `dist/` directory does not prove that the PR description, review comments, or CI state are up to date.

### 3. Verify behavioral findings by execution, not by reading

Findings come in two kinds, with different verification bars:

- **Structural findings** — dead code, missing export, ghost slot documented but undeclared, hardcoded string, missing release alert file — can be `verified` by reading the code, greps, and type/build checks: the claim is about the static state of the code.
- **Behavioral findings** — a wrong state transition, a broken reactivity chain, a double event emission, a race condition, a visible jump — claim a **runtime consequence**. Reading the call chain is **not** verification: Vue reactivity routinely defeats static chains. `watch` compares with `Object.is`, so a computed that re-evaluates but returns the same reference does **not** retrigger it; computed chains may preserve or clone references; watcher flush timing changes when a side effect lands. The single most common false positive in a static review of Vue code is exactly this: a chain that "would fire" but never does (or fires harmlessly).

For every behavioral finding, do one of:

1. **Reproduce it** with a minimal executable check — a temporary spec run with `pnpm vitest run <file>`, or a scripted Storybook scenario — then report `verified` and describe the reproduction in one line;
2. **Report it as `plausible`**, explicitly stating it was not reproduced, and give the exact reproduction steps so the author (or a follow-up pass) can run them.

Never label a behavioral finding `verified` on the basis of a static reading alone — a chain read labeled "verified" is a false positive waiting to happen. When several behavioral findings share a severity, spend the repro effort on the most severe first. A repro that **passes** is a result too: report that the suspected defect does not reproduce, and when the scenario is worth pinning, keep the test as a regression test of the correct behavior instead of deleting it.

## Review Criteria

### Scope and maintainability

- The change is minimal and addresses the root cause rather than a downstream symptom.
- The implementation follows existing project naming, structure, and patterns.
- New files are integrated through the required exports, build entry points, or documentation; no orphaned files remain.
- No dead code, `console.log`, `debugger`, temporary comments, or unreachable branches are introduced.
- New dependencies have a clear justification and do not duplicate a local utility or composable.

### Vue state and reactivity

Judged against the `vue-best-practices` skill once loaded; the bullets below add only Synapse-specific rules:

- State stays as close as possible to the component that uses it, with a single source of truth and a single mutation owner; it is lifted or shared only when several consumers genuinely need it.
- Reusable, stateful, or side-effect-heavy logic belongs in a focused, typed composable that preserves reactivity end to end (`MaybeRefOrGetter` inputs, `computed` outputs — see `AGENTS.md` §6).

### API and security

- Public props, emits, slots, exports, and types remain backward-compatible, or the breaking change is explicit and documented.
- A change that is breaking for the consumer is documented in its own file under `dev/ReleasesAlerts/vX.X.X/<Component>/` before the PR is completed (see `dev/ReleasesAlerts/README.md`). "Breaking" means a consumer who does nothing suffers a break: compile/type error, runtime error, failing test (DOM and visual snapshot diffs excluded, see below), or a documented usage that stops working — typically renamed/removed props, emits, slots, exports or types, and changed accessible names or roles. An HTML structure change (internal markup, classes, targetable selectors) is **not** breaking on its own, even when it diffs the consumer's DOM snapshots: never flag it. Likewise, a rendering change (colour, spacing, alignment, contrast) is **not** breaking, even when it diffs the consumer's visual baselines: never flag a missing release alert for it. Flag a missing release alert only for such changes; do not report one for bug fixes, accessibility fixes, or visual changes that do not break any of the above, even when they are consumer-visible — those are communicated through the commit message and the generated `CHANGELOG.md`. Release alert files follow the README template: ~15 lines max, only what breaks and what to do — flag files that explain the rationale or history instead. **Exception — lab components**: components exported from `@cnamts/synapse/lab` are experimental and not part of the stable public contract; breaking changes to them (renamed/removed props, locale keys, signatures, exports) do **not** require a release alert file — the commit message and `CHANGELOG.md` suffice. Never flag one for a lab component.
- New public props are typed, documented, and represented in stories.
- New code does not introduce `any`; type assertions are limited to justified interoperability cases.
- User-controlled content is not rendered with `v-html` unless it is static or demonstrably sanitized, and inputs are validated before entering component state.

### Documentation contract

The component's `*.mdx` is part of its public API: a divergence between the doc and the contract silently misleads consumers (a `<template #slot>` bound on a documented-but-nonexistent slot does nothing, with no error). For every public component touched by the diff:

- Anything documented in the stories' `argTypes` needs **no additional documentation in the `*.mdx`**: an `argTypes` entry (with a `description`, `table`, or `control` entry) counts as full documentation on its own — for props (`AGENTS.md` §6: a new public prop is documented in the `*.mdx` **or** in the story's `argTypes`), slots, or emitted events. Do not flag a missing mdx section for what `argTypes` already covers. Still enforce: **no ghost slot or prop documented but not declared**, and **none missing** (documented in neither the mdx nor the argTypes).
- Documented slot props match what the component actually binds to the slot (`v-bind="..."` in the template), and documented types match the declared ones.
- Every story referenced by a `Canvas` in the `.mdx` exists in the imported stories file, and demonstrates what the surrounding section claims.
- Every documented prop is illustrated in stories, and each story file has at least the standard-usage and error/empty cases required by `AGENTS.md` §6.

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

## What Stays With the Reviewer

Automated checks and companion skills do not cover everything. The reviewer owns the three areas below and must report on each explicitly.

### Accessibility beyond static analysis

`vitest-axe` and the RGAA criteria assess the rendered markup, not its actual use. For every markup or interaction change, the reviewer verifies — or explicitly reports as unverified:

- keyboard navigation: tab order through the changed elements, arrow-key behavior in composite widgets (listbox, tabs, menus), `Escape` closing overlays, focus restoration on close;
- screen reader restitution: accessible names announced, state changes announced (`aria-expanded`, live regions), no duplicated or silent labels.

If no `*.a11y.spec.ts` nor manual check covered them, say so in the review output instead of implying compliance.

### Requested verifications

Every verification explicitly requested — checklist item in the PR description, review comment, previous finding, claimed fix — is tracked individually: re-check each one at the final consistency gate and report its status (fixed / still broken / not verifiable). A review that ends with requested items unaddressed is not complete.

### Filtering findings

Before reporting, filter the findings list; a review that nitpicks buries the real issues:

- drop style preferences already enforced by ESLint/Stylelint;
- drop hypothetical issues with no observable consequence in the changed code;
- merge duplicates or overlapping findings into one;
- keep only findings that meet the Findings Format bar: a consequence, a correction, a verification status.

## Findings Format

For every finding, state:

- Severity: `critical`, `high`, `medium`, or `low`.
- Exact file and line.
- The observable consequence.
- The smallest practical correction.
- Verification status: `verified` (observed from the reviewed commit — for a behavioral finding, this means executed and reproduced, with the reproduction described), `plausible` (static analysis only, not reproduced — reproduction steps included), `not verifiable` from the available checkout or tools, or `blocked` by the environment or an external service. A status of `verified` must always say **how** it was verified (test run, command, repro) — "the call chain was read" is never a sufficient how for a behavioral claim.

When invoking framework, Vuetify, RGAA, or Vue guidance, cite the relevant official documentation, issue, or project documentation — for accessibility findings, cite the RGAA criterion (e.g. "RGAA 7.1") and, when the companion skill was unavailable, say which criteria could not be applied. If no issues are found, say so and mention any remaining test gaps or residual risk.
