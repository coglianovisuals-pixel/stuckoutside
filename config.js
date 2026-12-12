/* =====================================================================
   STUCK OUTSIDE — SITE SETTINGS
   This is the only file you need to touch to update the page.
   Save, push, and the site updates in about a minute.
   ===================================================================== */

window.SO = {

  /* ---------- BRAND ---------- */
  // Logo: when it's ready, drop the file in /assets (e.g. assets/logo.png)
  // and put the path here. Leave as "" to show the text wordmark.
  logo: "",
  name: "STUCK OUTSIDE",
  tagline: "Life's better outside 🌙",
  subline: "Your plug for everything nightlife",
  currentlyStuckIn: "Rhode Island",

  /* ---------- LINKS ---------- */
  links: {
    discord:   "https://discord.gg/quuQyGqyD",
    clipForm:  "https://docs.google.com/forms/d/e/1FAIpQLScUKAz3aOkuazsKoEQnjEWixWaHCfuQLzUctO4crHSZAU-cfA/viewform",
    instagram: "https://www.instagram.com/stuckoutsidee/",
    tiktok:    "https://www.tiktok.com/@stuckoutsidee",
    youtube:   "https://www.youtube.com/@stuckoutside",
    store:     "https://stuckoutside.shop",
    // "Work with us" button. An email (mailto:you@example.com) or a DM link.
    contact:   "mailto:stuckoutsidemail@gmail.com?subject=Working%20with%20Stuck%20Outside",
  },

  /* ---------- LATEST VLOG ----------
     Paste a YouTube link (any format) to feature it. Leave "" to hide. */
  latestVlog: {
    url: "",
    title: "",
  },

  /* ---------- CLUB NIGHT PHOTOS ----------
     Newest first. One line per night.
     date:  "2026-12-13"
     cover: put a photo in assets/nights/ and write its path, or leave "" for the flash placeholder
     link:  the public Google Drive folder ("" shows "developing…")
     PLACEHOLDERS BELOW: replace or delete them. */
  nights: [
    { date: "2026-12-13", venue: "Venue name", city: "Providence", cover: "", link: "" },
    { date: "2026-12-06", venue: "Venue name", city: "Boston",     cover: "", link: "" },
    { date: "2026-11-29", venue: "Venue name", city: "Amherst",    cover: "", link: "" },
  ],

  /* ---------- UPCOMING EVENTS & STREAMS ----------
     type: "stream" (Discord Stream Stage) or "night" (in person)
     link: optional. Streams default to the Discord invite.
     Past dates hide themselves automatically. */
  events: [
    // { date: "2026-12-20", time: "10PM", type: "night",  title: "Club night", place: "Providence", link: "" },
    // { date: "2026-12-18", time: "9PM",  type: "stream", title: "Live on the Stream Stage", place: "Discord", link: "" },
  ],

  /* ---------- SWITCHES ----------
     Flip to true when they're ready. */
  show: {
    merch:  false,   // Shop section (uses links.store)
    signup: false,   // Email / text signup (needs signupUrl below)
  },

  // Where the signup form posts to (e.g. a Formspree, Kit or Mailchimp form URL)
  signupUrl: "",

  // Merch cards shown when show.merch is true
  merch: [
    // { name: "Night Tee", price: "$35", image: "assets/merch/tee.jpg", link: "https://stuckoutside.shop/products/..." },
  ],
};
