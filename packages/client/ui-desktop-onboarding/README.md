---
description: "Desktop first-run overlay: hosts the settings.onboarding.flow occupant, shares the work-detail selector, and stores device-local progress."
kind: "package-reference"
---

# @code-aio/code-aio-client-ui-desktop-onboarding

## Summary

In the Desktop client this package covers the workspace with a first-run overlay while the introduction is unfinished. The overlay renders the single `settings.onboarding.flow` occupant (the desktop bundle mounts `code-aio-onboarding` there) and stays hidden when no flow is registered. Plain Web clients mount nothing.

## Table of Contents

- [Use this package](#use-this-package)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)

<a id="use-this-package"></a>
## Use this package

The `web-app` bundle mounts the `ui-desktop-onboarding` row. The row's config holds the progress (`version`, `step`, `process`, `completion`); the overlay is its only editor, so the row stays out of the automatic settings pages.

The flow occupant receives `busy`, `settingsError`, `finish(detail)` and `retry()`. `finish` writes the selected transcript detail to `ui-chat` (`transcriptView`) and then marks the step `done`; `finish(null)` skips without changing preferences. A failed write keeps the overlay and can be retried.

The `settings.onboarding.detail` Factory renders the shared work-detail selector with its live preview, so a flow can offer the same choice the overlay applies.

<a id="model-experience"></a>
## Model Experience

None, as onboarding progress and the transcript detail preference never enter model prompts, Session logs, or tool results.

#### KV Cache effect

No model request prefix changes.

<a id="known-limitations-and-deferred-work"></a>
## Known Limitations and Deferred Work

- **One flow at a time** — the slot is `single`; a second occupant replaces the first.
