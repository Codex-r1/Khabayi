---
title: Bean Link
summary: A marketplace for Kenyan bean farmers, with M-Pesa payments, market prices and ML input recommendations.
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
  - - name: API gateway
      tech: Node.js + Express
  - - name: ML service
      tech: Flask · scikit-learn · SHAP
    - name: Database
      tech: Supabase · PostgreSQL
    - name: Payments
      tech: M-Pesa STK Push
order: 1
---

Bean farmers often guess which inputs to buy and what their harvest will fetch. Bean Link
puts a marketplace, recorded market prices and input recommendations in one place.

## What I built

- Marketplaces for farm inputs and for bean produce
- A market price dashboard
- Orders and M-Pesa payments
- Farmer, buyer, supplier and admin roles

## Machine learning

- **Data:** bean input field trials (KALRO, CIAT/PABRA, 2010–2012)
- **Model:** a Random Forest predicts the yield gain of each fertilizer, lime and seed
  treatment combination, then ranks them; SHAP explains each recommendation
- **Evaluation:** tested on trial sites left out of training, and compared with a simple
  fertilizer-average baseline

## Highlights

- The ML service runs separately, so the rest of the app keeps working if it's down
- Idempotent orders and duplicate M-Pesa callback protection
- bcrypt passwords, email one-time codes and role-based access
