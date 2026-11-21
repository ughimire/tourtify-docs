---
title: Live chat widget for tour websites (Tawk.to, Crisp, Tidio)
description: Add your Tawk.to, Crisp or Tidio live chat to every page of your tour website, loaded after the page is ready and only once visitors accept cookies.
---

# Live chat widget <Badge type="info" text="All plans" />

Travellers often have one question before they book: is pick-up included, is the trek OK for children, is there a date in March? The Live chat widget puts the chat bubble from your own Tawk.to, Crisp or Tidio account on every page of your website. You answer in that provider's app, on your phone or computer, while the visitor is still on your site.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Communication
- **Where:** Console › Plugins › Live chat widget
- **You need:** an account with Tawk.to, Crisp or Tidio
:::

## How it works

**What the visitor sees**

The chat bubble of your provider in the corner of every page. They type their question and, if they want, their name and email in the chat.

**What your team does**

You answer in the provider's own app or dashboard, with its own features such as offline messages, canned replies and mobile apps.

**Privacy and speed**

- The chat loads after the page is ready, so it doesn't slow down how fast your page appears.
- It loads only once a visitor accepts preference cookies in your [cookie banner](/website/cookie-consent-and-tracking), because the chat remembers their conversation.
- No visitor names or emails are sent from Tourtify to the provider. Visitors type them in the chat if they want to.

**One chat button only**

Your website never shows two chat bubbles. If the [Inbox](./inbox) plugin's **Message us** website chat is on too, you choose which one shows with **With the Inbox's "Message us" on**. The [WhatsApp chat button](./whatsapp-button) moves up above the chat bubble so they never overlap.

## How to set up live chat

1. Create an account with Tawk.to, Crisp or Tidio if you don't have one.
2. In Tourtify, go to **Console › Plugins**, find **Live chat widget** and flip its switch on.
3. Choose your **Chat provider**.
4. Paste the ID from your provider (below). You can paste the whole chat code: only the ID is kept.
5. If the Inbox's **Message us** is on, choose which chat shows.
6. Select **Save**, open your website, accept cookies and check that the bubble appears.

**Where to find your ID**

| Provider | Field | Where to find it |
|---|---|---|
| Tawk.to | **Tawk.to property ID or embed link** and **Tawk.to widget ID** | Tawk.to › Administration › Channels › Chat Widget. Paste the link from the widget code (`https://embed.tawk.to/…/…`) and both IDs are filled in. The widget ID is usually `default`. |
| Crisp | **Crisp website ID** | Crisp › Settings › Workspace settings › Setup & integrations › Website ID. |
| Tidio | **Tidio public key** | Tidio › Settings › Live chat › Installation: the 32 letters and numbers in the code (`code.tidio.co/….js`). |

## Settings

| Setting | What it does | Default |
|---|---|---|
| Chat provider | The live chat service you use: **Tawk.to**, **Crisp** or **Tidio**. | Tawk.to |
| Provider ID fields | The property, website ID or public key from your provider (above). | Empty |
| With the Inbox's "Message us" on | **Show this live chat (hide "Message us")** or **Show "Message us" (hide this live chat)**. | Show this live chat |

## Live chat or the Inbox?

| | Live chat widget | Inbox "Message us" |
|---|---|---|
| Where you answer | Your provider's app | Tourtify's [Inbox](./inbox), next to the customer's bookings |
| Plan | All plans | Growth and Scale |
| Good for | Teams already using Tawk.to, Crisp or Tidio | Teams that want email, WhatsApp, texts and website chat in one place |

## Tips

- Install your provider's mobile app so you can answer from the field.
- Set office hours and an offline message in your provider, so visitors know when to expect a reply.
- If the bubble covers your **Book now** button on phones, move it to the other side in your provider's widget settings.

## Frequently asked questions

### Which live chat providers are supported?

Tawk.to, Crisp and Tidio. Tawk.to has a free plan.

### Why can't I see the chat bubble on my website?

The chat loads only after you accept preference cookies. Accept cookies on your website and reload the page. Also check that the ID is right and that the Inbox's **Message us** isn't chosen instead.

### Can I use live chat and the WhatsApp button together?

Yes. The WhatsApp button moves up above the chat bubble. If your chat bubble is on the left, set the WhatsApp button to the right.

### Are chats saved in Tourtify?

No. Conversations stay in your provider's account. To keep chats with the customer's bookings, use the [Inbox](./inbox) instead.

### Does the chat slow down my website?

No. It loads after the page is ready.

## Related

- [Inbox](./inbox)
- [WhatsApp chat button](./whatsapp-button)
- [AI assistant](./ai-assistant)
- [Cookie consent & tracking](/website/cookie-consent-and-tracking)
