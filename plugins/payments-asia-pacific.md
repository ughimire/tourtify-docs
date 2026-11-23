---
title: Payments in Asia Pacific (Xendit, Midtrans, PayMongo, Omise, Red Dot, KOMOJU, Windcave, ABA PayWay, VNPAY)
description: Take e-wallet, QR, bank and card payments in Southeast Asia and Japan through Xendit, Midtrans, PayMongo, Opn, Red Dot Payment and KOMOJU accounts, cards and wallets in New Zealand, Australia and the Pacific through Windcave, KHQR and cards in Cambodia through ABA PayWay, and VNPAY-QR and cards in Vietnam through VNPAY.
---

# Payments in Asia Pacific <Badge type="info" text="All plans" />

These providers offer the e-wallets, QR payments, bank apps and convenience-store payments travellers in Southeast Asia and Japan use. Windcave is the usual gateway of tour businesses in New Zealand and the Pacific, and ABA PayWay of tour businesses in Cambodia. Money goes into your own provider account.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Xendit, Midtrans, PayMongo, Opn Payments (Omise), Red Dot Payment, KOMOJU, Windcave, ABA PayWay or VNPAY, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find the provider and flip its switch on.
3. Then connect it in **Settings › Payments & tax › Payments**: choose **Add a provider**, pick it, choose a **Mode**, paste your secret key and choose **Check and connect**.
4. Set up the webhook where the provider needs one (below) and choose **Save webhook**. Midtrans and Red Dot Payment need nothing set up.

