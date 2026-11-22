---
title: Fleet maintenance for tour vehicles and boats – services, fuel and odometer
description: Track odometer, fuel and services for every tour vehicle and boat from drivers' phones, with emails before a service is due and cost per km per vehicle.
---

# Fleet maintenance <Badge type="tip" text="Growth+" />

A jeep that misses its service breaks down on a mountain road with a full group on board. Fleet maintenance keeps every vehicle and boat road-ready. Drivers log the odometer and fuel from their phone, you log services with the garage's invoice, and each service schedule, such as "oil change every 10,000 km or 6 months", shows when it's due. You're emailed when a service is due soon or overdue, and can block the vehicle for its service day so nobody books it.

::: info At a glance
- **Plan:** Growth and Scale
- **Category:** Operations
- **Requires:** [Resources & tasks](./resources-and-scheduling) (your vehicles and boats are resources there)
- **Where:** Console › Plugins › Fleet maintenance, and Operations › Resources & tasks › Fleet
:::

## How it works

**What your team sees**

**Operations › Resources & tasks › Fleet** lists your vehicles and boats with their last reading, next service and status: **OK**, **Due soon**, **Overdue** or **No schedule**. At the top: **Services overdue**, **Services due soon** and **Fuel this month**. Each vehicle shows its **Cost per unit** (per km, mile or engine hour).

Open a vehicle for its **Vehicle log**: **Schedules**, **Fuel**, **Services** and **Readings**.

**What drivers do**

From their phone, drivers select **Add reading** to enter what the odometer (or engine-hour meter) shows, and **Add fuel** with the amount, the fuel station and a photo of the receipt. With [Income & expenses](./income-and-expenses) on, they can tick **Also record it as an expense** so it goes for approval with the receipt.

**When a service comes due**

A service schedule is due by distance (or engine hours), by months, or both, whichever comes first. Once a day, everyone who manages the fleet gets one email listing services that became due soon or overdue. Select **Block for service** to block the vehicle for the service day in your schedule, then **Log service** when it's done.

## How to set up fleet maintenance

1. Switch on [Resources & tasks](./resources-and-scheduling) and add your vehicles and boats as resources.
2. Go to **Console › Plugins**, find **Fleet maintenance** and flip its switch on.
3. Select **Configure** to choose kilometres or miles, litres or gallons, and when services count as due soon. Select **Save**.
4. Go to **Operations › Resources & tasks › Fleet**. For each vehicle, choose what **The meter counts** (**Odometer** or **Engine hours**) and add its current reading.
5. Select **Add service schedule** for each regular service, for example "Oil change" every 10,000 km or 6 months, with when it was **Last done**.
6. Give drivers permission to log fleet entries in [Team and roles](/account/team-and-roles).

## Log a service

1. Open the vehicle and select **Log service**.
2. Tick **Which scheduled services were done**, and describe **What was done** (for example "Oil change and filters").
3. Add the **Cost**, the **Garage** (pick one from your suppliers or type a name), notes and the **Invoice or report**.
4. Select **Save service**. The schedule starts counting again from this service.

## Settings

Open them with **Fleet settings** at the top of **Operations › Fleet** (or from **Plugins**).

| Setting | What it does | Default |
|---|---|---|
| Distance in | **Kilometres** or **Miles**, for odometers and distance-based services. Boats and machines can count engine hours instead. | Kilometres |
| Fuel in | **Litres** or **Gallons**. | Litres |
| Due soon this many days before | A service by date shows as due soon, and you're emailed, this many days before its date (1–120). | 14 days |
| Due soon in the last part of the distance | For a service every 10,000 km, 10% means due soon from 1,000 km before (1–50%). | 10% |

## Tips

- Add a yearly inspection or permit renewal as a schedule by months only.
- Keep vehicle insurance and registration papers in the [Document library](./document-library), linked to the vehicle, for expiry reminders.
- Use **Export CSV** at the end of the month for fuel and service costs per vehicle.
- Compare cost per km across vehicles to see which ones are getting expensive to run.

## Frequently asked questions

### Can I track boats and machines without an odometer?

Yes. Set **The meter counts** to **Engine hours** and set services by hours, months or both.

### Who gets the service reminder emails?

Everyone with permission to manage the fleet, once a day, in their own console language. Each service is emailed once when it becomes due soon and once when overdue.

### Can drivers log fuel without seeing costs and settings?

Yes. Team members can be allowed to log readings and fuel only, without managing schedules.

### Does blocking a vehicle stop it being assigned?

Yes. **Block for service** blocks the vehicle for the days you choose, with an optional reason, so it isn't assigned to a departure.

### Is fuel counted as an expense?

Only if the driver ticks **Also record it as an expense** (with Income & expenses on). It then goes to Expenses as fuel, with the receipt, for approval.

## Related

- [Resources & tasks](./resources-and-scheduling)
- [Income & expenses](./income-and-expenses)
- [Document library](./document-library)
- [Suppliers & contracts](./suppliers)
- [Team pay](./team-pay)
