# Diagnostics

Helps a person report a problem with Code AIO without digging for files.

- **On a failed chat:** the failure card gets **Copy details** and **Open logs**, through the `conversation.chat.turn-error-actions` slot of `ui-chat`. A sign-out the person chose shows neither.
- **Settings > About:** the Code AIO version, the system, the log folder, and **Copy details**, **Open logs**, **Save report** and **Send diagnostics**. Send diagnostics is a disabled placeholder: nothing is ever sent.

## The report

Plain text with the Code AIO version, system and memory, plugins that failed to start, the failure the person reported from, the last 20 failed turns since Code AIO started, and the end of `<CODE_AIO_HOME>/logs/code-aio.log` (up to 200 lines, 64 KiB). Before it leaves the Host, every line is redacted:

- the Code AIO folder is written `<CODE_AIO_HOME>` and the home folder `~`;
- Provider keys (`sk-`, `ghp_`, `github_pat_`, `xoxb-`, `AKIA`, `AIza`), JWTs, `Bearer` tokens, credentials in URLs, secret query parameters and `key=value` / `"key": "value"` pairs named like a password, token, key or session id are replaced with `<redacted>`. `Authorization`, `Proxy-Authorization`, `Cookie` and `Set-Cookie` lose their whole value. A plain header ends at the line break; a quoted field ends at its closing unescaped quote.
- email addresses become `<email>`.

**Save report** writes `diagnostics-<UTC time>.txt` to `<CODE_AIO_HOME>/logs` and shows it in the file manager.

## Logs

Each failed turn is logged once as a warning (`turn <n> failed in chat <id>: <code> <message>`). Code AIO Theme's startup health writes warnings and errors to `<CODE_AIO_HOME>/logs/code-aio.log`, so the failure sits beside its context. The desktop app's crash reports live in the system logs folder (on macOS `~/Library/Logs/Code AIO`), not here.

**Open logs** and **Save report** open the folder through `@code-aio/code-aio-native-command`: Finder on macOS, Explorer on Windows, the default file manager on Linux. On a Linux Host with no display, Open logs is disabled and the path is shown instead.

## Mounting

A row in `plugins/desktop-app/cordis.patch.yml`; the installer packs `plugins/diagnostics`. Removing the row removes the buttons and the About section; the failure card returns to its stock look. Host work at start: one event listener and one route.