See [Payment providers](./payment-providers#how-to-connect-a-provider) for the common steps.

## Xendit

**What it accepts:** cards, e-wallets, bank transfers (virtual accounts), QR payments and retail outlets.

**Countries and currencies:** Indonesia, the Philippines, Thailand, Vietnam and Malaysia; IDR, PHP, THB, VND, MYR, SGD and USD.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret API key** | Xendit Dashboard › Settings › API keys (xnd_development_… or xnd_production_…), with write access to Money-in. |

**Webhook**

1. In Xendit › Settings › Webhooks, paste the **Webhook URL** shown in Tourtify for "Invoices paid" (and "Refunds").
2. Copy the verification token from that page into **Callback verification token** in Tourtify.

**Refunds:** made from Tourtify.

## Midtrans

**What it accepts:** cards, GoPay, ShopeePay, QRIS, bank transfers (virtual accounts) and counter payments at Indomaret or Alfamart, on Midtrans's payment page (Snap).

**Country and currency:** Indonesia; IDR only. Midtrans appears at checkout only for tours priced in rupiah.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Server key** | Midtrans Dashboard › Settings › Access keys (SB-Mid-server-… for sandbox, Mid-server-… for production). |

**Payment notifications:** nothing to set up in Midtrans. Tourtify sends its notification address with every payment, and every notification is checked with Midtrans before the booking is confirmed.

**Seats held while a transfer or counter payment is made:** virtual account transfers and Indomaret or Alfamart payments are paid after checkout. Tourtify keeps the seats while Midtrans reports the payment as pending and confirms the booking when the money arrives.

**Refunds:** card and e-wallet payments are refunded from Tourtify, with these limits set by Midtrans:

- A card payment settles about a day after it's made. Until then it can only be refunded in full.
- ShopeePay and OVO payments can only be refunded in full.
- Bank transfer and convenience-store payments can't be refunded automatically. Pay the traveller back by bank transfer, then choose **I refunded it in the provider's dashboard** on the booking.

## PayMongo

**What it accepts:** cards, GCash, Maya and GrabPay, plus QR Ph, online banking and BillEase when you turn them on.

**Country and currency:** the Philippines; PHP only.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret key** | PayMongo Dashboard › Developers › API keys (sk_test_… or sk_live_…). |

**Webhook:** in PayMongo › Developers › Webhooks, create a webhook for the **Webhook URL** shown in Tourtify with the events checkout_session.payment.paid, payment.paid, payment.failed and payment.refunded. Paste its signing secret (whsk_…) into **Webhook signing secret**.

**Settings**

| Setting | What it does |
|---|---|
| More payment methods | Cards, GCash, Maya and GrabPay are always offered. Tick **QR Ph**, **Online banking (BPI, UnionBank)** or **BillEase (pay later)** only after PayMongo has switched them on for your account. |

Open it from **Plugins** › PayMongo › **Configure**.

**Refunds:** made from Tourtify.

## Opn Payments (Omise)

**What it accepts:** cards and the methods switched on in your Opn account, such as PromptPay, TrueMoney, Thai mobile banking, Rabbit LINE Pay and ShopeePay.

**Countries and currencies:** Thailand, Malaysia and Singapore; THB, SGD, MYR, JPY and USD.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret key** | Opn dashboard › Keys (skey_test_… or skey_…). |

**Webhook:** in the Opn dashboard › Webhooks, add the **Webhook URL** shown in Tourtify (for charge and refund events), then copy the webhook secret into **Webhook secret**. Opn shows the secret only once.

**Refunds:** made from Tourtify.

::: tip Set up the webhook for Opn
Opn's payment page doesn't send the traveller back to your website. The webhook, together with Tourtify's regular check, confirms the booking within moments and the confirmation email follows.
:::

## Red Dot Payment

**What it accepts:** cards, on Red Dot Payment's (RDP) secure payment page.

**Countries and currencies:** Singapore, Indonesia, Thailand and Malaysia; SGD, IDR, THB, MYR or USD.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Merchant ID (MID)** | Your Red Dot Payment welcome email or merchant portal. |
| **Secret key** | The secret key RDP issued for this MID. The test environment has a different one. |

**Payment notifications:** nothing to set up. Tourtify gives RDP its notification address with every payment and confirms each payment by asking RDP for it.

**Refunds:** made in your RDP merchant portal. Refund the traveller there, then choose **I refunded it in the provider's dashboard** on the booking.

## KOMOJU

**What it accepts:** cards, PayPay, konbini (convenience-store) payments, Pay-easy, bank transfer, LINE Pay, Merpay, Rakuten Pay, au PAY and Paidy.

**Country and currency:** Japan; JPY only.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret key** | KOMOJU › Settings › API keys (sk_test_… or sk_live_…). |

**Webhook:** in KOMOJU › Settings › Webhooks, add the **Webhook URL** shown in Tourtify, choose a secret token, tick the payment events (captured, expired, cancelled, refunded), and enter the same token in **Webhook secret token**.

**Seats held while a konbini payment is made:** konbini, Pay-easy and bank transfer are paid after checkout. Tourtify keeps the seats until the payment deadline (up to 3 days, never later than the day before the trip) and confirms the booking when the money arrives. If the slip runs out, the seats go back on sale. When the trip is too close, only on-the-spot methods are offered.

**Refunds:** card and wallet payments are refunded from Tourtify. Konbini, Pay-easy and bank transfer payments can't be refunded automatically, because KOMOJU needs the traveller's bank account: create a refund request in KOMOJU (or pay it back another way) and record the refund as made outside Tourtify.

::: tip Card acquiring through your bank
Many banks in the region provide card payments through Cybersource. If yours does, connect it with the [Cybersource](./payments-europe-north-america#cybersource) plugin.
:::

## Windcave

**Who it suits:** tour and activity businesses in New Zealand, Australia, Fiji and the Pacific with a Windcave merchant account.

**What it accepts:** cards, Apple Pay, Google Pay, Alipay, WeChat Pay and Account2Account, as set up on your Windcave account, on Windcave's Hosted Payment Page.

**Currencies:** NZD, AUD, FJD, USD, GBP and EUR, as your Windcave account allows.

**What you enter when connecting:** your **REST API username** and **REST API key** from Windcave. Use the UAT (test) pair in **Test** mode. If you only have Payline logins, ask Windcave support for a REST API user.

**Notifications:** Windcave's Fail Proof Result Notification is set on every payment, so there's nothing to add in Windcave. Tourtify checks each payment with Windcave before anything counts.

**Refunds:** full and partial, from Tourtify. Each refund carries its own request ID, so a refund resent after a network error is never made twice.

## ABA PayWay

**Who it suits:** tour businesses in Cambodia with an ABA Bank PayWay merchant profile.

**What it accepts:** cards, ABA PAY, KHQR (any Cambodian banking app), Alipay, WeChat Pay and Google Pay, as switched on for your profile, on PayWay's checkout.

**Currencies:** USD and KHR.

**What you enter when connecting:** the **Merchant ID**, **API key** and **RSA public key** ABA Bank emails you. Paste the whole RSA key, including the BEGIN and END lines. In **Test** mode, use the sandbox details you get after registering at sandbox.payway.com.kh.

**Notifications:** PayWay is told the notification address on every payment, so there's nothing to set up. Tourtify checks each payment with PayWay before anything counts.

**Refunds:** full and partial, from Tourtify, within 30 days of the payment. ABA PAY and KHQR refunds are immediate; card, Alipay and WeChat Pay refunds follow your agreement with ABA Bank. Refunds need the refund feature switched on for your PayWay profile.

## VNPAY

**Who it suits:** tour businesses in Vietnam with a VNPAY merchant account.

**What it accepts:** VNPAY-QR (scanned with almost any Vietnamese banking app), domestic ATM cards and bank accounts (NAPAS), and Visa, Mastercard and JCB, as switched on for your terminal, on VNPAY's payment page.

**Currencies:** VND only.

**What you enter when connecting:** the **Terminal ID** (vnp_TmnCode) and **Hash secret** (vnp_HashSecret) VNPAY emails you. In **Test** mode, use the sandbox details you get after registering at sandbox.vnpayment.vn.

**Notifications (IPN):** copy the **Webhook URL** from the VNPAY plugin's settings and send it to VNPAY to set as your terminal's IPN URL. VNPAY needs it before your account goes live. Until it's set, payments are still confirmed when travellers come back to your website, and by asking VNPAY.

**Refunds:** full and partial, from Tourtify. VNPAY's sandbox doesn't make refunds unless VNPAY switches them on for your test terminal.

## Saved cards

None of these providers support saved cards for automatic balance payments in Tourtify. Travellers pay balances from the reminder link.

## Good to know

- Webhooks only trigger a check: every payment is confirmed with the provider before the booking is confirmed.
- Turning a plugin off means travellers can't pay with it. Your connected account is kept.
- Only the business owner can connect or change payment accounts.

## Related

- [Payment providers](./payment-providers)
- [Currency switcher](./currency-switcher)
- [Payments](/bookings/payments)
- [Refunds and cancellations](/bookings/refunds-and-cancellations)
