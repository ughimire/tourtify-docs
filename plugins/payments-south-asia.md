---
title: Payments in South Asia
description: Take Himalayan Bank card payments (NPR and USD), plus NPS, eSewa and Fonepay in Nepali rupees, and find Khalti and Razorpay for Nepal and India.
---

# Payments in South Asia <Badge type="info" text="All plans" />

These providers let travellers pay a business in Nepal: foreign Visa and Mastercard cards through Himalayan Bank, and Nepali wallets, bank apps and cards through NPS, eSewa and Fonepay. Money goes straight into your own merchant account. For Nepal see also [Khalti](./khalti); for India see [Razorpay](./razorpay).

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Himalayan Bank, Nepal Payment Solution (NPS), eSewa or Fonepay, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find **Himalayan Bank**, **Nepal Payment Solution (NPS)**, **eSewa** or **Fonepay** and flip its switch on.
3. Then connect it in **Settings › Payments & tax › Payments**: choose **Add a provider**, pick it, choose a **Mode**, paste the keys and choose **Check and connect**.

See [Payment providers](./payment-providers#how-to-connect-a-provider) for the common steps.

## Himalayan Bank

**What it accepts:** Visa and Mastercard cards from anywhere in the world (with 3-D Secure), paid into your Himalayan Bank merchant account. This is the way for a Nepali business to take foreign cards, since Stripe and PayPal don't pay out in Nepal.

**Currency:** NPR and USD. Himalayan Bank appears at checkout only for tours priced in one of them.

**Keys:** ask Himalayan Bank for an e-commerce merchant account (it runs on 2C2P PACO). You generate two RSA key pairs and register their public halves with HBL; HBL sends its own two public keys back.

| Key | Where to find it |
|---|---|
| **Office ID** | Your merchant ID at Himalayan Bank. |
| **API key** | The access token HBL gives you with the Office ID. |
| **Encryption key ID** | The 32-character ID of HBL's encryption key. |
| **Your signing private key** / **Your decryption private key** | The private halves of the two key pairs you registered with HBL. Paste the whole key; the BEGIN and END lines are optional. |
| **HBL encryption public key** / **HBL signing public key** | From HBL. |

**How payments are confirmed:** every request to HBL is signed and encrypted, and every answer is decrypted and its signature checked. When the traveller returns (and again later, in case they closed the page), Tourtify asks HBL's transaction inquiry whether the payment went through. There is no webhook to set up.

**Refunds:** made from the booking and sent straight to HBL. HBL allows one refund per payment; if it refuses, refund the traveller from your HBL merchant portal and choose **I refunded it in the provider's dashboard**.

## Nepal Payment Solution (NPS)

**What it accepts:** whatever your NPS OnePG account offers: card checkout through Nepali banks, mobile banking and wallets. The traveller picks on the NPS page.

**Currency:** NPR only.

| Key | Where to find it |
|---|---|
| **Merchant ID** / **Merchant name** | From NPS when your OnePG merchant account is set up. |
| **API username** / **API password** | Your OnePG API login. |
| **Secret key** | For signing requests (a separate one for the sandbox). |

The keys are checked with NPS when you connect. NPS also asks for a notification URL during setup; Tourtify doesn't need it, because every payment is confirmed with NPS's transaction status check (amount included) when the traveller returns and again later.

**Refunds:** made through your NPS merchant portal. Refund the traveller there, then choose **I refunded it in the provider's dashboard** on the booking.

## eSewa

**What it accepts:** the eSewa wallet and bank accounts linked to it.

**Currency:** NPR only. eSewa appears at checkout only for tours priced in NPR. If your website sells in another currency, add NPR with the [Currency switcher](./currency-switcher) and give your tours an NPR price.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Merchant (product) code** | From eSewa when your merchant account is approved. For Test mode, use EPAYTEST. |
| **Secret key** | From eSewa with your merchant code. For Test mode, use eSewa's published UAT secret (shown in the field's help). |

**Test and live:** Test mode uses eSewa's UAT environment (rc-epay.esewa.com.np) and travellers can't pay for real. Live takes real payments on esewa.com.np.

**How payments are confirmed:** the traveller is sent to eSewa with a signed form. When they return, Tourtify checks eSewa's signature and confirms the payment with eSewa's transaction status API, and checks again every few minutes in case they don't come back. There is no webhook to set up. An unpaid eSewa checkout expires after 30 minutes, so the traveller can try again.

**Refunds:** made in your eSewa merchant portal, not from Tourtify. Refund the traveller there, then on the booking record the refund and choose **I refunded it in the provider's dashboard**.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Fonepay

