---
title: Bean Link
summary: An agri-tech marketplace and ML platform for Kenyan bean farmers, with M-Pesa payments, input recommendations and market prices.
category: academic
year: 2026
role: Final-year project
stack: [React, Node.js, Express, Flask, PostgreSQL, Supabase, M-Pesa, Random Forest]
liveUrl: https://beanlinkapp.site/
cover: /images/beanlink.webp
coverAlt: Bean Link home page, with the headline "Grow smarter. Sell with confidence." beside a photograph of farmers working in a field.
order: 1
---

Bean farmers in Kenya often struggle to know which inputs to buy, where to buy them and
what price their harvest will fetch. That information is scattered, and decisions are often
made on guesswork. Bean Link, my final-year project, brings it together in one place.

## What I built

A three-tier platform: a React frontend, a Node.js / Express API, a Flask machine-learning
service and a Supabase PostgreSQL database.

- **Marketplace** for farm inputs from verified sellers, and for farmers to list their harvest
- **Smart input recommendations** from a **Random Forest** model, with **SHAP** explanations
  so that farmers can see *why* an input is recommended
- **Market price dashboards** with current and historical bean prices
- **Ratings, moderation** and **administrative verification** of sellers

## Payments and transaction integrity

Buyers pay with **M-Pesa STK Push** through Safaricom Daraja. Mobile-money callbacks can
arrive late or more than once, so I built for it:

- **Idempotent order creation**, so that retries never create duplicate orders
- **Duplicate callback protection**, so that a payment is only ever applied once
- **Two-party confirmation** of pickup or delivery before an order is complete
