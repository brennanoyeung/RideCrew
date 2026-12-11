// Pricing and crew rules from IDEA.md. Fares are one-way from Manhattan.
const SOLO_FARES = {
  4: { peak: 13.5, offPeak: 10 },
  7: { peak: 15.25, offPeak: 11.25 },
  9: { peak: 18.25, offPeak: 13.5 },
  10: { peak: 21.5, offPeak: 16 },
};

// One flat price for every zone once a crew reaches 30.
const FLAT_PRICE = { peak: 10.75, offPeak: 8 };

const SMALL_TIER = 20; // single-zone crews only: riders save 10%
const FULL_TIER = 30;
const CUTOFF_HOURS = 3;

// Peak: weekday departures from Manhattan, 4 p.m. to 8 p.m.
function isPeak(date, time) {
  const when = new Date(`${date}T${time}`);
  const weekday = when.getDay() >= 1 && when.getDay() <= 5;
  const hour = when.getHours();
  return weekday && hour >= 16 && hour < 20;
}

function minRiders(crew) {
  return crew.zone ? SMALL_TIER : FULL_TIER;
}

// What a rider going to `zone` pays, given how many riders the crew has.
function quote(crew, zone, riders) {
  const period = isPeak(crew.date, crew.time) ? "peak" : "offPeak";
  const solo = SOLO_FARES[zone][period];
  const price =
    crew.zone && riders < FULL_TIER
      ? Math.round(solo * 90) / 100
      : FLAT_PRICE[period];
  return { solo, price, savings: Math.round((solo - price) * 100) / 100 };
}

// Leaving is free until the crew fills. After that the rider loses 50%.
function cancellation(price, filled) {
  const refund = filled ? Math.round(price * 50) / 100 : price;
  return { refund, penalty: Math.round((price - refund) * 100) / 100 };
}

function isClosed(crew, now = new Date()) {
  const departs = new Date(`${crew.date}T${crew.time}`);
  return now.getTime() > departs.getTime() - CUTOFF_HOURS * 3600 * 1000;
}

if (typeof module !== "undefined") {
  module.exports = { SOLO_FARES, FLAT_PRICE, isPeak, minRiders, quote, cancellation, isClosed };
}
