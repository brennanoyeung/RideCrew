// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const { parsePhone, parseEmail, escapeHtml } = require("./contact.js");

test("accepts US phone numbers in common formats", () => {
  for (const input of ["5165550123", "(516) 555-0123", "516-555-0123", "+1 516 555 0123", "1-516-555-0123"]) {
    assert.deepEqual(parsePhone(input), { e164: "+15165550123", display: "(516) 555-0123" }, input);
  }
});

test("rejects bad phone numbers", () => {
  for (const input of ["", "555-0123", "0165550123", "5161550123", "516555012", "51655501234", "abcdefghij", "+44 20 7946 0958"]) {
    assert.equal(parsePhone(input), null, input);
  }
});

test("accepts and rejects emails", () => {
  assert.equal(parseEmail(" rider@example.com "), "rider@example.com");
  assert.equal(parseEmail("first.last+crew@mail.co.uk"), "first.last+crew@mail.co.uk");
  for (const input of ["", "rider", "rider@", "@example.com", "rider@example", "a b@example.com", "<x>@example.com"]) {
    assert.equal(parseEmail(input), null, input);
  }
});

test("escapes HTML", () => {
  assert.equal(escapeHtml('<b a="1">&'), "&lt;b a=&quot;1&quot;&gt;&amp;");
});
