// Zones 4 to 10 only. Zones from Wikipedia's list of LIRR stations.
const LINES = {
  ronkonkoma: {
    name: "Ronkonkoma",
    stops: { Mineola: 4, Hicksville: 7, Bethpage: 7, Farmingdale: 7, Pinelawn: 9, Wyandanch: 9, "Deer Park": 9, Brentwood: 10, "Central Islip": 10, Ronkonkoma: 10 },
  },
  portjefferson: {
    name: "Port Jefferson",
    stops: { "New Hyde Park": 4, "Merillon Avenue": 4, Mineola: 4, "Carle Place": 7, Westbury: 7, Hicksville: 7, Syosset: 7, "Cold Spring Harbor": 9, Huntington: 9, Greenlawn: 9, Northport: 9, "Kings Park": 10, Smithtown: 10, "St. James": 10, "Stony Brook": 10, "Port Jefferson": 10 },
  },
  babylon: {
    name: "Babylon",
    stops: { "Rockville Centre": 7, Baldwin: 7, Freeport: 7, Merrick: 7, Bellmore: 7, Wantagh: 7, Seaford: 7, Massapequa: 7, "Massapequa Park": 7, Amityville: 9, Copiague: 9, Lindenhurst: 9, Babylon: 9 },
  },
  montauk: {
    name: "Montauk",
    stops: { Babylon: 9, "Bay Shore": 10, Islip: 10, "Great River": 10, Oakdale: 10, Sayville: 10, Patchogue: 10 },
  },
  portwashington: {
    name: "Port Washington",
    stops: { "Great Neck": 4, Manhasset: 4, Plandome: 4, "Port Washington": 4 },
  },
  oysterbay: {
    name: "Oyster Bay",
    stops: { Mineola: 4, "East Williston": 4, Albertson: 7, Roslyn: 7, Greenvale: 7, "Glen Head": 7, "Sea Cliff": 7, "Glen Street": 7, "Glen Cove": 7, "Locust Valley": 7, "Oyster Bay": 7 },
  },
  hempstead: {
    name: "Hempstead",
    stops: { Bellerose: 4, "Floral Park": 4, "Stewart Manor": 4, "Nassau Boulevard": 4, "Garden City": 4, "Country Life Press": 4, Hempstead: 4 },
  },
  westhempstead: {
    name: "West Hempstead",
    stops: { "Valley Stream": 4, Westwood: 4, Malverne: 4, Lakeview: 4, "Hempstead Gardens": 4, "West Hempstead": 4 },
  },
  farrockaway: {
    name: "Far Rockaway",
    stops: { "Valley Stream": 4, Gibson: 4, Hewlett: 4, Woodmere: 4, Cedarhurst: 4, Lawrence: 4, Inwood: 4 },
  },
  longbeach: {
    name: "Long Beach",
    stops: { Lynbrook: 4, "Centre Avenue": 7, "East Rockaway": 7, Oceanside: 7, "Island Park": 7, "Long Beach": 7 },
  },
};

const STATIONS = {
  "Penn Station": "Penn Station, LIRR concourse, under the main departure board",
  "Grand Central": "Grand Central Madison, LIRR concourse, by the main departure board",
};

const STORE_KEY = "ridecrew-v1";
const app = document.getElementById("app");
let lineFilter = "all";
let myDestination = ""; // the stop the rider picked, if any

const ALL_STOPS = [...new Set(Object.values(LINES).flatMap((l) => Object.keys(l.stops)))].sort();
const linesFor = (stop) => Object.keys(LINES).filter((key) => stop in LINES[key].stops);
const lineNames = (stop) =>
  new Intl.ListFormat("en-US").format(linesFor(stop).map((key) => LINES[key].name));
const stopOptions = (selected) =>
  ALL_STOPS.map((s) => `<option ${s === selected ? "selected" : ""}>${s}</option>`).join("");

// ---------- data ----------

function isoDate(d) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// The nth weekday after today, so sample crews are always in the future.
function weekdayFromNow(n) {
  const d = new Date();
  while (n > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() >= 1 && d.getDay() <= 5) n--;
  }
  return isoDate(d);
}

// The WhatsApp group for the demo crew. Anyone with this link can join the group.
const DEMO_WHATSAPP = "https://chat.whatsapp.com/IIXuUJIx0aWGCt1bvRqva7";

