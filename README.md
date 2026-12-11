# 🚆 RideCrew

**Ride home together, pay less.** RideCrew groups people taking the same LIRR train from Manhattan to Long Island so they can share the group discount.

## How it works

1. Join a crew on your train, or post your own trip.
2. Prepay. The money is held until the crew fills.
3. Show up. A Group Captain meets you with the ticket.

| Crew | Needs | Rider pays |
|---|---|---|
| All stops on a line (Zones 4–10) | 30 riders | $10.75 rush hour, $8.00 off-peak |
| One zone only | 20 riders | 10% less than a solo ticket, dropping to the flat price at 30 |

The full plan is in [IDEA.md](IDEA.md).

The pitch deck is in [RideCrew-pitch-deck.pdf](RideCrew-pitch-deck.pdf).

## Run it

It's plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser.

Run the pricing tests with:

```
node --test
```

## Demo script

1. Open the **Penn Station → Ronkonkoma** crew, which has 29 of 30 riders.
2. Choose **Hicksville** to see the price: $10.75 instead of $15.25.
3. Join, and watch the crew unlock.
4. Use **Reset demo data** at the bottom to start over.

## About this demo

This is a hackathon prototype with sample data, saved only in your browser. There are no real payments or tickets, and it isn't affiliated with the MTA or LIRR. Fares, zones, discount tiers and train times are estimates that still need to be confirmed.
