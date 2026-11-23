---
title: Payments in Europe and North America (Mollie, Viva.com, Redsys, Nexi, Square, Revolut, Authorize.Net, Cybersource)
description: Take card, wallet and local payments through Mollie, Viva.com, Redsys, Nexi XPay, Square, Revolut Business, Authorize.Net or Cybersource, paid into your own account, refunds included.
---

# Payments in Europe and North America <Badge type="info" text="All plans" />

Mollie and Viva.com offer the local payment methods European travellers expect, such as iDEAL, Bancontact, BLIK, MB WAY and IRIS. Redsys connects the virtual terminal (TPV Virtual) Spanish banks give their businesses, with Bizum, and Nexi XPay the terminal most Italian businesses have. Square and Revolut Business take cards and wallets through their own checkout pages. Authorize.Net and Cybersource connect the card merchant account you may already have with your bank. All of them pay into your own account. Stripe, built in, also covers these regions: see [Payments](/bookings/payments).

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Mollie, Viva.com, Redsys, Nexi XPay, Square, Revolut Business, Authorize.Net or Cybersource, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find the provider (**Mollie**, **Viva.com**, **Redsys**, **Nexi XPay**, **Square**, **Revolut Business**, **Authorize.Net** or **Cybersource**) and flip its switch on.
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

## Viva.com

**Who it suits:** tour and activity businesses with a Viva.com account, common in Greece, Cyprus, Croatia, Portugal, Italy and Spain, and available across the EU and UK.

**What it accepts:** cards, Apple Pay, Google Pay, PayPal, Klarna, iDEAL, Bancontact, BLIK, MB WAY, Multibanco, IRIS and the other methods switched on in your Viva account, on Viva's Smart Checkout page.

**Currencies:** EUR, GBP, PLN, RON, CZK, HUF, SEK and DKK. A currency other than your Viva account's own needs Viva's multicurrency to be switched on (cards and wallets only). Viva appears at checkout only for tours priced in one of these.

**What you enter when connecting**

| Field | Where to find it in Viva's Self Care |
|---|---|
| **Merchant ID** and **API Key** | Settings › API Access › Access Credentials. Used to check payments and to refund. |
| **Smart Checkout client ID** and **client secret** | Settings › API Access › Smart Checkout Credentials. Used to open the payment page. |
| **Payment source code** | Sales › Online payments › Websites / apps: the 4-digit code of your website's payment source. |

Use your Viva demo account's credentials in **Test** mode and your live account's in **Live** mode. Tourtify checks both sets with Viva before connecting.

**Set up the payment source:** Viva sends travellers back to the payment source's fixed addresses. Open the plugin's drawer, copy the **domain**, **Success URL** and **Failure URL** it shows, and paste them into your payment source in Viva. Tourtify finds the payment from the order code Viva adds and confirms it with Viva.

**Webhook:** in Settings › API Access › Webhooks, add the plugin's **Webhook URL** for **Transaction Payment Created** and **Transaction Failed**. Viva checks the URL first, and Tourtify answers with your account's verification key. Viva's notifications aren't signed, so they only start a check: Tourtify reads the payment from Viva before anything counts.

**Slower methods:** if a traveller picks Multibanco or a bank payment, the seats stay held while the money is on its way, and the booking confirms when Viva reports it paid.

**Refunds:** full and partial, from Tourtify. Viva cancels a payment made today and refunds an older one. Refunds made in Viva's own dashboard aren't brought into Tourtify, so make them from the booking.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Redsys

**Who it suits:** businesses in Spain with a virtual terminal (TPV Virtual) from their bank, such as Santander, CaixaBank, BBVA or Sabadell.

**What it accepts:** cards and Bizum, and any other method your bank switched on for the terminal, on Redsys' secure payment page.

**Currencies:** EUR, and USD, GBP, CHF or JPY if your bank set the terminal up for them.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Merchant code (FUC)** | The 9-digit code your bank gave you. |
| **Terminal** | Usually 1. |
| **Signing key** | Redsys Administration Portal › Consulta datos del Comercio › the key icon next to the terminal. |

Use your bank's test terminal and key in **Test** mode. Tourtify checks the code, terminal and key with a signed request before connecting.

**Notifications:** Redsys is told the notification address on every payment and signs its result with your key, so there's nothing to set up. A payment counts only once Tourtify has checked that signature.

**Refunds:** full and partial, from Tourtify.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Nexi XPay

**Who it suits:** businesses in Italy with a Nexi XPay e-commerce terminal.

**What it accepts:** cards, Apple Pay, Google Pay, PayPal, Bancomat Pay and MyBank, as switched on for your terminal, on Nexi's secure payment page.

**Currencies:** EUR.

**What you enter when connecting:** your **API key** from the XPay back office (Business › APIs and Plugins). For **Test** mode, use a sandbox key from Nexi's developer test area.

**Notifications:** Nexi is told the notification address on every payment and includes a token only that payment knows, so there's nothing to set up. Tourtify still checks each payment with Nexi before anything counts.

**Bank payments:** a MyBank payment that is still pending keeps the seats held until it clears.

**Refunds:** full and partial, from Tourtify. Each refund carries its own key, so a refund resent after a network error is never made twice.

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