function sampleCrews() {
  const crew = (id, line, station, day, time, zone, riders, weekly) =>
    ({ id, line, station, date: weekdayFromNow(day), time, zone, riders, weekly, myStop: null });
  return [
    { ...crew("c1", "ronkonkoma", "Penn Station", 1, "17:41", null, 29, true), whatsapp: DEMO_WHATSAPP },
    crew("c2", "portjefferson", "Grand Central", 1, "18:07", 7, 19, false),
    crew("c3", "babylon", "Penn Station", 2, "17:12", null, 22, true),
    crew("c4", "portwashington", "Grand Central", 2, "18:20", 4, 11, false),
    crew("c5", "ronkonkoma", "Grand Central", 3, "20:30", null, 8, false),
    crew("c6", "portjefferson", "Penn Station", 3, "16:49", null, 33, true),
  ];
}

function loadCrews() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    // Start fresh once every saved crew has departed.
    if (saved && saved.some((c) => !isClosed(c))) {
      // Crews saved before the group link existed pick it up here.
      return saved.map((c) => (c.id === "c1" && !c.whatsapp ? { ...c, whatsapp: DEMO_WHATSAPP } : c));
    }
  } catch {}
  return sampleCrews();
}

let crews = loadCrews();

// The rider's contact details, saved in this browser so they only type them once.
const PROFILE_KEY = "ridecrew-profile-v1";
function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {};
  } catch {
    return {};
  }
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(crews));
  } catch {}
}

// ---------- helpers ----------

const money = (n) => `$${n.toFixed(2)}`;

const when = (c) =>
  new Date(`${c.date}T${c.time}`).toLocaleString("en-US", {
    weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
  });

const stopsFor = (c) =>
  Object.entries(LINES[c.line].stops).filter(([, zone]) => !c.zone || zone === c.zone);

const crewTitle = (c) => `${c.station} → ${LINES[c.line].name} line`;

const zoneLabel = (c) => {
  if (c.zone) return `Zone ${c.zone} only`;
  const zones = [...new Set(Object.values(LINES[c.line].stops))].sort((a, b) => a - b);
  return zones.length > 1 ? `Zones ${zones[0]}–${zones.at(-1)}` : `Zone ${zones[0]}`;
};

function progress(c) {
  const min = minRiders(c);
  const confirmed = c.riders >= min;
  let message;
  if (c.riders >= 30) message = "Crew confirmed with the full group discount";
  else if (confirmed) message = `Crew confirmed. ${30 - c.riders} more to drop the price`;
  else message = `${min - c.riders} more to unlock the group fare`;
  return `
    <div class="progress ${confirmed ? "confirmed" : ""}">
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="30" aria-valuenow="${Math.min(c.riders, 30)}" aria-label="Riders joined">
        <div class="fill" style="width:${Math.min(c.riders / 30, 1) * 100}%"></div>
        ${c.zone ? '<span class="mark" style="left:66.7%"></span>' : ""}
      </div>
      <p><strong>${c.riders > 30 ? `${c.riders} riders` : `${c.riders} of ${confirmed ? 30 : min} riders`}</strong> · ${message}</p>
    </div>`;
}

// Lowest and highest price a new rider could save on this crew.
function savingsRange(c) {
  const mine = stopsFor(c).filter(([name]) => name === (c.myStop || myDestination));
  const all = (mine.length ? mine : stopsFor(c)).map(([, zone]) => quote(c, zone, c.riders + (c.myStop ? 0 : 1)));
  const savings = all.map((q) => q.savings);
  return { price: Math.max(...all.map((q) => q.price)), low: Math.min(...savings), high: Math.max(...savings) };
}

// ---------- screens ----------

function crewCard(c) {
  const r = savingsRange(c);
  return `
    <a class="card" href="#/crew/${c.id}">
      <div class="row">
        <h3>${crewTitle(c)}</h3>
        <span class="price">${money(r.price)}</span>
      </div>
      <p class="meta">${when(c)} · ${zoneLabel(c)}${c.weekly ? " · Weekly" : ""}${c.myStop ? ' · <span class="joined">You\'re in</span>' : ""}</p>
      ${progress(c)}
      <p class="save">Save ${r.low === r.high ? money(r.high) : `${money(r.low)} to ${money(r.high)}`}</p>
    </a>`;
}

