---
title: Income & expenses for travel agencies – sales, cash book and team expenses
description: Record ticket, vehicle, hotel and permit sales with cost or commission, keep cash and bank accounts, and see money in, out and left each month.
---

# Income & expenses <Badge type="info" text="All plans" />

Most travel businesses sell more than trips: air and bus tickets, jeeps with a driver, hotel rooms, trekking permits, visas, insurance, currency exchange. Income & expenses keeps all of that money in one place, next to your trip bookings, so you no longer need a second notebook or spreadsheet. Record each sale with its cost or commission and print a receipt, see who owes you and what you owe suppliers, keep your cash, bank and wallet accounts, and let your team send expenses with a photo of the receipt.

It's written in plain words for owners, not accountants: **Money in**, **Money out**, **Who owes you**, **What you owe** and **Accounts**. Your accountant still gets clean CSV and Tally files.

::: info At a glance
- **Plan:** Starter, Growth and Scale
- **Category:** Accounting
- **Where:** Console › Plugins › Income & expenses, and Finance › Income & expenses
:::

## What's included

Finance › Income & expenses has these tabs. Each person sees only the tabs their role allows.

| Tab | What it's for |
|---|---|
| **Overview** | This month against last: money in (trip bookings, service sales and other income), money out and what's left; each account's balance; who owes you and what you owe; regular payments coming up. |
| **Sales** | Sales of tickets, vehicles, hotels, permits and other services, with payments from the customer, payments to the supplier and printed receipts. |
| **Money book** | Every movement in each account with its running balance, including trip booking payments, and transfers between accounts. |
| **Expenses** | Your team's expenses with receipts and approvals, cash floats, company expenses and regular payments such as rent. |
| **Reports** | Profit and loss by month, sales by service with margin, and who owes what for how long. |
| **Accounts** | Your cash, bank and wallet accounts with opening balances. |

A card on your dashboard shows this month's money in, out and left, and who owes you.

## How it works

**Two ways a service is sold.** Each sale is one of these, and Tourtify counts it correctly:

- **Resale:** you buy and resell, such as a jeep you hire and charge more for. Your income is the selling price; your cost is what you pay the supplier.
- **Commission:** you sell someone else's product, such as an airline ticket. The fare passes through to the airline; only your commission and service fee are income.

The form picks the usual choice for each service (air ticket: commission; vehicle hire: resale), and you can change it.

**Trip bookings are read, never copied.** Payments, refunds and payouts on your trip bookings show in the Overview and Money book automatically, in the account they belong to (cash in your cash account, bank transfers in your bank account, online payments in an automatic **Online payments** account). Nothing is counted twice. A service sale can be attached to a trip booking, such as an airport pickup for a trekker, but stays its own sale.

**Every amount keeps its currency.** Totals and reports are per currency: amounts in different currencies are never added together.

## How to set up Income & expenses

1. Go to **Console › Plugins**, find **Income & expenses** and flip its switch on.
2. Select **Configure** to set the services you sell, your sales tax and your expense categories (below). Select **Save**.
3. Go to **Finance › Income & expenses › Accounts** and use **Add account** for each one: the cash box, each bank account and each wallet, with the balance on the day you start.
4. Under **Where trip booking payments go**, check which account each kind of booking payment lands in.
5. Record your first sale from **Sales**, or with **Record a sale** on the Overview.

## Record a sale

1. Go to **Sales** and select **Record a sale**.
2. Choose the service (for example **Air ticket (domestic)** or **Vehicle hire**), the customer, and what was sold.
3. Enter the price, and the cost (resale) or the fare, commission and service fee (commission). The tax rate from your settings is filled in.
4. Optionally attach a trip booking, the supplier, and a file such as a ticket or visa scan.
5. Save. Then use **Take payment** when the customer pays (part payments are fine), **Pay supplier** when you pay the supplier, and **Email receipt** or print the receipt.

Receipts are PDFs on your letterhead, in the customer's language. With [Invoices & e-invoicing](./invoices) on, service sales also get numbered tax invoices in the same series as your bookings. For a commission sale, the invoice covers only your own service fee and its tax, and the fare paid on the customer's behalf is printed as a note.

On a trip booking's page, **Services sold** lists the sales attached to it, with **Record a sale for this booking**.

## Team expenses and cash floats

- Guides and staff send what they spend with **Add expense** and a photo of the receipt, taken straight from their phone.
- Each expense is **Waiting for approval**, **Approved**, **Not approved** or **Paid back**. Managers **Approve**, **Reject** or **Mark as paid back**.
- Link an expense to a departure to see what each trip really cost.
- **Give a float** hands a guide cash for a trip. Expenses paid from it are taken off; **Settle the float** when they're back, with what's left to return or to pay back.
- Choose **Cash taken from** (people who manage money) and the float's cash leaves that account the day it's given. At settlement, what comes back goes into the same account and an overspend paid to the guide comes out of it. A float only moves your own cash: what counts as money out is the expenses paid from it, so nothing is counted twice.
- **Regular payments** record rent, salaries or subscriptions weekly, monthly or yearly from an account, with skip and pause.

## Reports and exports

- **Profit and loss by month** for up to 24 months, compared with the period before. Trip bookings, other income and expenses count when the money moved; service sales count on the day they were sold.
- **Sales by service type** with profit and margin.
- **Who owes what, and for how long:** customers, suppliers and team pay-backs in 0–30, 31–60, 61–90 and 90+ days.
- **Files:** CSV for the money book and each report, and the money book as a Tally day book.

