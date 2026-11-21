---
title: Payments in Latin America (Mercado Pago and Getnet)
description: Take cards, Pix, boleto, OXXO, PSE and cash vouchers through Mercado Pago or Getnet, paid into your own account, with seats held while a voucher is paid.
---

# Payments in Latin America <Badge type="info" text="All plans" />

Mercado Pago lets travellers in Brazil, Mexico, Argentina, Colombia, Chile, Peru and Uruguay pay the way they're used to, including cash vouchers paid at a shop or bank after checkout. Getnet (Santander) takes cards, Pix and local methods in Argentina, Brazil, Chile, Mexico and Spain. Money goes into your own provider account.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Mercado Pago or Getnet, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find **Mercado Pago** or **Getnet** and flip its switch on.
3. Then connect it in **Settings › Payments & tax › Payments**: choose **Add a provider**, pick it, choose a **Mode**, paste your keys and choose **Check and connect**.
4. Set up the webhook (below) and choose **Save webhook**.

## Mercado Pago

**What it accepts:** cards (with instalments), the Mercado Pago wallet, Pix, PSE, and cash and bank vouchers such as boleto, OXXO, Efecty, Pago Fácil, Rapipago and PagoEfectivo.

**Currencies:** ARS, BRL, CLP, COP, MXN, PEN and UYU. Mercado Pago appears at checkout only for tours priced in one of these.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Access token** | Mercado Pago › Your integrations › your app › Production credentials (APP_USR-…), or Test credentials (TEST-… or a test user's APP_USR-…). |

**Webhook**

Mercado Pago is told the webhook URL on every payment. Add it under Webhooks too, so payments confirm instantly and refunds made in Mercado Pago show up on bookings:

1. In Mercado Pago › Your integrations › your app › Webhooks, paste the **Webhook URL** shown in Tourtify.
2. Tick **Payments** and save.
3. Copy the secret signature into **Webhook secret signature** in Tourtify and choose **Save webhook**.

**Refunds:** made from Tourtify. Refunds made in Mercado Pago are added to the booking once.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Getnet

**What it accepts:** cards, Pix and the local payment methods switched on in your Getnet Web Checkout, such as boleto in Brazil and Multibanco.

**Countries and currencies:** Argentina, Brazil, Chile, Mexico and Spain; ARS, BRL, CLP, MXN and EUR, as your Getnet account allows.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Client ID** | From Getnet when your Web Checkout is set up. The homologation (test) environment has a different pair. |
| **Client secret** | Issued with the client ID. |

**Webhook (required):** Getnet confirms payments only through its notifications, so set this up before you take bookings.

1. In your Getnet Web Checkout technical configuration, set the callback URL to the **Webhook URL** shown in Tourtify.
2. Choose a user and password for its notifications.
3. Enter the same values in **Webhook user** and **Webhook password** in the Getnet plugin's drawer and select **Save**.

Each notification only triggers a check: Tourtify reads the payment from Getnet before the booking is confirmed.

**Pix, boleto and Multibanco** are paid after checkout. The seats stay held until Getnet reports the payment, then the booking confirms.

**Refunds:** made in your Getnet portal. Refund the traveller there, then choose **I refunded it in the provider's dashboard** on the booking.

**Saved cards:** not supported.

## Seats held while a voucher is paid

With a Mercado Pago voucher such as boleto or OXXO, the traveller finishes checkout first and pays at a shop or bank afterwards. Tourtify keeps their seats while the voucher is open and confirms the booking when Mercado Pago reports the money.

- A voucher is valid for up to 3 days, and never later than the day before the trip.
- When there isn't enough time for a voucher to be paid and clear before the trip, vouchers are left out and only instant methods are offered.
- If the voucher runs out or is cancelled with nothing paid, the seats go back on sale.

## Good to know

- Mercado Pago sometimes reviews a payment before approving it. The booking waits while it does; Mercado Pago usually decides within two days.
- Mercado Pago only calls public https addresses, so webhooks don't reach a local test server.
- Turning a plugin off means travellers can't pay with it. Your connected account is kept.
- Only the business owner can connect or change payment accounts.

## Related

- [Payment providers](./payment-providers)
- [Currency switcher](./currency-switcher)
- [Payments](/bookings/payments)
- [Checkout](/bookings/checkout)