function homeScreen() {
  const open = crews
    .filter((c) => !isClosed(c))
    .filter((c) =>
      myDestination
        ? stopsFor(c).some(([name]) => name === myDestination)
        : lineFilter === "all" || c.line === lineFilter
    )
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));

  const chip = (key, label) => {
    const active = !myDestination && lineFilter === key;
    return `<button class="chip ${active ? "active" : ""}" data-line="${key}" aria-pressed="${active}">${label}</button>`;
  };

  app.innerHTML = `
    <section class="hero">
      <p class="audience">For students and work commuters</p>
      <h1>Ride home together, pay less.</h1>
      <p>Join a crew on your train from Manhattan to Long Island. Bring your classmates or coworkers, and when enough people join, everyone gets the LIRR group fare.</p>
      <p class="pitch"><strong>${money(FLAT_PRICE.peak)}</strong> at rush hour · <strong>${money(FLAT_PRICE.offPeak)}</strong> off-peak, in a crew of 30+</p>
    </section>

    <h2><label for="destination">Where are you headed?</label></h2>
    <div class="finder">
      <select id="destination">
        <option value="">Choose your stop</option>
        ${stopOptions(myDestination)}
      </select>
      ${myDestination ? `<p class="meta" role="status">${myDestination} is on the <strong>${lineNames(myDestination)}</strong> line${linesFor(myDestination).length > 1 ? "s" : ""}.</p>` : ""}
    </div>

    <p class="meta">Or browse by line:</p>
    <div class="chips">
      ${chip("all", "All crews")}
      ${Object.entries(LINES).map(([key, line]) => chip(key, `${line.name} line`)).join("")}
    </div>

    <div class="grid">
      ${open.map(crewCard).join("") || '<p>No crews going there yet. <a href="#/new">Post the first one.</a></p>'}
    </div>

    <h2>How it works</h2>
    <ol class="steps">
      <li><strong>Join</strong> a crew or post your own trip.</li>
      <li><strong>Prepay.</strong> We hold your money until the crew fills.</li>
      <li><strong>Show up.</strong> Our Group Captain meets you with the ticket.</li>
    </ol>`;

  app.querySelector("#destination").addEventListener("change", (e) => {
    myDestination = e.target.value;
    lineFilter = "all";
    homeScreen();
    app.querySelector("#destination").focus();
  });

  app.querySelectorAll("[data-line]").forEach((b) =>
    b.addEventListener("click", () => {
      lineFilter = b.dataset.line;
      myDestination = "";
      homeScreen();
    })
  );
}

function crewScreen(c) {
  if (c.myStop) return ticketScreen(c);
  const closed = isClosed(c);
  app.innerHTML = `
    <a class="back" href="#/">← All crews</a>
    <h1>${crewTitle(c)}</h1>
    <p class="meta">${when(c)} · ${zoneLabel(c)}${c.weekly ? " · Repeats weekly" : ""}</p>
    ${progress(c)}
    ${closed ? "<p>This crew has closed. Crews close 3 hours before departure.</p>" : `
    <form class="panel" id="join" novalidate>
      <label for="stop">Where are you getting off?</label>
      <select id="stop" required>
        <option value="">Choose your stop</option>
        ${stopsFor(c).map(([name, zone]) => `<option value="${name}">${name} (Zone ${zone})</option>`).join("")}
      </select>
      <div id="quote" aria-live="polite"></div>

      <label for="phone">Mobile phone</label>
      <input id="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(516) 555-0123" value="${escapeHtml(loadProfile().phone || "")}" required>
      <label for="email">Email</label>
      <input id="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="${escapeHtml(loadProfile().email || "")}" required>
      <p class="fine">We use these only to send your crew's updates and refunds. In the crew's WhatsApp group, other riders can see your phone number.</p>
      <p class="error" id="join-error" role="alert"></p>
      <button class="button" type="submit" disabled>Choose a stop to continue</button>
      <p class="fine"><strong>Cancellation:</strong> ${c.riders + 1 >= minRiders(c) ? `${c.riders >= minRiders(c) ? "this crew has already filled" : "you'd be the rider who fills this crew"}, so cancelling after you join has a 50% penalty.` : "full refund before the crew fills. Once it fills, there's a 50% penalty."}</p>
      <p class="fine">Demo only: no card needed and no money is taken. Your phone and email stay in this browser and aren't sent anywhere, and no messages are sent.</p>
    </form>`}`;
  if (closed) return;

  const select = app.querySelector("#stop");
  const button = app.querySelector("#join button");
  select.addEventListener("change", () => {
    const zone = LINES[c.line].stops[select.value];
    button.disabled = !zone;
    if (!zone) {
      app.querySelector("#quote").innerHTML = "";
      button.textContent = "Choose a stop to continue";
      return;
    }
    const q = quote(c, zone, c.riders + 1);
    app.querySelector("#quote").innerHTML = `
      <dl class="quote">
        <div><dt>Solo ticket</dt><dd><s>${money(q.solo)}</s></dd></div>
        <div><dt>Your crew price</dt><dd class="price">${money(q.price)}</dd></div>
        <div class="save"><dt>You save</dt><dd>${money(q.savings)}</dd></div>
      </dl>
      ${c.zone && c.riders + 1 < 30 ? `<p class="fine">If this crew reaches 30, your price drops to ${money(quote(c, zone, 30).price)} and we refund the difference.</p>` : ""}`;
    button.textContent = `Prepay ${money(q.price)} and join`;
  });

  if (stopsFor(c).some(([name]) => name === myDestination)) {
    select.value = myDestination;
    select.dispatchEvent(new Event("change"));
  }

  app.querySelector("#join").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!select.value || isClosed(c)) return;

    const phoneInput = app.querySelector("#phone");
    const emailInput = app.querySelector("#email");
    const phone = parsePhone(phoneInput.value);
    const email = parseEmail(emailInput.value);
    const error = app.querySelector("#join-error");
    if (!phone || !email) {
      error.textContent = !phone
        ? "Enter a valid US mobile number, like (516) 555-0123."
        : "Enter a valid email address, like you@example.com.";
      (!phone ? phoneInput : emailInput).focus();
      return;
    }
    error.textContent = "";
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({ phone: phone.display, email }));
    } catch {}

    c.myContact = { phone: phone.display, email };
    c.myStop = select.value;
    c.riders += 1;
    save();
    ticketScreen(c);
    window.scrollTo(0, 0);
  });
}

