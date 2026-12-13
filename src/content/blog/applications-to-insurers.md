---
title: "One application, three ways to reach an insurer"
description: "Some health insurers accept an API request. Others want a filled-in PDF or a CSV file by email. Here’s how one set of answers reaches all of them."
category: Insurance
artwork: delivery
pubDate: 2026-12-13
---

Imagine filling in a form to join a new health insurer. You answer the questions once and press send. For you, that’s the end of it. For the software, it’s where the work starts, because German health insurers don’t all accept applications the same way.

At [persodesk](/work/persodesk/), people compare more than 90 health insurers and apply to the one they choose. Employers use it to register their staff, including seasonal workers. I’m the main developer of the service that gets each of those applications to the right insurer.

## Same answers, different paperwork

One insurer accepts an API request, where one program sends data straight to another. Many want their own PDF form, filled in and sent by email. A few want a CSV file, a spreadsheet saved as plain text, with the columns in their own order.

So the application is stored once, as a single set of answers. For each insurer, a mapping decides where every answer goes: which box on their PDF, which column in their CSV, which field in their API. Adding an insurer means writing a new mapping, not a new application form.

## Save first, then send

Every application goes through the same three steps: prepare the document, save a record of it, then send it.

The order matters. If the record were saved only after sending, a crash in between would leave an application that reached the insurer with no trace on our side. Saving first means there’s always a record of what was about to go out.

The opposite can also go wrong. The email to the insurer can fail after the record is saved. When that happens, the service rolls the record back and deletes the file. The person sees an error, not a confirmation for an application that never left.

The API works the other way round. The insurer replies with its own application number, so the service sends first and saves the record along with that number.

## A number both sides can find

Each application gets a reference number from a counter that belongs to its insurer. The file name, the email subject and the API request all carry that number. When an insurer asks about an application, staff can find it from the number alone.

Two applications to the same insurer can be sent at the same moment. The database increases the counter in a single step, so both can’t receive the same number.

## When the form changes

Insurers update their forms. A new version might add a box or move a question to page two. Each version is stored separately, and every insurer has one active version that new applications use.

That raises a question when something goes wrong months later. Suppose an insurer asks for a copy of an application from March. Staff can regenerate the document from the saved answers, so nobody retypes anything. The service uses the form version that was valid on the application date, not today’s.

If it can’t find that older version, it doesn’t quietly switch to the latest form. It asks staff whether the latest form is acceptable and makes the copy only after they agree.

## What I check now

When software sends something on someone’s behalf, I ask three questions:

- **Where does it go?** Every destination should work from the same saved answers.
- **What if sending fails?** Nothing should claim that a failed application was delivered.
- **Can we rebuild it later?** Staff should be able to make the same document again without asking the customer to start over.

Most of this work is invisible when it goes well. People see one form and one confirmation. The insurer receives its own paperwork, in the format it asked for.
