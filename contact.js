// Checks for the phone number and email riders give when they join a crew.

// US numbers: 10 digits, optionally starting with 1 or +1. Returns null if invalid.
function parsePhone(input) {
  let digits = String(input).replace(/\D/g, "");
  if (digits.length === 11 && digits[0] === "1") digits = digits.slice(1);
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return null;
  return {
    e164: `+1${digits}`,
    display: `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`,
  };
}

function parseEmail(input) {
  const email = String(input).trim();
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(email) && email.length <= 254
    ? email
    : null;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

if (typeof module !== "undefined") {
  module.exports = { parsePhone, parseEmail, escapeHtml };
}
