---
title: "What if the buyer closes the tab?"
description: "A reader pays for an e-book and never reaches the thank-you page. Here’s how the book still gets delivered."
category: Payments
artwork: checkout
pubDate: 2026-12-12
---

Imagine buying a book on your phone. The bank confirms the payment, you switch back to your messages, and the browser quietly drops the tab. You’ve paid. Where’s the book?

That’s a useful way to test a checkout. Close the browser at the least convenient moment and see which parts of the order still work.

## Give the order a head start

When I built checkout for [AutoDigital](/work/autodigital/), I started by saving a pending purchase before sending the reader to Stripe. That gives the shop a record of what the reader wants to buy and which seller should be paid.

The page you see after checkout is just one place to look up that record. The shop can finish the order without waiting for anyone to load the page.

## What happens when the message arrives twice?

Stripe sends a payment update directly to the shop’s server. This is a webhook. The tricky part is that the same update can arrive more than once.

Think of a cashier stamping a receipt. The first time the confirmation arrives, the cashier finds the matching order and stamps it paid. The next time, the stamp is already there.

In the database, I made the change conditional. The order has to match the payment and still be pending. Checking that condition as part of the update matters. If two workers read the same pending order before either writes to it, both might otherwise think they should deliver the book.

## A missing email is a different problem

The payment can succeed and the email can still fail. The reader needs a fresh link to the book they already own. Asking them to check out again would create a second purchase.

That leaves three things I want to know when testing this flow.

- **Close the tab.** Can the order finish without the buyer returning?
- **Repeat the confirmation.** Does the shop still count one sale?
- **Lose the email.** Can the buyer get a fresh link to the same purchase?

The most useful checkout test starts where a typical product demo ends.
