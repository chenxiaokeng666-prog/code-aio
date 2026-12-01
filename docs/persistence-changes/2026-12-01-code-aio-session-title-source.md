---
description: "Records a persistence type transition and its compatibility acknowledgement."
kind: persistence-change
---

# 2026-12-01-code-aio-session-title-source

## Summary

Renames the session-title source discriminator from jan-session-title-llm to code-aio-session-title-llm as part of the Code AIO rename.

## Table of Contents

- [Declaration](#declaration)
- [Compatibility](#compatibility)
- [Verification](#verification)
- [Dev Note](#dev-note)

<a id="declaration"></a>
## Declaration

```yaml persistence-change
schemaVersion: 1
id: 2026-12-01-code-aio-session-title-source
baseline: false
changes:
  - root: "event:agent/inbox/spliced"
    previous: "2026-11-22-session-reference-pointer"
    after: "1808874e393d860c79f31ee9ae38da498aef98b395b5f693015272f23246e0ac"
    decision: same-version
  - root: "event:developer/message"
    previous: "2026-11-22-session-reference-pointer"
    after: "3bbb2826f29d69a507dd27e41bb15b1020d2916e14efe14e151b9736c3bc5825"
    decision: same-version
  - root: "event:session/title-llm-request"
    previous: "2026-11-22-session-reference-pointer"
    after: "9dd569548671b821dcfdc2512e2a3b03f73b5f091dd1c4a70592df74b4dfc5f7"
    decision: same-version
  - root: "event:user/message"
    previous: "2026-11-22-session-reference-pointer"
    after: "9b600383983d281b2a2a9cc055ed42cfc8d6f2f1f68aaf5afea85af9d1231cc4"
    decision: same-version
```

<a id="compatibility"></a>
## Compatibility

Code AIO is a private fork with no deployed Session logs, so no persisted record carries the former discriminator. A current reader rejects a log written with jan-session-title-llm, and an older reader rejects code-aio-session-title-llm; neither direction occurs because both writer and readers ship together from this repository and no earlier log exists.

<a id="verification"></a>
## Verification

pnpm exec vitest run packages/session/session-title: 90 tests passed. pnpm exec vitest run packages/session/session-format-v0-to-v1 packages/session/session-format-v3-to-v4 packages/experimental/session-title-all-prompts-llm: 532 tests passed.

<a id="dev-note"></a>
## Dev Note

None.
