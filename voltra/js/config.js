/* =====================================================================
   VOLTRA — PRICES & QUOTE ASSUMPTIONS
   ---------------------------------------------------------------------
   This is the only file you need to edit to change prices.
   Every number here is a PLACEHOLDER for a fictional concept site.

   Two markets:
     en  -> prices in pounds (GBP)
     ro  -> prices in Moldovan lei (MDL)
   The language toggle picks the market.

   How a price is built (see js/quote.js -> estimate()):
     charger = base + cable adder + parking adder + property adder
     solar   = fixed + (kWp for the property x pricePerKwp)
               + cable adder + roof adder
     both    = (charger + solar) x (1 - bundleDiscount)
   The range shown is  price x (1 - range.low)  to  price x (1 + range.high),
   rounded to `roundTo`.
   ===================================================================== */
window.VOLTRA_CONFIG = {
  markets: {
    en: {
      currency: "GBP",
      locale: "en-GB",
      symbol: "£",
      symbolBefore: true,
      roundTo: 50,
      range: { low: 0.08, high: 0.12 },
      bundleDiscount: 0.06,

      charger: {
        base: 899,                       // 7 kW smart charger, install, up to 5 m of cable
        cable: { near: 0, mid: 180, far: 420 },
        parking: { driveway: 0, garage: 60, street: 300 },
        property: { detached: 0, semi: 0, terraced: 40, bungalow: 0, flat: 150 }
      },

      solar: {
        fixed: 1400,                     // scaffolding, inverter, paperwork
        pricePerKwp: 1350,
        kwpByProperty: { detached: 5.2, semi: 4.0, terraced: 3.2, bungalow: 4.0, flat: 2.4 },
        cable: { near: 0, mid: 150, far: 350 },
        roof: { south: 0, eastwest: 0, north: 0, flat: 450 }
      },

      savings: {
        // Solar: kWh per kWp per year x roof factor, split into used vs exported
        yieldPerKwp: 900,
        roofFactor: { south: 1, eastwest: 0.85, north: 0.6, flat: 0.9 },
        selfUse: 0.5,                    // share of solar power used at home
        selfUseWithCharger: 0.65,        // higher when the car soaks up daytime power
        importPrice: 0.25,               // what you pay per kWh
        exportPrice: 0.12,               // what you are paid per kWh exported
        // EV: home charging vs public charging
        evKwhPerYear: 2150,              // about 7,500 miles
        publicPrice: 0.52,
        homeOffPeakPrice: 0.09
      }
    },

    ro: {
      currency: "MDL",
      locale: "ro-MD",
      symbol: "lei",
      symbolBefore: false,
      roundTo: 500,
      range: { low: 0.08, high: 0.12 },
      bundleDiscount: 0.06,

      charger: {
        base: 14500,
        cable: { near: 0, mid: 2500, far: 6000 },
        parking: { driveway: 0, garage: 900, street: 5000 },
        property: { detached: 0, semi: 0, terraced: 600, bungalow: 0, flat: 2500 }
      },

      solar: {
        fixed: 18000,
        pricePerKwp: 11500,
        kwpByProperty: { detached: 5.2, semi: 4.0, terraced: 3.2, bungalow: 4.0, flat: 2.4 },
        cable: { near: 0, mid: 2000, far: 5000 },
        roof: { south: 0, eastwest: 0, north: 0, flat: 7000 }
      },

      savings: {
        yieldPerKwp: 1250,
        roofFactor: { south: 1, eastwest: 0.85, north: 0.6, flat: 0.9 },
        selfUse: 0.5,
        selfUseWithCharger: 0.65,
        importPrice: 3.3,
        exportPrice: 1.5,
        evKwhPerYear: 1850,              // about 12,000 km
        publicPrice: 7.0,
        homeOffPeakPrice: 3.3
      }
    }
  },

  /* Install timelines, in the words shown on the result card.
     Edit the numbers; the words come from js/i18n.js (ui.timeline*). */
  timeline: {
    charger: { surveyDays: "3–5", leadWeeks: "1–2", installTime: { en: "half a day", ro: "o jumătate de zi" } },
    solar:   { surveyDays: "5–7", leadWeeks: "3–6", installTime: { en: "1–2 days", ro: "1–2 zile" } },
    both:    { surveyDays: "5–7", leadWeeks: "4–6", installTime: { en: "2 days", ro: "2 zile" } }
  },

  /* Survey slots for step 4. `days`: 1 = Monday ... 6 = Saturday, 0 = Sunday.
     The card shows the first matching date at least `leadDays` from today. */
  survey: {
    leadDays: 3,
    slots: {
      weekdayMorning:   { days: [1, 2, 3, 4, 5], hours: "08:00–12:00" },
      weekdayAfternoon: { days: [1, 2, 3, 4, 5], hours: "12:00–17:00" },
      weekend:          { days: [6],             hours: "09:00–13:00" }
    }
  }
};
