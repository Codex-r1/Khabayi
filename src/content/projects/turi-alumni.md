---
title: Old Turians Alumni Society
summary: A membership, events and payments platform for St Andrew's Turi's alumni society, with M-Pesa, Stripe and PayPal, role-based access and an admin back office.
label: Full-stack · Client project
category: professional
year: 2025
client: St Andrew's School, Turi — Old Turians
role: Freelance full-stack developer (solo)
status: Live on Vercel; built for the society's institutional deployment
stack: [Next.js, TypeScript, Supabase, PostgreSQL, M-Pesa, Stripe, PayPal]
liveUrl: https://turi-ashen.vercel.app/
cover: /images/turi.webp
coverAlt: Old Turians home page, with the headline "Welcome home, Old Turian" above an aerial photograph of the St Andrew's Turi campus.
architecture:
  - - name: Frontend
      tech: Next.js + TypeScript
      note: Public site, member area and admin screens
  - - name: Application server
      tech: Next.js server
      note: Business logic, sessions, role checks, payment orchestration
  - - name: Database
      tech: Supabase · PostgreSQL
      note: Members, events, orders, payments
    - name: Payments
      tech: M-Pesa (Daraja) · Stripe · PayPal
    - name: Email
      tech: Resend
      note: Transactional email
order: 1
---

St Andrew's School, Turi has a community of former pupils going back to 1931, spread across
East Africa and the rest of the world. The society needed one place to sign up and manage
members, take payments, run events and sell merchandise, and to keep everyone connected to
the school.

## My contribution

I built the platform alone, end to end:

- **Requirements**: translated the society's needs (membership, events, a shop, stories and a
  directory) into features and screens
- **Database architecture** in Supabase PostgreSQL for members, events, orders and payments
- **Membership** sign-up and management, with member log in
- **Payments** through Safaricom Daraja (M-Pesa), Stripe and PayPal
- **Events and ticketing**, plus a **shop** with merchandise and shipping workflows
- **Alumni stories** and an **alumni directory**
- **Transactional email** with Resend
- An **admin back office** for members, payments and content
- **Deployment** on Vercel, including domain configuration

## Key decisions

- **Three payment providers, not one.** Members in Kenya expect to pay with M-Pesa, while
  alumni abroad need card and PayPal options. Supporting all three meant designing one
  order and payment flow that each provider plugs into.
- **Supabase and PostgreSQL.** Membership, tickets, orders and payments are relational data
  that has to stay consistent, which suits a relational database.
- **Next.js with TypeScript** keeps the public pages, the member area and the admin tools in
  one typed codebase.

## Security

The platform holds member information and handles payments, so I designed access in from the
start:

- **Role-based access control**, so members and administrators each see and do only what
  their role allows
- **Session management** for signed-in members
- Permissions built on **least privilege** and **fail-safe defaults**: access is denied unless
  a role explicitly grants it
