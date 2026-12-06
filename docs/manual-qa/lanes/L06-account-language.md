# L06: Footer menu, language

## Summary

The footer menu: Language, Inference configuration, changelog and docs links.

Needs: the seed and the network for the changelog and docs links. Port block 9460.

| ID | Via | Steps | Expect | Sev |
|---|---|---|---|---|
| L06-01 | any | Click the footer. | Menu rows: Settings, Language, Inference configuration, View changelog, Learn more. Each has an icon | P2 |
| L06-08 | any | Click Language. | A list of the supported languages with their own names. The current one is marked | P1 |
| L06-09 | any | Switch to Chinese, then Japanese, then back to English. | The whole window changes language at once with no restart. No English key leaks into the sidebar, menus, Settings or chat chrome | P1 |
| L06-10 | any | Switch language with a chat streaming. | The stream keeps running; only the chrome changes | P2 |
| L06-11 | any | Relaunch after changing language. | Language is kept | P1 |
| L06-12 | any | Click "Inference configuration". | It opens the model and inference settings page | P2 |
| L06-13 | any | Click "View changelog" and "Learn more". | Each opens the right page in the browser. No dead link | P2 |
| L06-14 | any | Use the footer menu with the keyboard only (Tab to the footer, Enter, arrows, Escape). | Fully usable; focus returns to the footer on close | P2 |
