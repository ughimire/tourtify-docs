---
title: Microsoft Clarity heatmaps and session recordings for your tour website
description: See where visitors tap, scroll and get stuck on your tour website with free Microsoft Clarity heatmaps and recordings, loaded only after cookie consent.
---

# Microsoft Clarity <Badge type="info" text="All plans" />

Analytics tell you how many people left your tour page. Microsoft Clarity shows you why. It records heatmaps of where visitors tap and how far they scroll, replays of real visits, and "rage clicks" on parts of a page that don't respond. Clarity is free from Microsoft, and the plugin adds it to every page of your website in a privacy-friendly way.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Marketing
- **Where:** Console › Plugins › Microsoft Clarity
- **Cost:** Clarity itself is free. You need a Clarity account at clarity.microsoft.com.
:::

## How it works

- **Heatmaps** for every page: where visitors tap or click, and how far down they scroll. See whether anyone reaches your itinerary or your **Book now** button.
- **Recordings** of real visits, to watch how travellers move through a tour page and checkout.
- **Rage clicks and dead clicks** highlight parts of a page that confuse people, such as a photo they expect to open.

**Consent first.** Clarity loads only after the page is ready, and only once a visitor accepts analytics cookies in your [cookie banner](/website/cookie-consent-and-tracking). Clarity is told the visitor's choice through its Consent API each time it changes. If a visitor withdraws consent, Clarity is told and its cookies are cleared.

**What it does for your speed.** Because Clarity loads after the page is ready, it doesn't slow down how fast your page first appears.

## How to set up Microsoft Clarity

1. Sign in at clarity.microsoft.com and create a project for your website.
2. In Clarity, open your project › **Settings › Overview** and copy the **Project ID** (10 letters and numbers).
3. In Tourtify, go to **Console › Plugins**, find **Microsoft Clarity** and flip its switch on.
4. Paste the ID into **Clarity project ID** and select **Save**. You can also paste the whole tracking code or the project's web address: only the ID is kept.
5. To check it works, open your website, accept cookies and click around. Within a few minutes the visit shows in Clarity › **Recordings**.

The plugin's drawer has an **Open Clarity** link to your project's dashboard.

## Settings

| Setting | What it does | Default |
|---|---|---|
| Clarity project ID | Your project's ID from Clarity › Settings › Overview. Required. | Empty |

## Tips

- Keep **masking** on in Clarity › Settings › Masking. Clarity masks what visitors type by default, so names, emails and booking details are never recorded.
- Watch recordings of visitors who reached checkout but didn't book: they often show a confusing step or a missing detail, such as pick-up times.
- Compare heatmaps on phones and computers. Most travellers browse tours on their phone.
- Use Clarity alongside [Google Analytics 4](./google-analytics): GA4 counts visits and bookings, Clarity shows what happens on the page.

## Frequently asked questions

### Is Microsoft Clarity free?

Yes. Clarity is a free tool from Microsoft, and the plugin is included on every Tourtify plan.

### Is Clarity GDPR friendly?

The plugin loads Clarity only after a visitor accepts analytics cookies, passes their choice to Clarity, and clears Clarity's cookies if they withdraw consent. Keep masking on in Clarity, and mention Clarity in your privacy policy.

### Why don't I see any recordings?

Recordings appear only for visitors who accepted analytics cookies. Open your website, accept cookies yourself, browse for a minute and check Clarity › Recordings after a few minutes. Also check the project ID is right.

### Will it slow down my website?

No. Clarity loads after the page is ready, so the page appears just as fast.

### Can I use Clarity with Google Analytics and Meta Pixel?

Yes. Each one loads for visitors who gave the matching consent.

## Related

- [Cookie consent & tracking](/website/cookie-consent-and-tracking)
- [Google Analytics 4](./google-analytics)
- [Meta Pixel](./meta-pixel)
- [Traffic, logs & protection](/website/traffic-and-protection)
