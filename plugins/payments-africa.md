---
title: Payments in Africa
description: Take cards, bank transfer, USSD, mobile money and M-Pesa through Paystack, Flutterwave, Pesapal, DPO Pay and Payfast, paid into your own account.
---

# Payments in Africa <Badge type="info" text="All plans" />

Paystack and Flutterwave let travellers across Africa pay with cards, mobile money, bank transfer and USSD on the provider's secure page. Pesapal, a favourite of East African safari businesses, takes cards, M-Pesa, Airtel Money and MTN MoMo. DPO Pay is used by safari, lodge and tour businesses across Africa, and Payfast by small businesses in South Africa. Money goes into your own account.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Payment providers
- **Where:** Plugins › Paystack, Flutterwave, Pesapal, DPO Pay or Payfast, and Settings › Payments & tax › Payments
:::

## Turn it on

1. Go to **Plugins** in the console.
2. Find **Paystack**, **Flutterwave**, **Pesapal**, **DPO Pay** or **Payfast** and flip its switch on.
3. Then connect it in **Settings › Payments & tax › Payments**: choose **Add a provider**, pick it, choose a **Mode**, paste your keys and choose **Check and connect**.
4. Set up the webhook (below).

See [Payment providers](./payment-providers#how-to-connect-a-provider) for the common steps.

## Paystack

**What it accepts:** cards, bank transfer, USSD, mobile money and M-Pesa.

**Countries and currencies:** Nigeria, Ghana, South Africa, Kenya and Côte d'Ivoire; NGN, GHS, ZAR, KES, XOF, EGP and USD.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret key** | Paystack Dashboard › Settings › API Keys & Webhooks (sk_test_… or sk_live_…). |

**Webhook:** in Paystack › Settings › API Keys & Webhooks, paste the **Webhook URL** shown in Tourtify as the Webhook URL. Paystack signs it with your secret key, so there is nothing else to copy.

**Refunds:** made from Tourtify.

**Saved cards:** supported. With automatic balance payments on in [Deposits](./deposits), travellers paying by card can tick **Pay the rest automatically with this card**, and Tourtify charges the balance or instalments on the due date.

## Flutterwave

**What it accepts:** cards, mobile money (M-Pesa, MTN, Airtel and others), bank transfer and USSD.

**Currencies:** NGN, GHS, KES, ZAR, UGX, TZS, RWF, ZMW, MWK, XOF, XAF, EGP, USD, EUR and GBP.

**What you enter when connecting**

| Field | Where to find it |
|---|---|
| **Secret key** | Flutterwave Dashboard › Settings › API keys (FLWSECK_TEST-… or FLWSECK-…). |

**Webhook**

1. In Flutterwave › Settings › Webhooks, paste the **Webhook URL** shown in Tourtify (it's used for payment and refund webhooks).
2. Choose a secret hash (any long random text) and save.
3. Enter the same text in **Webhook secret hash** in Tourtify and choose **Save webhook**.

**Refunds:** made from Tourtify.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Pesapal

**Who it suits:** safari, tour and activity businesses with a Pesapal account in Kenya, Uganda, Tanzania, Rwanda, Malawi or Zambia.

**What it accepts:** cards, M-Pesa, Airtel Money, MTN MoMo and the other methods on your Pesapal account, on Pesapal's payment page.

**Currencies:** KES, UGX, TZS, RWF, MWK, ZMW and USD. Pesapal appears at checkout only for tours priced in one of these.

**What you enter when connecting:** your **Consumer key** and **Consumer secret**, which Pesapal emails when your business account is opened. In **Test** mode, use the demo keys from Pesapal's developer site.

**Notifications:** Tourtify registers its address with Pesapal on the first payment, so there's nothing to add in Pesapal. Pesapal's notifications aren't signed, so Tourtify checks each payment with Pesapal before anything counts.

**Refunds:** sent from Tourtify as a refund request, which you then approve in your Pesapal account before Pesapal returns the money. Pesapal allows **one refund per payment**, and mobile money payments can only be refunded **in full**. Tourtify tells you before asking Pesapal if a refund doesn't fit these rules.

**Saved cards:** not supported. Balances are paid from the reminder link.

## DPO Pay

**Who it suits:** safari, lodge and tour businesses with a DPO Pay by Network account, in Kenya, Tanzania, Uganda, Rwanda, Zambia, Zimbabwe, Botswana, Namibia, Malawi, Ghana, Mauritius, South Africa and other African countries.

**What it accepts:** cards, M-Pesa, Airtel Money, MTN, Tigo Pesa and bank payments set up on your DPO Pay account, on DPO's payment page.

**Currencies:** USD, EUR, GBP, KES, TZS, UGX, RWF, ZMW, ZAR, BWP, NAD, MWK, GHS, NGN, XOF and MUR, as your DPO account allows.

**What you enter when connecting:** your **Company token**, which DPO Pay sends when your account is set up. DPO has no public sandbox: ask DPO Pay for a test company token to use in **Test** mode. Tourtify checks the token with DPO, and uses the first service on your account (shown after connecting) for each payment.

**Notifications:** optional. Payments are confirmed with DPO when the traveller comes back, and every few minutes after. To be told even sooner, ask DPO Pay support to send push payment notifications to the **Webhook URL** shown in the plugin's drawer. They only start a check with DPO.

**Bank payments:** a payment that is pending at the bank keeps the seats held until it clears.

**Refunds:** full and partial, from Tourtify.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Payfast

**Who it suits:** tour and activity businesses in South Africa with a Payfast account.

**What it accepts:** cards, Instant EFT, Capitec Pay, SnapScan, Zapper, Mobicred and Apple Pay, as switched on for your account, on Payfast's payment page.

**Currencies:** ZAR.

**What you enter when connecting:** your **Merchant ID**, **Merchant key** and **Passphrase**, all in Payfast's Settings › Developer Settings. If the passphrase is empty there, set one first. Use your Payfast sandbox account's details in **Test** mode.

**Notifications:** Payfast is told the notification address on every payment. Tourtify checks each notification with your passphrase and asks Payfast to confirm it before anything counts, so there's nothing to set up.

**Refunds:** full and partial, from Tourtify, on live accounts. Payfast's sandbox can't make refunds. Refunds use Payfast's API, so API access must be switched on for your account.

**Saved cards:** not supported. Balances are paid from the reminder link.

## Good to know

- Webhooks only trigger a check: every payment is confirmed with the provider before the booking is confirmed.
- Turning the plugin off means travellers can't pay with it. Your connected account is kept.
- Only the business owner can connect or change payment accounts.

## Related

- [Payment providers](./payment-providers)
- [Deposits](./deposits)
- [Currency switcher](./currency-switcher)
- [Payments](/bookings/payments)
