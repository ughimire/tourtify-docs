---
title: Payments in the Middle East and Turkey
description: Take cards, mada, KNET, BENEFIT, Apple Pay and buy-now-pay-later through Tap Payments, Paymob or PayTabs, and Turkish cards with instalments through iyzico.
---

# Payments in the Middle East and Turkey <Badge type="info" text="All plans" />

Tap Payments covers the Gulf and Egypt, including local debit networks and buy-now-pay-later. Paymob covers Egypt, Saudi Arabia, the UAE and Oman, including Egyptian mobile wallets and valU instalments. PayTabs covers Jordan, the Gulf, Egypt and Morocco. iyzico covers Turkey, including card instalments. Both pay into your own account.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Tap Payments, Paymob, PayTabs or iyzico, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find **Tap Payments**, **Paymob**, **PayTabs** or **iyzico** and flip its switch on.
3. Then connect it in **Settings › Payments & tax › Payments**: choose **Add a provider**, pick it, choose a **Mode**, paste the keys and choose **Check and connect**.

See [Payment providers](./payment-providers#how-to-connect-a-provider) for the common steps.

## Tap Payments

**What it accepts:** the methods on your Tap account, such as cards, mada, KNET, BENEFIT, Apple Pay, STC Pay, Tabby and Tamara.

**Countries and currencies:** Saudi Arabia, the UAE, Kuwait, Bahrain, Qatar, Oman and Egypt; SAR, AED, KWD, BHD, QAR, OMR, EGP, JOD, USD, EUR and GBP.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret key** | Tap dashboard › goSell › API credentials (sk_test_… or sk_live_…). |

**Webhook:** nothing to add in Tap. Tap is told the webhook URL on every payment and refund, and signs it with your secret key.

**Refunds:** made from Tourtify. If Tap can't refund a payment, the booking shows Tap's reason.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Paymob

**Who it suits:** businesses with a Paymob account in Egypt, Saudi Arabia, the UAE or Oman.

**What it accepts:** cards (with mada in Saudi Arabia and OmanNet in Oman), Egyptian mobile wallets such as Vodafone Cash, Apple Pay, valU and other instalments, and kiosk payments in Egypt: whichever integrations you list, on Paymob's checkout page.

**Currencies:** your Paymob account's own currency: EGP (Egypt), SAR (Saudi Arabia), AED (UAE) or OMR (Oman). Paymob appears at checkout only for tours priced in it.

**What you enter when connecting**

| Field | Where to find it in the Paymob dashboard |
|---|---|
| **Country of your Paymob account** | EG, SA, AE or OM. |
| **Secret key**, **Public key**, **API key** and **HMAC secret** | Settings › API Keys. Use the test keys in **Test** mode and the live keys in **Live** mode. |
| **Integration IDs** | Settings › Payment Integrations: the online integrations to offer (card, wallet, instalments…), separated by commas. Test integration IDs for test mode. |

**Webhook:** Paymob is told the URL on every payment and signs what it sends with your HMAC secret, so there's nothing to add in Paymob. Tourtify still checks each payment with Paymob before anything counts.

**Kiosk payments (Egypt):** the traveller gets a reference to pay at an Aman or Masary outlet. The seats stay held while they pay, and the booking confirms when Paymob reports it paid. Kiosk payments can't be refunded through Paymob.

**Refunds:** full and partial, from Tourtify, except kiosk payments.

**Saved cards:** not supported. Balances are paid from the reminder link.

## PayTabs

**Who it suits:** businesses with a PayTabs account in Jordan, the UAE, Saudi Arabia, Oman, Egypt, Kuwait, Qatar, Iraq or Morocco. A common choice for tours to Petra and Wadi Rum.

**What it accepts:** cards, mada, KNET, Apple Pay, STC Pay, Tabby, Tamara and valU, as switched on for your profile, on PayTabs' hosted payment page.

**Currencies:** your region's currency (for example JOD in Jordan or SAR in Saudi Arabia), and USD, EUR and GBP.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Region of your PayTabs account** | JOR, ARE, SAU, OMN, EGY, KWT, QAT, IRQ, MAR or GLOBAL. |
| **Profile ID** | On your PayTabs dashboard. |
| **Server key** | Developers › Key management. |

A test profile has its own profile ID and server key: use those in **Test** mode.

**Callback:** PayTabs is told the callback URL on every payment and signs it with your server key, so there's nothing to add in PayTabs. Tourtify checks each payment with PayTabs before anything counts.

**On hold:** a payment PayTabs puts on hold for a fraud review stays unconfirmed until you accept or reject it in the PayTabs dashboard.

**Refunds:** full and partial, from Tourtify.

## iyzico

**What it accepts:** Turkish cards with instalments, the iyzico wallet and foreign cards.

**Currencies:** TRY, EUR, USD, GBP, CHF and NOK.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **API key** | iyzico merchant panel › Settings › Company settings (sandbox keys start with sandbox-). |
| **Secret key** | From the same page. |

**Webhook:** in iyzico › Settings › Merchant notifications, paste the **Webhook URL** shown in Tourtify. Ask iyzico to switch on webhook signatures (X-IYZ-SIGNATURE-V3); they are checked with your secret key.

**Refunds:** made from Tourtify.

**Saved cards:** not supported.

## Good to know

- Webhooks only trigger a check: every payment is confirmed with the provider before the booking is confirmed.
- Turning a plugin off means travellers can't pay with it. Your connected account is kept.
- Only the business owner can connect or change payment accounts.

## Related

- [Payment providers](./payment-providers)
- [Currency switcher](./currency-switcher)
- [Payments](/bookings/payments)
