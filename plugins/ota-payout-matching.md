---
title: OTA payout matching – reconcile Viator, GetYourGuide and Klook payouts
description: Upload payout files from Viator, GetYourGuide, Klook or any reseller and see every line matched to its booking, with short payments and missing ones flagged.
---

# OTA payout matching <Badge type="tip" text="Growth+" />

OTAs and resellers pay you in one lump sum with a long spreadsheet behind it. OTA payout matching checks that spreadsheet for you. Upload the payout file from Viator, GetYourGuide, Klook, Expedia or any other channel, and every line is matched to its booking: paid as expected, paid a different amount, not found, or already paid. You see what you expected against what arrived, and the commission the channel really charged.

::: info At a glance
- **Plan:** Growth and Scale
- **Category:** Accounting
- **Where:** Console › Plugins › OTA payout matching, and Finance › Payments › OTA payouts
:::

## How it works

1. You download the payment or remittance report from the channel's supplier portal, as CSV or Excel (.xlsx).
2. You upload it in **Finance › Payments › OTA payouts** and say who paid.
3. Tourtify guesses which column is which. You check the mapping once; it is remembered for that channel.
4. Every line is matched to a booking, in this order:
   - the channel's own booking reference,
   - your booking reference,
   - the traveller's name on the activity date, with the amount within your allowed difference.
5. Each line gets a state, and the payout shows totals.

| State | Meaning |
|---|---|
| **Matched** | Paid what you expected, within the allowed difference. |
| **Amount differs** | Paid less or more than expected. |
| **Not found** | No booking matches this line. |
| **Already paid** | The booking was already on a confirmed payout, or on an earlier line of this file. |
| **Checked** | You looked at the line and accepted it. |

**What "expected" means:** for bookings that came through the [Channel manager](./channel-manager), the amount Tourtify sent the channel, net of its commission. For [agents and resellers](./agents), their commission from your agent settings. For anything else, the **Usual commission (%)** you enter on the payout, or the full price if you leave it empty.

## How to set up OTA payout matching

1. Go to **Console › Plugins**, find **OTA payout matching** and flip its switch on.
2. Select **Configure** and set the **Allowed difference** for rounding and bank fees. Select **Save**.
3. Go to **Finance › Payments › OTA payouts** and select **Upload payout file**.

## Check a payout

1. Select **Upload payout file**.
2. Under **Who paid**, choose a connected channel, an agent or reseller, a channel you used before, or **Another channel or reseller…** and type its name (for example Klook, Expedia or Headout).
3. Choose the file (CSV or Excel, up to 20 MB) and select **Continue**.
4. Under **Which column is which?**, check the guessed columns. Set **Payout currency** (for lines without a currency column), how **Dates in the file are written** (day first, month first or year first), the **Usual commission (%)**, and optionally the payout number, the day it was paid and the booking dates it covers.
5. The lines are matched. Open **To chase** to see what needs you.
6. For each line, you can **Match by hand** or **Match to another booking** (search by booking reference, channel reference or traveller name), **Unmatch**, **Mark checked**, or **Add note** to record what you asked the channel and what they said.
7. Select **Confirm payout** when you're done. **Export CSV** gives you every line for your accountant.

The payout header shows **Received**, **Expected for matched lines**, the **Difference** (less than expected, more than expected or as expected) and the **Commission charged**.

## Settings

Open them with **Settings** at the top of **Finance › Payments › OTA payouts** (or from **Plugins**).

| Setting | What it does | Default |
|---|---|---|
| Allowed difference | In the payout's currency. A line paid within this much of what you expected counts as matched (rounding and bank fees). 0–1000. | 1 |

## Tips

- Check payouts as they arrive, not at year end: channels accept claims for short payments only for a limited time.
- Use **Mark all matched lines checked** to clear the easy lines in one go, then work through **Amount differs** and **Not found**.
- Notes stay editable after a payout is confirmed, so you can record the channel's answer later.
- Changing the column mapping reads the lines again and loses the work done by hand on them. Get the mapping right before you start checking lines.

## Frequently asked questions

### Which channels does it work with?

Any channel that gives you a payout or remittance file as CSV or Excel: Viator, GetYourGuide, Klook, Expedia, Headout, Tiqets, a local agent or a hotel concierge desk. The column mapping is remembered per channel.

### Do I need the Channel manager plugin?

No. Payout matching works with any booking in Tourtify. With the [Channel manager](./channel-manager) on, matches by the channel's reference are exact and the expected amount is what the channel was sent.

### What does "Already paid" mean?

The booking was already paid on a confirmed payout, or appears twice in this file. It may be a double payment to query with the channel, or a line you can mark checked.

### Does it change my bookings or payments?

No. It compares the file with your bookings and shows the differences. It doesn't record payments on bookings.

### Can I see the original file again?

Yes. Each payout keeps its original file, available from the payout page.

### How large can a file be?

Up to 20 MB. Files with several thousand lines are matched in seconds.

## Related

- [Channel manager (OTAs)](./channel-manager)
- [Resellers & agents](./agents)
- [Accounting sync](./accounting-sync)
- [Income & expenses](./income-and-expenses)
- [Reports](/bookings/reports)
