---
title: Secure Password Manager
summary: A browser-only password manager with PBKDF2 key derivation, AES-256-GCM encryption, tamper detection and private breach checks, documented with a full threat model.
category: academic
year: 2026
role: Cryptography project, rebuilt as v2
stack: [JavaScript, Web Crypto API, AES-256-GCM, PBKDF2, HMAC, Node.js]
liveUrl: https://password-manager-three-xi.vercel.app/
repoUrl: https://github.com/Codex-r1/password-manager
cover: /images/password-manager.webp
coverAlt: The unlocked vault, with a sidebar, a list of saved sites and a password flagged as seen 2,266,677 times in breaches.
order: 2
---

A password manager is only as trustworthy as the way it stores secrets. Version 1 began
as cryptography coursework. For version 2 I rebuilt it so that the master password, the
stored passwords and even the encrypted vault never reach a server.

## How it protects your passwords

- **Key derivation**: PBKDF2-HMAC-SHA256 with 600,000 iterations (the current OWASP
  guidance) and a random salt, then HKDF to split the result into three separate keys
- **Encryption**: AES-256-GCM for every entry. Site names and usernames are encrypted too,
  and entries are padded so their size doesn't reveal password lengths
- **Tamper detection**: an HMAC over the whole vault, checked before anything is decrypted,
  with each ciphertext bound to its own entry
- **Auto-lock** after 1, 5 or 15 minutes, based on a deadline rather than a countdown, so
  a laptop left asleep overnight still locks
- **Clipboard clearing** 20 seconds after copying a password
- **Breach checks** against Have I Been Pwned using *k-anonymity*: only the first 5 of
  40 hash characters ever leave the device
- **Encrypted export and import**, with merging
- **Strict Content Security Policy** with Trusted Types, and no third-party libraries in the browser

![The unlock screen: "Unlock your vault. Your passwords are encrypted on this device."](/images/password-manager-unlock.webp)

## Two vulnerabilities I found in version 1

Reviewing my own first version turned up real attacks, which I fixed and kept as
regression tests:

1. **Swapping passwords between sites.** Someone who could edit the vault file could make
   `evil.com` return the password for `bank.com`. The checksum quietly covered almost
   nothing, and the swap check compared a value with itself. Now the checksum covers every
   field explicitly, and each entry's id is passed to AES-GCM as additional authenticated
   data, so a moved ciphertext no longer decrypts.
2. **Deleting the checksum.** If the checksum was missing, the check was skipped, which
   turned tamper detection off and even accepted a wrong master password. Now a missing
   checksum is an error: a security check the attacker can opt out of isn't a check.

Version 1 also had a hardcoded master password, an unauthenticated endpoint that returned
every password, and plain-text HTTP. Moving all encryption into the browser removed those
problems together: the server no longer has anything worth stealing.

## Threat model

I documented what it protects against, and just as importantly what it doesn't: weak
master passwords, malware or malicious extensions, a compromised host serving the code,
and rollback to an older vault. The most valuable next upgrade is Argon2id, a memory-hard
alternative to PBKDF2.

Read the full [threat model](https://github.com/Codex-r1/password-manager/blob/master/docs/THREAT-MODEL.md)
and [how it works](https://github.com/Codex-r1/password-manager/blob/master/docs/HOW-IT-WORKS.md).

*The `Keychain` interface and first 11 tests come from a Stanford CS255 course project.
This is a learning project and hasn't been independently audited.*
