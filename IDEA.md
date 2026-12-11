# RideCrew

**Ride home together, pay less.** RideCrew groups people taking the same train from Manhattan to Long Island so they can share the LIRR group discount.

## The problem

- The LIRR offers group discounts, but they need 20 to 30 people.
- Commuters rarely know that many others taking their train.
- So they pay full fare, even when the train is full of people going the same way.

## The solution

Riders post the trip they want to take, and others join it. Once enough people have joined and prepaid, we buy the group ticket and one of our Group Captains brings it to the meeting point. Riders just show up.

## Focus

**Commuting home from Manhattan** (Penn Station or Grand Central) to Long Island. It happens on a regular, predictable schedule, and the more people who join, the more crews there are to choose from.

**Weekly recurring crews** are the ideal, since they give us the most time to fill and book.

## Group discount tiers

| Riders | LIRR discount |
|---|---|
| 20 to 29 | 20% |
| 30 or more | 50% |

Based on our interviews and experience. The [MTA website](https://www.mta.info/fares-tolls/lirr-metro-north/group-travel) lists a minimum of 20 but no discount amounts.

## Pricing

### 30+ riders: one flat price for Zones 4 to 10

| | Everyone pays |
|---|---|
| Rush hour (weekdays, leaving 4 to 8 p.m.) | **$10.75** |
| Off-peak | **$8.00** |

| Your zone | Rush hour solo | You save | Off-peak solo | You save |
|---|---|---|---|---|
| 4 | $13.50 | $2.75 (20%) | $10.00 | $2.00 (20%) |
| 7 (Hicksville) | $15.25 | $4.50 (30%) | $11.25 | $3.25 (29%) |
| 9 (Huntington) | $18.25 | $7.50 (41%) | $13.50 | $5.50 (41%) |
| 10 (Ronkonkoma) | $21.50 | $10.75 (50%) | $16.00 | $8.00 (50%) |

**Why $10.75:** it is what a Zone 10 seat costs us after the 50% discount, so we never lose money on a ticket. We keep about 60% of a Zone 4 rider's savings.

**What we make on a 30-person rush-hour crew,** before captain pay and card fees:

| Crew mix | Our margin |
|---|---|
| Everyone in Zone 4 | $120 |
| 10 in Zone 4, 10 in Zone 7, 5 in Zone 9, 5 in Zone 10 | about $79 |
| Everyone in Zone 10 | $0 |

**Why not charge by zone:** riders could pick a cheaper zone than the one they're going to, and it adds an extra step when joining. We're starting with the flat price and will test it.

### 20 to 29 riders: same destination zone only

Riders pay 10% less than the solo fare and we keep the other 10%. A 20% discount is too small to cover mixed zones. If a mixed-zone crew doesn't reach 30, riders are refunded.

### Booking early

Weekly recurring and early bookings get a bigger discount. Starting idea: $0.50 off.

Fares come from [Commuterlines](https://commuterlines.com/fares), an unofficial site. Check them against official MTA fares.

## Crew rules

- **One train:** each crew is built around a specific train on one LIRR line, with a set departure time.
- **One boarding station:** Penn Station or Grand Central. Everyone boards there together.
- **Sit together:** the crew sits together, and the Group Captain carries the physical ticket.
- **Get off at your own stop:** riders can leave at different stops along the crew's train.
- **No transfers away from the crew:** you can only pick a stop the crew reaches together, so nobody is stranded without a ticket.

## User flow

1. **Browse:** the homepage shows suggested crews as buttons, such as "Penn Station → Ronkonkoma line, Zones 4 to 10."
2. **Or post your own:** enter where you're going from and to, and when.
3. **Join and prepay:** enter your mobile number and email, which we check for a valid format. A progress bar shows progress toward 20 and then 30. Your payment is held.
4. **Close:** crews accept riders until a few hours before departure. A few days ahead is ideal.
5. **We buy the ticket:** we collect the payments and buy the group ticket at an LIRR ticket window.
6. **Meet and ride:** show up at the meeting point. The Group Captain has the ticket.
7. **Coordinate:** once the crew is confirmed, riders see a link to the crew's WhatsApp group. The Group Captain creates the group and adds the link. Riders tap to join, since WhatsApp doesn't let an app add people automatically. Everyone in the group can see members' phone numbers.

## Cancellations

Full refund before the crew fills, and if it never fills. Once the crew has filled, cancelling costs the rider 50% of what they paid, since the group ticket and our margin depend on everyone staying. Cancellations close 3 hours before departure.

## Group Captains

At launch, Group Captains are **people we hire**, and we absorb the cost. This keeps us in control and lets us learn what riders need.

Later, a rider can be the captain in exchange for a free trip or app credits, backed by a **reliability score**.

## Hackathon MVP

**In scope**
- Homepage with suggested crew buttons
- Post a new trip
- Join a crew, with a mock prepayment (no real money)
- Progress bar with the 20 and 30 thresholds
- Each rider's price and savings shown before joining
- Confirmation screen with meeting point and departure time
- Sample data, no login

**Out of scope for now:** real payments, accounts, chat, Group Captain tools, reliability scores and booking with the MTA.

## Later ideas

- Weekend day trips
- Early-morning crews arriving before 6 a.m. (likely allowed, not confirmed)
- Trips within NYC, where savings are small because of the cheap CityTicket
- Partnerships with employers and colleges

## Still to figure out

1. How much is the early-booking discount?
2. Confirm with LIRR group sales (718-558-7419):
   - The 20% and 50% tiers
   - How a group ticket with different destinations is priced
   - Whether groups can book busy rush-hour trains, including same-day
   - Whether a business can collect money and buy group tickets for riders
3. Can the margin cover a hired Group Captain once we're past launch?
