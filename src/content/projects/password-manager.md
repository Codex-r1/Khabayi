---
title: Secure Password Manager
summary: A browser-based password manager with client-side AES-GCM encryption, so that passwords never touch a server.
category: academic
year: 2024
role: Cryptography project
stack: [JavaScript, Web Crypto API, AES-GCM, SHA-256]
draft: true # hidden until the project and its link are ready
order: 2
---

A password manager is only as trustworthy as the way it stores secrets. For my
cryptography coursework I built one where the safest server is no server at all.

## What I built

A password manager that runs entirely in the browser, written in JavaScript on top of
the **Web Crypto API**:

- **AES-GCM** client-side encryption of every stored credential
- **SHA-256** hashing as part of the security design
- **No server-side password storage**: data is encrypted on the device and never sent anywhere

## What I learned

How to use authenticated encryption correctly in practice, and how much of security
comes down to design decisions, such as what you choose *not* to store.