With [Accounting sync](./accounting-sync) on, service sales, payments, other income and money out are also sent to Xero, QuickBooks, Zoho Books, Sage or MYOB.

## Settings

**Sales**

| Setting | What it does | Default |
|---|---|---|
| Services you sell | One per line. Empty uses: Air ticket (domestic), Air ticket (international), Bus ticket, Vehicle hire, Taxi or transfer, Hotel booking, Trekking permit or TIMS, Visa service, Travel insurance, Guide or porter hire, Activity, Currency exchange, Equipment rental, Other service. | The list above |
| Tax on your sales (%) | Filled in on every new sale, for example 13 for VAT in Nepal. You can change it on each sale. Empty if you don't charge tax. | Empty |
| Name of the tax on receipts | For example VAT or GST. Empty prints "Tax". | Empty |

**Money in**

| Setting | What it does | Default |
|---|---|---|
| Other income categories | One per line. Empty uses: Commission from partners, Rent, Interest, Refund received, Other income. | The list above |

**Expenses**

| Setting | What it does | Default |
|---|---|---|
| Expense categories | One per line. Empty uses: Fuel, Park & entry fees, Meals, Accommodation, Transport, Tips, Equipment, Office, Other. | The list above |
| A receipt is needed for every expense | When on, an expense can't be sent without a photo or PDF of the receipt. | Off |

## Who can do what

| Permission | What it allows |
|---|---|
| Send own expenses | Log your own expenses and use cash floats (guides, agents). |
| Approve expenses | Approve team expenses, give and settle floats. |
| Record sales | Record service sales and other income, take customer payments and print receipts. No account balances or Overview. |
| Manage money | Everything else: accounts and balances, money out, supplier payments, refunds, the Overview and reports. |

Set these in [Team and roles](/account/team-and-roles).

## Tips

- Start each account on a clear date, such as the first of the month, with its counted balance. Booking money before that date is part of the opening balance.
- Use **Correct the balance** when the cash box doesn't match: enter the counted amount and a reason, and the difference is recorded.
- Receipts, ticket scans and bank slips are private files: they never appear on your website.

## Frequently asked questions

### Is this full accounting software?

No. It's a clear record of the money that comes in and goes out, with profit and loss, balances and exports. For double-entry accounts, send it to your accounting software with [Accounting sync](./accounting-sync), or give your accountant the CSV or Tally files.

### Will trip bookings be counted twice?

No. Trip booking payments are read from your bookings and shown in the right account. A service sale attached to a booking is a separate sale for a separate service.

### Do I need Point of sale as well?

Only if you sell at a counter. [Point of sale](./point-of-sale) is the till: walk-in sales of today's departures and shop items, cash drawers and Z-reports. Income & expenses is the back office: services you resell, expenses, accounts and profit and loss. They share one set of books. Cash taken at the till lands in your cash account, card machine payments in **Online payments**, and shop items sold at the desk show as **Desk sales** in the Overview and in profit and loss. When a cashier takes cash out of the drawer for an expense or the bank, it is recorded here too. Sell resold tickets (bus, flights, vehicle hire) as a service sale here, not at the till, so the supplier's cost and your commission are kept.

### Are staff pay, supplier bills and agent commission included?

Yes. Money paid in other plugins comes into your books automatically, read-only, without entering it twice:

- **Team pay:** each person marked paid, and Trekking crew pay recorded on its own.
- **Suppliers:** each payment on a supplier bill. Credit notes and payments still planned in a draft pay run aren't money yet, so they wait.
- **Agents:** commission you paid out to an agent. Commission an agent kept from a booking was never your money, so it isn't counted.

Each payment goes to an account by how it was paid: cash to your cash account, a bank transfer or cheque to your bank account. They show in the money book, as money out on the Overview and as their own lines in profit and loss. People who can see the money but not everyone's pay see the team pay amounts without names. Record a supplier's invoice either in Suppliers or as an expense here, not both, or it is counted twice.

### Why is an air ticket fare not counted as my income?

When you sell a ticket on commission, the fare belongs to the airline. Only your commission and service fee are your income, so your profit and tax figures stay correct.

### Can guides add expenses from their phone?

Yes. They open **Expenses**, select **Add expense** and take a photo of the receipt. It goes to a manager for approval.

### Can I see where the online payments went?

Card and online gateway payments land in an automatic **Online payments** account in each currency. When a payout reaches your bank, it moves from there to your bank account, and the provider's fee shows as money out.

### Does it work in Nepal with VAT and CBMS?

Yes. Set the tax to 13% VAT. With Nepal tax invoicing on in [Invoices](./invoices), service sale invoices are numbered in the fiscal-year series and sent to CBMS like booking invoices.

### How is this different from Costs & profit?

[Costs & profit](./costs-and-profit) plans what each departure should cost. Income & expenses records the money that actually moved. Team expenses linked to departures show in both.

## Related

- [Costs & profit](./costs-and-profit)
- [Invoices & e-invoicing](./invoices)
- [Accounting sync](./accounting-sync)
- [Team pay](./team-pay)
- [Suppliers & contracts](./suppliers)
- [Payments](/bookings/payments)