// The Group Captain creates one WhatsApp group per crew and adds its invite link.
// Only a real WhatsApp invite link is ever shown as a button.
const WHATSAPP_LINK = /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+$/;

function chatSection(c, confirmed) {
  if (!confirmed) {
    return `<p class="fine">Once the crew fills, you'll get a link to the crew's WhatsApp group to coordinate your ride.</p>`;
  }
  if (!WHATSAPP_LINK.test(c.whatsapp || "")) {
    return `<p class="fine">Your Group Captain is setting up the crew's WhatsApp group. The link will show up here.</p>`;
  }
  return `
    <div class="chat">
      <a class="button whatsapp" href="${c.whatsapp}" target="_blank" rel="noopener noreferrer">Join the crew WhatsApp group</a>
      <p class="fine">Tap to join, so only riders who choose to are added. Everyone in the group can see your phone number.</p>
    </div>`;
}

function ticketScreen(c) {
  const confirmed = c.riders >= minRiders(c);
  const q = quote(c, LINES[c.line].stops[c.myStop], c.riders);
  const closed = isClosed(c);
  app.innerHTML = `
    <a class="back" href="#/">← All crews</a>
    <div class="banner ${confirmed ? "confirmed" : ""}" role="status">
      <h1>${confirmed ? "🎉 Your crew is confirmed!" : "You're in!"}</h1>
      <p>${confirmed ? "Just show up. Your Group Captain will have the ticket." : "We're holding your payment until the crew fills. Invite others to get there faster."}</p>
    </div>
    ${progress(c)}
    <div class="panel">
      <dl class="quote">
        <div><dt>Train</dt><dd>${crewTitle(c)}</dd></div>
        <div><dt>Departs</dt><dd>${when(c)}</dd></div>
        <div><dt>Meet (15 min early)</dt><dd>${STATIONS[c.station]}</dd></div>
        <div><dt>Your stop</dt><dd>${c.myStop}</dd></div>
        ${c.myContact ? `<div><dt>Updates sent to</dt><dd>${escapeHtml(c.myContact.phone)}<br>${escapeHtml(c.myContact.email)}</dd></div>` : ""}
        <div><dt>${confirmed ? "Paid" : "Held"}</dt><dd class="price">${money(q.price)}</dd></div>
        <div class="save"><dt>You save</dt><dd>${money(q.savings)}</dd></div>
      </dl>
      <p class="fine">Sit with your crew. The Group Captain carries the physical ticket.</p>
      ${chatSection(c, confirmed)}
      <button class="button" id="invite">Copy invite link</button>
      ${closed ? "" : `
      <p class="fine">${confirmed ? "This crew has filled, so cancelling now has a 50% penalty." : "Full refund if you leave before the crew fills. After that, there's a 50% penalty."}</p>
      <button class="link" id="leave">${confirmed ? "Cancel my spot" : "Leave crew and refund me"}</button>`}
    </div>`;

  app.querySelector("#invite").addEventListener("click", async (e) => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText(location.href);
      button.textContent = "Link copied";
    } catch {
      button.textContent = "Copy the link from your address bar";
    }
  });

  const leave = () => {
    c.myStop = null;
    c.myContact = null;
    c.riders -= 1;
    save();
    crewScreen(c);
  };

  app.querySelector("#leave")?.addEventListener("click", (e) => {
    if (!confirmed) return leave();
    // The crew has filled, so warn about the penalty before cancelling.
    const { refund, penalty } = cancellation(q.price, true);
    e.currentTarget.outerHTML = `
      <div class="warning" role="alert">
        <p><strong>This crew has filled. Leaving now costs you ${money(penalty)}.</strong></p>
        <p>You'll get ${money(refund)} back of the ${money(q.price)} you paid.</p>
        <button class="button" id="stay">Keep my spot</button>
        <button class="link" id="confirm-leave">Leave and get ${money(refund)} back</button>
      </div>`;
    app.querySelector("#stay").addEventListener("click", () => ticketScreen(c));
    app.querySelector("#confirm-leave").addEventListener("click", leave);
  });
}

