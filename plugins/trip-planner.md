---
title: Trip planner – sell multi-day tour packages with one checkout
description: Bundle your tours into multi-day packages with one price and one payment, and show travellers the tours that fit their dates, group and budget.
---

# Trip planner <Badge type="tip" text="Growth+" />

Trip planner helps travellers book more than one tour with you. Bundle tours you already sell into a **package**, such as "Pokhara adventure, 2 days" with bungee, paragliding and a lake boat trip, with one price and one payment. And when travellers fill in **Plan my trip** on your website, they see the tours and packages that fit their dates, group and budget straight away, ready to add to their trip.

::: info At a glance
- **Plan:** Growth and Scale
- **Category:** Sales
- **Where:** Console › Plugins › Trip planner, and Sales › Tours › Packages
:::

## What's included

| Part | What it does |
|---|---|
| Packages | Several of your tours sold together from one start date, with rules between them and one package price. Each tour stays its own booking. |
| Trips that fit | A step in the **Plan my trip** form that shows matching tours and packages before the traveller sends their request. |
| AI trip plans | With the [AI assistant](./ai-assistant) website chat on too, the assistant plans a trip day by day from your tours and packages, with live seats and prices. |

## How it works

**What the traveller sees on a package page**

- The package has its own page (for example `/packages/pokhara-adventure`) with photos, description, the tours it includes and the price.
- They choose a start date and the number of travellers. The page offers only dates where every tour has seats for the whole group and your rules are kept.
- Optional tours show as extras they can tick.
- They check out once and pay once for the whole package. Each tour becomes its own booking, so tickets, manifests, invoices and refunds work per tour.

**Trips that fit, in Plan my trip**

The **Plan my trip** form is on every plan. With Trip planner on, it gets a **Trips that fit** step after the traveller's interests and before their contact details. It shows up to six of your tours and packages that match:

- **Where:** a place they name matches your destinations or a tour's title or summary.
- **How long:** tours no longer than the days they asked for.
- **When:** departures inside their dates (or a day either side if they're flexible). Dates up to two weeks away are offered as "near your dates".
- **Who:** departures with seats for the whole group.
- **Budget:** the price per person against their budget. Up to a quarter over is shown as "a little over".
- **Interests:** matched to your destinations, activities, categories and tour text.

Each idea shows up to three dates, the group price and the price per person, with **Add to my trip**. Travellers who find their trip can book all of it and pay once. Travellers who want something else carry on and send their request as usual. Your team sees the request with **Trips suggested on the website** and **Added to their trip**.

No AI is used for Trips that fit, and only tours that book instantly are suggested.

**AI trip plans in the website chat**

When the AI assistant's website chat is on as well, a traveller can type something like "2 days in Pokhara, bungee, 20–21 Dec, 2 of us". The assistant replies with a day-by-day plan of your own tours and packages, with times, seats and prices taken from your live availability. The traveller can remove stops, then choose **Add all to my trip** or **Send to the team**, which creates a Plan my trip request. Each answer counts against your AI allowance.

## How to set up Trip planner

1. Go to **Console › Plugins**, find **Trip planner** and flip its switch on.
2. Go to **Sales › Tours › Packages** and select **New package**.
3. Give it a name, for example "Pokhara adventure, 2 days", and select **Create package**.
4. Fill in the package (below) and select **Save package**.
5. Select **Publish** when every tour in it is published.

## Build a package

**Details:** the name, web address, a one- or two-sentence summary for cards and search results, the description, photos and destinations. Without photos, the first tour's cover photo is used.

**Tours:** select **Add a tour** for each tour in the package. For each one, choose:

| Option | Choices |
|---|---|
| Day | Day 1, Day 2… or **Traveller's choice** |
| Time of day | **Any time**, **Morning**, **Afternoon** or **Evening** |
| Tickets | **One per traveller** or **One for the whole group** |
| In the package | **Always included** or **Optional extra** (the traveller can tick it when booking) |

Use **Move up** and **Move down** to put the tours in order.

**Dates and rules**

| Setting | What it does |
|---|---|
| Length (days) | How many days the package lasts. |
| Most travellers | The largest group the package can be booked for. |
| Hours between tours | The least time from one tour's end to the next one's start. |
| Two tours on the same day | Off: every tour is on a different day. |
| Blackout dates | No tour of this package is offered on these dates. |

**Price**

| Choice | What the traveller pays |
|---|---|
| Sum of the tours | The tours' own prices added up, with no package discount. |
| Percentage off | A percentage off the tours' total, shared across them. |
| Amount off per traveller | A set amount off for each traveller. |
| Fixed price per traveller | One price per traveller for the whole package. |

The package price is before fees and taxes added at checkout, and never more than the tours cost on their own. The discount is shared across the tours, so each booking shows its own part of it.

**Search engines:** an optional page title and meta description. Left empty, the name and summary are used.

## Settings

| Setting | What it does | Default |
|---|---|---|
| Show packages on the tours page | Packages appear above the tours with a **Package** badge, and in search. Off: only on their own pages and in the sitemap. | On |

## Tips

- Build packages from tours that sell well on their own: travellers trust a bundle of tours they can already see on your site.
- Use **Amount off per traveller** to make the saving easy to read on the package page.
- Use **Promote** on a published package to make social posts for it.
- Add the **Packages** block to any page in the [visual editor](/website/page-builder).
- Translate a package for each website language with **Translate** on the Packages page. See [Multilingual website](./multilingual).

## Frequently asked questions

### Is a package one booking or several?

The traveller checks out once and pays once. Each tour in the package becomes its own booking, linked to the same order, so your guides, manifests and invoices work exactly as for single tours.

### Do I need to create new tours for a package?

No. A package is built from tours you already have. Their departures, seats and prices are used live.

### Can a promo code be used on a package?

Promo codes don't add on top of the package discount: the larger saving applies and the traveller is told why.

### What if a tour in the package sells out?

The package page offers only start dates where every included tour still has seats for the group.

### Does Trips that fit need the AI assistant?

No. Trips that fit uses your tours, dates, seats and prices only. The AI assistant is needed only for day-by-day plans in the website chat.

### Can travellers pay for a package by bank transfer?

Yes, with [Pay by bank transfer](./bank-transfer) on, a package can be paid with one transfer like any cart.

### Do packages show in Google?

Yes. Each package has its own page, is listed in your sitemap and tells search engines which tours it includes.

## Related

- [Create a tour](/tours/create-a-tour)
- [Departures & availability](/tours/departures-and-availability)
- [Quotes & proposals](./quotes)
- [AI assistant](./ai-assistant)
- [Discounts](./discounts)
- [Checkout](/bookings/checkout)
