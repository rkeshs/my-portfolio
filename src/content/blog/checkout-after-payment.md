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

[AutoDigital](/work/autodigital/) lets authors sell their e-books from their own online shop. When I built its checkout, I started by saving a pending purchase before sending the reader to Stripe. That gives the shop a record of what the reader wants to buy and which seller should be paid.

The thank-you page only shows that record. It doesn’t create the order, so the order can finish whether or not anyone ever sees the page.

## What happens when the message arrives twice?

Stripe sends a payment update directly to the shop’s server. This is a webhook. The tricky part is that the same update can arrive more than once.

The shop keeps a list of the updates it has already handled and ignores repeats. If handling an update fails, the shop takes it off that list, so Stripe’s next attempt can try again.

The order itself is a second guard. Think of a cashier stamping a receipt. The first time the confirmation arrives, the cashier finds the matching order and stamps it paid. The next time, the stamp is already there.

In the database, I made the change conditional. The order has to match the payment, including the amount and currency Stripe charged, and it has to still be pending. Checking that condition as part of the update matters. If two workers read the same pending order before either writes to it, both might otherwise think they should deliver the book.

## A missing email is a different problem

The payment can succeed and the email can still fail. The reader needs a fresh link to the book they already own. Asking them to check out again would create a second purchase.

So if a link expires or the email never arrives, the reader can enter their email on the download page and get a new link to the same purchase.

That leaves three things I want to know when testing this flow.

- **Close the tab.** Can the order finish without the buyer returning?
- **Repeat the confirmation.** Does the shop still count one sale?
- **Lose the email.** Can the buyer get a fresh link to the same purchase?

The most useful checkout test starts where a typical product demo ends.