function newScreen() {
  const today = isoDate(new Date());
  app.innerHTML = `
    <a class="back" href="#/">← All crews</a>
    <h1>Post a trip</h1>
    <p class="meta">Tell us your train. Others heading your way can join.</p>
    <form class="panel" id="new">
      <label for="station">Leaving from</label>
      <select id="station">${Object.keys(STATIONS).map((s) => `<option>${s}</option>`).join("")}</select>

      <label for="dest">Your stop</label>
      <select id="dest" required>
        <option value="">Choose your stop</option>
        ${stopOptions(myDestination)}
      </select>
      <p class="meta" id="linenote" role="status"></p>

      <div id="linewrap" hidden>
        <label for="line">Which line do you take?</label>
        <select id="line"></select>
      </div>

      <label for="zone">Who can join?</label>
      <select id="zone"></select>

      <label for="date">Date</label>
      <input id="date" type="date" min="${today}" value="${weekdayFromNow(1)}" required>

      <label for="time">Train departure time</label>
      <input id="time" type="time" value="17:30" required>

      <label class="check"><input id="weekly" type="checkbox"> Repeat weekly</label>

      <p class="error" id="error" role="alert"></p>
      <button class="button" type="submit">Post trip</button>
    </form>`;

  const dest = app.querySelector("#dest");
  const line = app.querySelector("#line");
  const zone = app.querySelector("#zone");
  const fillZones = () => {
    const z = LINES[line.value]?.stops[dest.value];
    zone.innerHTML =
      '<option value="">All stops on this line (needs 30 riders)</option>' +
      (z ? `<option value="${z}">Zone ${z} only (needs 20 riders)</option>` : "");
  };
  const fillLines = () => {
    const keys = dest.value ? linesFor(dest.value) : [];
    line.innerHTML = keys.map((k) => `<option value="${k}">${LINES[k].name}</option>`).join("");
    app.querySelector("#linewrap").hidden = keys.length < 2;
    app.querySelector("#linenote").textContent = keys.length
      ? `${dest.value} is on the ${lineNames(dest.value)} line${keys.length > 1 ? "s" : ""}.`
      : "";
    fillZones();
  };
  dest.addEventListener("change", fillLines);
  line.addEventListener("change", fillZones);
  fillLines();

  app.querySelector("#new").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = (id) => app.querySelector(id).value;
    const c = {
      id: `c${Date.now()}`,
      line: line.value,
      station: value("#station"),
      date: value("#date"),
      time: value("#time"),
      zone: zone.value ? Number(zone.value) : null,
      riders: 0,
      weekly: app.querySelector("#weekly").checked,
      myStop: null,
    };
    if (isClosed(c)) {
      app.querySelector("#error").textContent = "Pick a train at least 3 hours from now.";
      return;
    }
    myDestination = dest.value;
    crews.push(c);
    save();
    location.hash = `#/crew/${c.id}`;
  });
}

// ---------- routing ----------

function render() {
  const [, page, id] = location.hash.split("/");
  const crew = page === "crew" && crews.find((c) => c.id === id);
  if (crew) crewScreen(crew);
  else if (page === "new") newScreen();
  else homeScreen();
  window.scrollTo(0, 0);
}

document.getElementById("reset").addEventListener("click", () => {
  crews = sampleCrews();
  try {
    localStorage.removeItem(PROFILE_KEY);
  } catch {}
  lineFilter = "all";
  myDestination = "";
  save();
  location.hash = "#/";
  render();
});

window.addEventListener("hashchange", render);
render();
