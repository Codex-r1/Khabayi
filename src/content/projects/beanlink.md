---
title: Bean Link
summary: A marketplace and decision-support platform for Kenyan bean farmers. A machine-learning service ranks fertilizer, lime and seed-treatment packages from real field-trial data, and explains why.
label: Machine learning · Agritech
category: academic
year: 2026
role: Final-year project
status: Live; source on GitHub
stack: [React, Node.js / Express, Flask · scikit-learn, PostgreSQL, M-Pesa]
liveUrl: https://beanlinkapp.site/
repoUrl: https://github.com/Codex-r1/beanlink
cover: /images/beanlink.webp
coverAlt: Bean Link home page, with the headline "Grow smarter. Sell with confidence." beside a photograph of farmers working in a field.
architecture:
  - - name: Frontend
      tech: React + Tailwind
      note: Farmer, buyer, supplier and admin views
  - - name: API gateway
      tech: Node.js + Express
      note: JWT auth, role checks, orders, payments, routing
  - - name: ML service
      tech: Python · Flask · scikit-learn · SHAP
      note: Random Forest recommendations with explanations
    - name: Database
      tech: Supabase · PostgreSQL
      note: Users, listings, orders, prices, recommendations
    - name: Payments
      tech: M-Pesa STK Push (Daraja)
order: 1
---

Smallholder bean farmers in Kenya often have to guess which inputs to buy, where to buy them
and what their harvest will fetch. Bean Link brings those decisions into one platform: a
marketplace for farm inputs and produce, a price dashboard, and recommendations backed by
real agricultural trial data.

## My contribution

My final-year project, built across all three tiers:

- A **farm input marketplace** for certified seed, fertilizer and other inputs from verified suppliers
- A **produce marketplace** where farmers list beans by variety, grade, quantity and price
- **Machine-learning recommendations**, from training to the deployed service
- A **market price dashboard** of recorded (not predicted) prices, entered and verified by admins
- **Orders and M-Pesa payments**, from checkout to confirmed delivery
- **Four roles** (farmer, buyer, supplier and admin), with moderation, ratings and seller verification

## The machine-learning work

**The data.** Bean input field trials run by KALRO with CIAT/PABRA between 2010 and 2012,
which record the yield gain (kg/ha) of different input packages across trial sites, varieties
and seasons.

**What the model does.** For a farmer's bean variety and season, a **Random Forest
regressor** (300 trees) predicts the yield gain of every candidate package: each combination
of fertilizer, lime and seed inoculation. It then ranks them. **SHAP** explains each
recommendation in plain terms, such as how much the fertilizer or the season contributed.

**How I evaluated it.**

- **Leave-one-trial-site-out cross-validation**: the model is always tested on a site it
  has never seen, which is how farmers will actually use it
- **Ranking quality, not just error**: as well as MAE, RMSE and R², I measure Spearman rank
  correlation per trial, how often the top pick was the best package actually tested, and
  the yield gain missed when it wasn't ("regret")
- **A baseline to beat**: every metric is compared with a simple lookup of each fertilizer's
  average gain, to show what the model adds
- **The same configuration is evaluated and deployed**, so the reported numbers describe the
  model in production

**Being honest with farmers.** The service says whether a recommended package was actually
tested in the trials or is the model's extrapolation, and flags close calls between the top
two packages. Variety names are kept exactly as recorded in the trial data rather than mapped
to market names, because advice from one variety's trials must not be shown for another.

## Key decisions

- **A separate ML microservice.** The Flask service is decoupled from the Node.js gateway, so
  retraining the model, or the service going down, never affects browsing, prices or accounts.
- **The gateway as the only door.** The ML service can require a shared internal key, so only
  the gateway (which has already checked the user's token) can call the model.

## Payments and transaction integrity

Buyers pay with **M-Pesa STK Push**. Mobile-money callbacks can arrive late or more than once,
so I built for it:

- **Idempotent order creation**: a retried checkout reuses the recent pending order for the
  same buyer, listing and quantity instead of creating a duplicate
- **No double prompts**: if a payment request is already in flight, the existing one is
  returned so the app resumes waiting for it
- **Duplicate callback protection**: each callback is matched to its request ID, and repeats
  are ignored, so a payment is applied only once
- **Row locking** (`SELECT … FOR UPDATE`) inside transactions, so two buyers can't claim the same stock
- **Two-party fulfilment**: the seller confirms pickup by entering the buyer's code, and only
  the buyer can confirm a delivery

## Security

- Passwords hashed with **bcrypt**, plus **email one-time codes** at sign-in
- **JWT** sessions that expire after 24 hours
- **Role-based access control** middleware on every protected route
- Account **moderation** and **seller verification** by admins
