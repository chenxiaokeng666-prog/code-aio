# Security Policy

## Project status

Code AIO is experimental developer-preview software and has not had a security audit. It can run model-generated code and commands, load third-party plugins, and access files, the network, and credentials. See [SAFETY.md](SAFETY.md) for the risks and how to use Code AIO responsibly.

## Supported versions

We release security fixes only for the latest code on the `main` branch and for the most recent release.

## Reporting a vulnerability

**Do not open a public issue for security vulnerabilities.**

Report them privately through GitHub's private vulnerability reporting:

1. Go to the [Security tab](https://github.com/solana221325/code-aio/security) of the repository.
2. Click **Report a vulnerability**.
3. Include:
   - A description of the vulnerability and what an attacker could do with it
   - Steps to reproduce it, or a proof of concept
   - The affected versions, platforms, or configuration
   - A suggested fix, if you have one

## What to expect

- We aim to acknowledge reports within **3 business days**.
- We'll keep you updated while we investigate and fix the issue.
- We'll agree on a disclosure date with you, and we'll credit you in the advisory unless you ask us not to.

## In scope

- Escaping the sandbox or bypassing the permission and approval system
- Leaking credentials or session data from the Code AIO home directory
- Remote code execution through the Web UI, API gateway, or ACP surface
- Plugin loading problems that run code the user didn't approve

## Out of scope

- Damage caused by commands or plugins that the user explicitly approved
- Problems in third-party model providers or plugins that this repository doesn't include
- Risks already documented in [SAFETY.md](SAFETY.md)