**What it accepts:** mobile banking apps, wallets and cards through Fonepay.

**Currency:** NPR only. Fonepay appears at checkout only for tours priced in NPR.

Fonepay has two setups. Choose one under **Setup** when you connect it in **Settings › Payments & tax › Payments**.

### New setup: Checkout by Fonepay

Travellers pay on a payment page with "Checkout by Fonepay": on a computer they scan a QR with their mobile banking app or wallet; on a phone they pick their bank from a searchable list and its app opens with the payment ready to approve. The page updates by itself when the payment arrives.

1. Choose **New setup**, then **Create key**. Tourtify keeps the private key, encrypted, and shows your **public key**.
2. Copy the public key and send it to Fonepay with your request for Checkout by Fonepay (Fonepay checks every payment request against it).
3. Fonepay sends you a **username**, a **password** and your 16-digit **terminal ID**. Enter them and choose **Check and connect**.
4. For live payments, choose **Live**, enter the live username, password and terminal ID, and the live **API address** Fonepay sent with them.

| Key | Where it comes from |
| --- | --- |
| **Your key** | Created in Tourtify. Send its public key to Fonepay. If you create a new key, Fonepay must register the new public key before payments work again. |
| **Username**, **Password** | From Fonepay, for the Checkout by Fonepay API. |
| **Terminal ID** | The 16-digit terminal ID of your Fonepay merchant account. Spaces and dashes are removed for you. |
| **API address (live)** | From Fonepay with your live login. Leave empty in test mode. |

**Two websites on one Fonepay account.** Both websites must sign with the same key, and Fonepay keeps one public key for the account. On the website where the key was created, the owner chooses **Download private key** (it asks for their password, and the download is recorded in the activity log). On the other website, choose **I have my own private key**, paste the file's text, and enter the same username, password and terminal ID. The same public key then shows on both. Keep the file safe and never send it to anyone: Fonepay only needs the public key. Only the owner of the business sees this option. Don't choose **Create a new key** on either website afterwards, or that website stops matching the key Fonepay has.

**Check and connect** signs in to Fonepay with your key and asks it about the terminal ID, so a wrong username, password, key or terminal ID is told here and not on a traveller's first payment. If Fonepay can't be reached, nothing is saved and you can try again.

**How payments are confirmed:** with Fonepay's status API, by the payment's reference, while the traveller is on the payment page and afterwards on a schedule. A traveller who pays and closes the page is confirmed all the same. There is no webhook to set up.

### Old setup: web payment

Travellers pay on Fonepay's own page and come back to your website.

| Key | Where it comes from |
| --- | --- |
| **Merchant code (PID)** | From Fonepay when your web payment merchant account is set up. |
| **Secret key** | Fonepay sends it with your merchant code (a separate one for the test environment). |
| **Verification API username and password (optional)** | Ask Fonepay for transaction verification access. With it, a payment made in the banking app is confirmed even if the traveller never comes back to your website. |

**Test and live:** Test mode uses dev-clientapi.fonepay.com and travellers can't pay for real. Live uses clientapi.fonepay.com.

**How payments are confirmed:** when the traveller returns from Fonepay, Tourtify checks its signature and confirms the payment with Fonepay's verification API. There is no webhook to set up. Without the optional verification login, a traveller who closes the tab after paying leaves the payment pending: check it in your Fonepay portal and record it on the booking.

Changing from the old setup to the new one connects a new Fonepay account: earlier payments stay on the account that took them.

**Refunds:** made through your Fonepay merchant portal or bank. Refund the traveller there, then choose **I refunded it in the provider's dashboard** on the booking.

**Saved cards:** not supported.

::: warning Old setup: closed tabs can stay pending
In the old setup without the verification login, Fonepay can only be asked about a payment once the traveller has come back to your website. If they close the tab after paying, the payment stays pending: check it in your Fonepay portal and record it on the booking. The new setup doesn't have this limit.
:::

## Good to know

- Recording a refund in Tourtify doesn't move any money. Always make the refund in NPS, eSewa or Fonepay first.
- Turning the plugin off means travellers can't pay with it. Your connected account is kept.
- Only the business owner can connect or change payment accounts.
- Tourtify takes 0% commission. The provider's own fees apply.

## Related

- [Payment providers](./payment-providers)
- [Khalti](./khalti)
- [Razorpay](./razorpay)
- [Currency switcher](./currency-switcher)
- [Payments](/bookings/payments)
