// =====================================================================
//  SITE SETTINGS: everything you'd want to change lives here.
//  Edit the text between quotes, save, reload the page.
//  The pieces themselves live in pieces.js (made by tools/add_piece.py).
// =====================================================================
window.SITE = {

  // ---- brand ---------------------------------------------------------
  brand: "Seedlight",                    // working name: change any time
  tagline: "Lamps grown from a single seed",
  contactEmail: "nathaniel@buildbeyondbelief.com",
  legal: "Seedlight is made by Sagaciasoft, dba Build Beyond Belief.",

  // ---- hero ----------------------------------------------------------
  heroTitle: "A pattern hidden<br>in the wall.<br><em>Pick your number.</em>",
  heroText: "Every shade is grown from a seed of a mathematical fractal, and its light pattern " +
            "only appears when you switch it on. Pick a numbered design from the catalog and " +
            "it's printed for you.",
  heroPiece: "kaleido-twist-164",        // id of the piece in the hero (see pieces.js)
  heroCta: "Join the list for Series 01",

  // ---- in the room (scenes made by tools/scenes.py) -------------------
  room: {
    piece: "",                           // id to show; "" = the hero piece
    title: "A sculpture by day.<br><em>A lamp by night.</em>",
    text: "Shown at true size, {size}. By day it's a carved form on a shelf or sideboard; " +
          "switch it on and the hidden fractal lights up the room.",
  },

  // ---- the catalog (numbers come from the studio's 📸: lamp catalog) ---
  //  The section shows itself once catalog.js has at least one number.
  catalog: {
    text: "{n} designs, each with a number. Hover or tap one to switch it on. " +
          "Found yours? Order it and put the number in the personalization box, or ask about it.",
  },
  // where "Order" goes: the made-to-order Etsy listing ("" hides the Order links)
  etsyUrl: "https://www.etsy.com/listing/4638375608/fractal-lithophane-lamp-color-changing",

  // ---- the current series -------------------------------------------
  series: {
    number: 1,
    name: "Series 01",
    status: "Opening soon",              // e.g. "Opening soon", "Live now", "Sold out"
    blurb: "Three styles, a handful of seeds each. Waitlist members choose first.",
  },

  // ---- styles: one short line each (names must match --style) -------
  styles: {
    "Cell Glass":    "Soft Voronoi cells, like stained glass grown on a flower that opens into a circle.",
    "Kali Bloom":    "A draped, twisting bloom with Kali-fractal frost scattered through the light.",
    "Kaleido Twist": "A spiralling drop-to-star tower carved with a kaleidoscopic fractal.",
  },

  // ---- how it's made (3 steps) ---------------------------------------
  process: [
    { title: "The equation",
      text: "A style is a recipe: a shape, an outline that morphs as it rises, and a 3D fractal. " +
            "The seed picks one slice through that fractal: one of billions, all different." },
    { title: "The print",
      text: "The wall thickness follows the fractal to a tenth of a millimetre. Each lamp is printed " +
            "in one piece, then checked, cleaned and signed." },
    { title: "The light",
      text: "Unlit, it's a sculpted form. Lit, thin areas glow and thick ones stay dark, " +
            "so the hidden fractal appears across the whole shade." },
  ],

  // ---- the light map card ---------------------------------------------
  certificate: {
    title: "Every lamp comes with its light map",
    text: "The wall unrolled flat, exactly as it glows, printed on a card with the lamp's style and seed. " +
          "It ships in the box with your lamp.",
  },

  // ---- selling -------------------------------------------------------
  //  Each piece for sale gets its own Stripe Payment Link (see LAUNCH.md):
  //    python site/tools/add_piece.py sell <id> <link> --price "$280"
  //  In Stripe set the link's "after payment" page to
  //    https://seedlight.buildbeyondbelief.com/?thanks=1

  // shown under the Buy button; keep the price in step with tools/pricing.json -> rgb_upgrade
  rgbNote: "Comes with a warm white LED base; an RGB colour base is an optional add-on at checkout.",

  // ---- waitlist form -------------------------------------------------
  //  provider "none"     : form shows but doesn't send (fine while building)
  //  provider "formspree": make a free form at formspree.io, paste its URL
  //                        (looks like https://formspree.io/f/abcdwxyz)
  //  provider "endpoint" : any service that accepts a JSON POST
  //  provider "mailto"   : opens the visitor's email app, addressed to contactEmail
  waitlist: {
    provider: "formspree",
    url: "https://formspree.io/f/xgayeyyr",
    success: "You're on the list. You'll hear about Series 01 before anyone else.",
  },

  // ---- analytics -----------------------------------------------------
  //  provider "none" | "plausible" | "goatcounter" | "umami"
  //  plausible  : domain = "yourdomain.com"
  //  goatcounter: code   = "yourcode"   (yourcode.goatcounter.com)
  //  umami      : websiteId = "...", src = "https://cloud.umami.is/script.js"
  //  All three are cookie-free, so no cookie banner is needed.
  //  Recommended: umami (free up to 100k events/month, shows event details).
  //  Events sent: reached (section), piece_open, buy_click, purchase,
  //  request_piece, waitlist_start, waitlist_submit (piece, source),
  //  lights_on/off, style_tab, social_click.
  analytics: {
    provider: "umami",
    domain: "",
    code: "",
    websiteId: "8e859218-ce5e-4313-8da8-7fcec73fb460",
    src: "",
  },

  // ---- social links (leave "" to hide) --------------------------------
  social: {
    instagram: "",
    tiktok: "",
    youtube: "",
  },

  // ---- questions -----------------------------------------------------
  faq: [
    { q: "How big are they?",
      a: "Each piece lists its size. Most are 9–14 cm across and 10–20 cm tall." },
    { q: "What bulb do I use?",
      a: "LED only (the shade is PLA, which softens around 55 °C). A warm 2700 K LED shows the pattern best. " +
         "Lamps can come with a USB light base." },
    { q: "Will I see layer lines?",
      a: "Yes, and that's on purpose. Each lamp is printed in fine layers on my own printer, so up close you'll " +
         "see the layer lines and one thin vertical seam where each layer starts. They aren't sanded or coated " +
         "away, because the pattern lives in the wall's thickness. " +
         "Lit from inside, the pattern is what you notice." },
    { q: "How do I order a design from the catalog?",
      a: "Every design has a number. Order on Etsy and put the number in the personalization box, " +
         "or ask about it with the form above. Each lamp is printed to order for you." },
    { q: "Can I choose my own seed?",
      a: "Commissions open after Series 01: a seed grown from a word or date that means something to you." },
    { q: "Shipping and returns",
      // CHECK THIS before turning on Buy buttons: it's your policy
      a: "Series 01 ships within the US, packed by hand, within 7 days of purchase, with tracking. " +
         "If it arrives damaged, send a photo within 48 hours and it will be reprinted from the same seed " +
         "or refunded. Other returns are accepted within 14 days, unused." },
    { q: "Are the pictures photos?",
      a: "Pieces marked Render are exact renders of the design, made before printing. Photos replace them " +
         "as each lamp is printed." },
  ],
};
