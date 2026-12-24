---
title: Jijenge
summary: A job marketplace for informal workers in Nairobi, where every finished job adds a stamp to a worker's card, building a reputation the next employer can trust.
label: Full-stack · Marketplace
category: academic
status: Live; reworked and redesigned in 2026
year: 2024
stack: [MongoDB, Express, React, Node.js]
liveUrl: https://jijenge.vercel.app/
cover: /images/jijenge.webp
coverAlt: Jijenge home page, with the headline "Find work nearby. Get known for doing it well." beside illustrated work cards for a cleaner and a mason in Nairobi.
architecture:
  - - name: Frontend
      tech: React
      note: Worker and employer views, work cards
  - - name: API
      tech: Node.js + Express
      note: Accounts, jobs, applications, reviews
  - - name: Database
      tech: MongoDB
      note: Workers, employers, jobs, ratings
order: 3
---

Much of the work in Kenya's informal sector, such as cleaning, masonry and site work, is
found by word of mouth. A worker who does great jobs has no way to prove it to the next
employer, and employers have no easy way to find someone reliable nearby.

## What I built

Jijenge, meaning *build yourself up* in Swahili, connects the two sides:

- **Find work**: job seekers discover jobs close to where they live
- **Find workers**: employers browse workers by trade and location
- **Work cards**: every finished job adds a stamp to a worker's card, along with a rating
  and whether the employer would hire them again
- Accounts for workers and employers, so each side can post, apply and review

## Approach

The design is bold and friendly on purpose: big, clear type, illustrated work cards in
place of CVs, and plain language, so the app feels welcoming to people who may not have
a formal work history.
