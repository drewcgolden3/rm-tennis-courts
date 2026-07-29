/* =========================================================================
   R-M TENNIS COURTS — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "R-M Tennis Courts",
    shortName: "RMT",
    tagline: "Court Construction Across the Northeast",
  },

  contact: {
    venueName: "R-M Tennis Courts",
    address: "68 Plymouth Rd, Stamford, CT 06906",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=R-M+Tennis+Courts+Stamford+CT",
    phone: "(203) 308-7985",
    phoneHref: "tel:+12033087985",
    email: "rmtenniscourts@gmail.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rm-tennis-courts.example/schedule",
      title: "Request an Estimate",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Site visit", "meta": "On site \u00b7 free estimate"}, {"name": "Resurfacing", "meta": "Existing court"}, {"name": "New construction", "meta": "Full build"}, {"name": "Fencing & lighting", "meta": "Add-on work"}],
      fallbackEmail: {
        to: "rmtenniscourts@gmail.com",
        subject: "Request an Estimate",
        body: "Hi R-M Tennis Courts,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    build: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rm-tennis-courts.example/schedule",
      title: "New Construction",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Site visit", "meta": "On site \u00b7 free estimate"}, {"name": "Resurfacing", "meta": "Existing court"}, {"name": "New construction", "meta": "Full build"}, {"name": "Fencing & lighting", "meta": "Add-on work"}],
      fallbackEmail: {
        to: "rmtenniscourts@gmail.com",
        subject: "New Construction",
        body: "Hi,\n\nI'd like to register for New Construction.\n\nThank you!",
      },
    },

    resurface: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rm-tennis-courts.example/schedule",
      title: "Resurfacing",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Site visit", "meta": "On site \u00b7 free estimate"}, {"name": "Resurfacing", "meta": "Existing court"}, {"name": "New construction", "meta": "Full build"}, {"name": "Fencing & lighting", "meta": "Add-on work"}],
      fallbackEmail: {
        to: "rmtenniscourts@gmail.com",
        subject: "Resurfacing",
        body: "Hi,\n\nI'd like to register for Resurfacing.\n\nThank you!",
      },
    },

    clay: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rm-tennis-courts.example/schedule",
      title: "Clay Courts",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Site visit", "meta": "On site \u00b7 free estimate"}, {"name": "Resurfacing", "meta": "Existing court"}, {"name": "New construction", "meta": "Full build"}, {"name": "Fencing & lighting", "meta": "Add-on work"}],
      fallbackEmail: {
        to: "rmtenniscourts@gmail.com",
        subject: "Clay Courts",
        body: "Hi,\n\nI'd like to register for Clay Courts.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rm-tennis-courts.example/schedule",
      title: "Two Business Hour Response",
      subtitle: "Send the details and you hear back within two business hours, with a free estimate.",
      services: [{"name": "Site visit", "meta": "On site \u00b7 free estimate"}, {"name": "Resurfacing", "meta": "Existing court"}, {"name": "New construction", "meta": "Full build"}, {"name": "Fencing & lighting", "meta": "Add-on work"}],
      fallbackEmail: {
        to: "rmtenniscourts@gmail.com",
        subject: "Two Business Hour Response",
        body: "Hi R-M Tennis Courts,\n\nI'm interested in Two Business Hour Response.\n\nThank you!",
      },
    },
  },
};
