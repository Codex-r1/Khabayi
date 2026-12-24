---
title: Secure Password Manager
summary: A password manager that encrypts everything in the browser, with breach checks and a documented threat model.
label: Cryptography · Application security
category: academic
year: 2026
role: Cryptography project, rebuilt as v2
status: Live; source and threat model on GitHub
stack: [JavaScript, Web Crypto API, Node.js, Mocha]
liveUrl: https://password-manager-three-xi.vercel.app/
repoUrl: https://github.com/Codex-r1/password-manager
cover: /images/password-manager.webp
coverAlt: The unlocked vault, with a sidebar, a list of saved sites and a password flagged as seen 2,266,677 times in breaches.
architecture:
  - - name: Interface
      tech: Browser UI
  - - name: Crypto
      tech: Web Crypto API
      note: PBKDF2, AES-256-GCM, HMAC
  - - name: Storage
      tech: Browser storage
      note: Encrypted vault only
    - name: Breach check
      tech: Have I Been Pwned
      note: Receives 5 of 40 hash characters
order: 2
---

Version 1 began as cryptography coursework. In version 2, all encryption happens in the
browser, so the server never sees a password.

## Security

- PBKDF2 (600,000 iterations) for key derivation, AES-256-GCM encryption
- An HMAC over the vault to detect tampering
- Auto-lock, and clipboard clearing after 20 seconds
- Breach checks that send only part of a password's hash

## What I fixed from version 1

- An attacker who could edit the vault could swap passwords between sites
- Deleting the checksum turned off tamper detection

Both attacks are now covered by regression tests (44 tests in total).

The [threat model](https://github.com/Codex-r1/password-manager/blob/master/docs/THREAT-MODEL.md)
lists what it does and doesn't protect against.

*Starts from a Stanford CS255 project interface. A learning project, not independently audited.*
