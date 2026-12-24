---
title: Booking & traveller fees
description: Add a booking fee, per-traveller fee or percentage fee such as park permits, shown as its own line and included in advertised prices.
---

# Booking & traveller fees <Badge type="tip" text="Growth+" />

Booking & traveller fees add a fee to every booking: once per booking, per traveller or as a percentage of the price. Use it for park permits, conservation fees or a service fee. The fee shows as its own line at checkout and, by default, is included in the prices you advertise, as consumer law in several markets requires.

::: info At a glance
- **Plan:** Growth and Scale
- **Category:** Sales
- **Where:** Console › Plugins › Booking & traveller fees, and Sales › Pricing › Booking fees
:::

## How it works

**What the traveller sees**

- On tour pages, prices include the fee (or show "+ fee at checkout" if you turn that off).
- At checkout, the fee is a separate line in the price breakdown under your fee name, e.g. "Park permit".

**What your team sees**

- The fee line on bookings, quotes and invoices.
- If the fee isn't refundable, it is marked non-refundable on the booking and its quote, so your team knows to keep it when refunding.

## Turn it on

1. Go to **Console › Plugins**.
2. Find **Booking & traveller fees** and flip its switch on.
3. Open **Sales › Pricing › Booking fees** and select **Add a fee**.

The plugin's settings drawer shows how many fees are charged and opens this page; every fee is set up here.

## Add or change a fee

Each fee is a row on **Sales › Pricing › Booking fees**. Select **Add a fee**, or the pencil on a row, and fill in:

| Field | What it does | Default |
|---|---|---|
| Fee name | Shown on the price breakdown, invoices and bookings, e.g. "Park permit". Up to 60 characters. | |
| Charged | **Once per booking**, **Per traveller** or **Percentage of the price**. | Per traveller |
| Amount | In your main currency, e.g. 3.50, or a percentage like 2.5 (at most 50%). | |
| Amounts in other currencies | Fixed fees only. One per line, e.g. `EUR 3.00`. | Empty |
| Tours | Every tour, or only the tours you choose (e.g. a park permit on treks only). | Every tour |
| Include the fee in displayed prices | Advertised prices include the fee. The fee is still shown as its own line at checkout. Off: tour pages show "+ fee at checkout". | On |
| Refund the fee when a booking is cancelled | Off: the fee line is marked non-refundable on the booking and its quote. | Off |
| Don't charge it on bookings your team enters | Manual bookings made in the console (phone, walk-in, agent) skip the fee. | Off |

The switch on a row pauses a fee without deleting it. Bookings already made keep their fees.

::: info Moved in November 2026
The fee that used to be set in the plugin's settings (the "standard fee") is now an ordinary row on this page, first in the list, with the same name, amounts and options. Prices didn't change.
:::

## Fees in other currencies

If you sell in more than one currency with the [Currency switcher](./currency-switcher):

- **Percentage fees** apply in every currency automatically.
- **Fixed fees** need an amount per currency. Add one line per currency under **Amounts in other currencies**, for example:

  ```
  EUR 3.00
  GBP 2.50
  ```

Bookings in a currency that isn't listed (and isn't your main currency) have no fee.

::: warning All-in pricing
Keep **Include the fee in displayed prices** on if you sell to travellers in California or the US. California's SB 478 and the FTC rule on junk fees require advertised prices to include mandatory fees.
:::

## Fees in other languages

If your website is in more than one language with [Multilingual](./multilingual), the fee form has a box per language under **In other languages (optional)**. Write the fee's name there, for example *Parkgebühr* for German. A box left empty shows the main name.

Travellers see the name in their language at checkout, in their booking emails and on the tour page. Your team sees the main name in the console and on invoices. A booking keeps its fee if your team changes it later, whichever language it was booked in.

## Good to know

- The fee is calculated with the rest of the price, so it appears in quotes, the checkout total and the amount due.
- Turning the plugin off stops new bookings adding the fee. Fees on existing bookings are kept.

## Related

- [Currency switcher](./currency-switcher)
- [Deposits & instalments](./deposits)
- [Tour pricing](/tours/pricing)
- [Checkout](/bookings/checkout)
