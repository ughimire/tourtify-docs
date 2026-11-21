---
title: Payments in Europe and North America (Mollie, Square, Revolut, Authorize.Net, Cybersource)
description: Take card, wallet and local payments through Mollie, Square, Revolut Business, Authorize.Net or Cybersource, paid into your own account, refunds included.
---

# Payments in Europe and North America <Badge type="info" text="All plans" />

Mollie offers the local payment methods European travellers expect, such as iDEAL and Bancontact. Square and Revolut Business take cards and wallets through their own checkout pages. Authorize.Net and Cybersource connect the card merchant account you may already have with your bank. All of them pay into your own account. Stripe, built in, also covers these regions: see [Payments](/bookings/payments).

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Mollie, Square, Revolut Business, Authorize.Net or Cybersource, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find the provider (**Mollie**, **Square**, **Revolut Business**, **Authorize.Net** or **Cybersource**) and flip its switch on.
3. Then connect it in **Settings › Payments & tax › Payments**: choose **Add a provider**, pick it, choose a **Mode**, paste the keys and choose **Check and connect**.

See [Payment providers](./payment-providers#how-to-connect-a-provider) for the common steps.

## Mollie

**What it accepts:** cards, iDEAL, Bancontact, SEPA, Klarna and other European payment methods switched on in your Mollie account.

**Currencies:** EUR, GBP, USD, CHF, SEK, NOK, DKK, PLN, CZK, HUF, RON, AED, ISK, AUD, CAD, NZD, HKD, SGD, JPY and ZAR. Mollie appears at checkout only for tours priced in one of these.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **API key** | Mollie Dashboard › Developers › API keys (test_… or live_…). |

**Webhook:** set on every payment automatically, so there is nothing to add in Mollie. The plugin's drawer shows the **Webhook URL** for reference. Mollie only sends a payment id; Tourtify fetches the payment with your key before anything counts.

**Refunds:** made from Tourtify, and refunds made in the Mollie dashboard show up on your bookings.

**Bank transfers:** if a traveller picks bank transfer on Mollie's page, the seats stay held while the money is on its way (Mollie waits up to 12 days), and the booking confirms when it arrives.

**Chargebacks:** a chargeback Mollie reports appears under Disputes on the booking, recorded as lost because Mollie has already taken the money back. Contest it with Mollie support.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Square

**What it accepts:** cards, Apple Pay, Google Pay and Cash App Pay through Square checkout links. ACH bank payments are turned off on these links: they can be reversed for up to 60 days after a booking is confirmed.

**Currencies:** USD, CAD, GBP, EUR, AUD and JPY, and only in your Square location's own currency.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Access token** | Square Developer › your application › Credentials (Sandbox or Production access token). |
| **Location ID** | Square Developer › Locations: the location payments are taken for. Its currency must match your prices. |

Tourtify checks both with Square before saving. It refuses an application ID or secret pasted as the token, a token for the other mode, and a location that is inactive or can't take card payments yet.

**Webhook**

1. In the Square Developer Dashboard › your application › Webhooks › Add subscription, paste the **Webhook URL** shown in Tourtify.
2. Tick the events listed: payment.updated, refund.updated, dispute.created and dispute.state.updated. Save.
3. Copy the signature key into **Webhook signature key** in Tourtify and choose **Save webhook**.

With the webhook in place, payments confirm instantly and refunds and disputes made in Square show up on your bookings.

**Refunds:** made from Tourtify.

**Saved cards:** not supported.

## Revolut Business

**What it accepts:** cards, Apple Pay, Google Pay and Revolut Pay, on Revolut's hosted payment page.

**Countries and currencies:** the UK, Europe and the US; GBP, EUR, USD, AED, AUD, CAD, CHF, CZK, DKK, HKD, HUF, ILS, ISK, JPY, MXN, NOK, NZD, PLN, QAR, RON, SAR, SEK, SGD, THB, TRY and ZAR. Revolut appears at checkout only for tours priced in one of these.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret API key** | Revolut Business › Merchant › API › Production API key. For test mode, use the Sandbox key from sandbox-business.revolut.com. |

**Webhook:** set up for you when you connect your key. Tourtify registers it with Revolut for completed, authorised, cancelled and failed orders, and for chargebacks, and saves the signing secret. Only if that didn't work: create a webhook for the **Webhook URL** shown in the plugin's drawer with the events listed there, and paste its signing secret (wsk_…) into **Webhook signing secret**.

**Unpaid payment pages** end when the seats you hold for checkout are released, so a traveller can't pay for seats that went back on sale.

**Refunds:** made from Tourtify.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Authorize.Net

**What it accepts:** cards, on Authorize.Net's secure hosted payment page.

**Countries and currencies:** merchant accounts in the US and Canada; USD, CAD, GBP, EUR, AUD or NZD. Charge only in the currency your Authorize.Net account settles in.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **API login ID** | Merchant Interface › Account › Settings › API Credentials & Keys. |
| **Transaction key** | The same page › New Transaction Key. For test mode, use a sandbox account from developer.authorize.net. |

**Webhook:** Authorize.Net doesn't send the result back when the traveller returns, so add the webhook to confirm payments instantly:

1. In the Merchant Interface › Account › Webhooks › Add Endpoint, paste the **Webhook URL** shown in Tourtify and tick the payment events listed in the plugin's drawer (payment captured, fraud approved and fraud declined).
2. In Account › Settings › API Credentials & Keys › New Signature Key, create a signature key.
3. Paste it into **Signature key** in Tourtify and select **Save**.

**Checkout time:** Authorize.Net's payment form is valid for a short time, so the payment page stays open for about 12 minutes. If it runs out, the traveller starts checkout again.

**Refunds:** card payments are refunded from Tourtify. A payment that hasn't settled yet (usually until the next day) can only be refunded in full; refund part of it once it has settled. Other payment types are refunded in the Merchant Interface: then choose **I refunded it in the provider's dashboard** on the booking.

**Saved cards:** not supported.

## Cybersource

**What it accepts:** Visa, Mastercard, Amex and other cards, on Cybersource's secure payment page (Secure Acceptance Hosted Checkout). Many banks in Asia, the Middle East and elsewhere give their merchants a Cybersource account, so this is often the way to use the card acquiring you already have with your bank.

**Currencies:** whichever your Cybersource merchant account is set up to take.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Profile ID** | Business Center › Payment Configuration › Secure Acceptance Settings › your Hosted Checkout profile. |
| **Access key** | The same profile › Security › the key you created (32 characters). |
| **Secret key** | Shown once when you create that security key. |
| **Merchant ID (for refunds)** | Optional, with the two REST fields below. |
| **REST key ID** and **REST shared secret (for refunds)** | Optional. Business Center › Payment Configuration › Key Management › a REST shared secret key. |

**Webhook:** nothing to set up. Tourtify sends its address with every payment. In your Secure Acceptance profile, leave **Custom receipt page** and **Merchant POST URL** switched on.

**Refunds:** with the REST keys added, refunds are made from Tourtify. Without them, refund the traveller in the Business Center, then choose **I refunded it in the provider's dashboard** on the booking.

**Saved cards:** not supported.

## Good to know

- Square needs a location whose currency matches your tour prices. Square payments for another currency aren't offered.
- Webhooks only trigger a check: every payment is confirmed with the provider before the booking is confirmed.
- Turning the plugin off means travellers can't pay with it. Your connected account is kept.
- Only the business owner can connect or change payment accounts.

## Related

- [Payment providers](./payment-providers)
- [PayPal](./paypal)
- [Currency switcher](./currency-switcher)
- [Payments](/bookings/payments)
- [Refunds and cancellations](/bookings/refunds-and-cancellations)
