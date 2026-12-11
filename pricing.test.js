// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const { isPeak, minRiders, quote, cancellation, isClosed } = require("./pricing.js");

test("cancelling is free until the crew fills, then costs 50%", () => {
  assert.deepEqual(cancellation(10.75, false), { refund: 10.75, penalty: 0 });
  assert.deepEqual(cancellation(10.75, true), { refund: 5.38, penalty: 5.37 });
  assert.deepEqual(cancellation(8, true), { refund: 4, penalty: 4 });
});

const friday = { date: "2026-12-18", time: "17:30" };
const saturday = { date: "2026-12-19", time: "17:30" };

test("peak is weekdays 4 to 8 p.m.", () => {
  assert.equal(isPeak(friday.date, "16:00"), true);
  assert.equal(isPeak(friday.date, "19:59"), true);
  assert.equal(isPeak(friday.date, "20:00"), false);
  assert.equal(isPeak(saturday.date, saturday.time), false);
});

test("mixed-zone crews pay one flat price", () => {
  assert.deepEqual(quote(friday, 4, 30), { solo: 13.5, price: 10.75, savings: 2.75 });
  assert.deepEqual(quote(friday, 10, 30), { solo: 21.5, price: 10.75, savings: 10.75 });
  assert.equal(quote(saturday, 7, 30).price, 8);
});

test("single-zone crews save 10% at 20, then get the flat price at 30", () => {
  const crew = { ...friday, zone: 10 };
  assert.equal(quote(crew, 10, 20).price, 19.35);
  assert.equal(quote(crew, 10, 30).price, 10.75);
});

test("minimum riders depends on crew type", () => {
  assert.equal(minRiders({ zone: 7 }), 20);
  assert.equal(minRiders({ zone: null }), 30);
});

test("crews close 3 hours before departure", () => {
  assert.equal(isClosed(friday, new Date("2026-12-18T14:00")), false);
  assert.equal(isClosed(friday, new Date("2026-12-18T15:00")), true);
});
