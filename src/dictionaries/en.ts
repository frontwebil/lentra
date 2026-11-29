import type { Dictionary } from "./uk";

export const en: Dictionary = {
  locale: "en",

  header: {
    nav: [
      { label: "CRM tour", href: "#product" },
      { label: "Features", href: "#possibility" },
      { label: "How it works", href: "#how-it-works" },
      { label: "API", href: "#api" },
      { label: "FAQ", href: "#faq" },
    ],
    login: "Sign in",
    register: "Try for free",
  },

  hero: {
    titleLines: ["All your leads —", "in one place."],
    text: "Collect leads from your website and manage clients and requests in a single CRM.",
    button: "Start for free",
    consultButton: "Book a consultation",
    image: "/images/hero-en.png",
    imageAlt: "Lentra - all your leads in one place",
    underButtonLines: [
      "No developer? No problem.",
      "We will help you connect Lentra to your website and set up everything you need to start receiving leads.",
    ],
  },

  productTour: {
    eyebrow: "Inside Lentra",
    title: "Everything you need to manage leads, in one workspace",
    subtitle:
      "Follow one lead through Lentra: from the form on your website to its status, a note and an entry in the history. This is what your dashboard looks like.",
    features: [
      {
        title: "A new lead lands in the table and in Telegram",
        description:
          "A client presses Send on your website, and a second later the lead sits in the first row with the New status. Your manager sees it in the dashboard and gets a Telegram message.",
        points: ["Every website is its own source", "Search, columns and a status filter"],
        screenLabel: "Leads",
        segment: [5150, 7050],
      },
      {
        title: "Change the status in one click, next to the badge",
        description:
          "Open the lead and press Change status. You set up your own statuses for your process, and every change goes straight into the history.",
        points: ["Your own statuses and colours", "A confirmation after every change"],
        screenLabel: "Lead details",
        segment: [7000, 11050],
      },
      {
        title: "Notes and a full activity log for every lead",
        description:
          "Manager notes, status changes and field edits are kept with their date and time, so the context stays even when someone else picks the lead up.",
        points: ["Manager notes on the lead", "A timed log of every change"],
        screenLabel: "Activity log",
        segment: [9550, 12250],
      },
      {
        title: "The booking is already in the calendar",
        description:
          "The date and time from the form put the lead into the calendar. See the whole week at once: who, when and in which status, filtered by website and status.",
        points: ["Day, week or month view", "Each booking takes its status colour"],
        screenLabel: "Calendar",
        segment: [12300, 15500],
      },
    ],
    ctaText: "Want to see Lentra with your leads?",
    ctaButton: "Try for free",
  },

  inOnePlace: {
    title: "All your leads — in one place",
    subtitle:
      "Every lead lands in the CRM automatically, so you can quickly find the one you need and never lose a client.",
    cards: [
      {
        title: "Website leads",
        desc: "Forms from your website go straight into the CRM — not a single one gets lost.",
      },
      {
        title: "Comments and notes",
        desc: "Managers leave notes right on the client card — everything stays in plain sight.",
      },
      {
        title: "Reminders",
        desc: "Set a reminder for a client — at the right time it arrives as a message in the CRM and in Telegram.",
      },
      {
        title: "Client history",
        desc: "The full interaction history is stored on the client card: statuses, notes, and the date and time of every change.",
      },
    ],
    telegramTitle: "Telegram notifications - instantly",
    telegramText:
      "A new lead, an  status change, or a manager's reminder — everything arrives right in your chat.",
  },

  howItWorks: {
    eyebrow: "Setup",
    title: "Connect your website in three steps",
    subtitle:
      "It takes a developer 5–10 minutes. No developer? We will connect it for you.",
    steps: [
      {
        title: "Add the website to your dashboard",
        description:
          "Enter the website address and the form fields: name, phone, service, date. The website gets its own Site ID.",
      },
      {
        title: "Copy the ready request",
        description:
          "The Connect leads screen already has the code with your Site ID and fields. Your developer pastes it into the form.",
      },
      {
        title: "Receive leads",
        description:
          "Every form submission becomes a lead in Lentra with the New status, and you get a Telegram message.",
      },
    ],
    screen: {
      title: "Connect leads",
      sub: "Connect your websites to Lentra and send leads directly to your CRM.",
      sitesLabel: "Websites",
      sites: [
        { name: "Bloom Studio", url: "https://bloom-studio.com", id: "cmw1b7l00m0002" },
        { name: "Bloom Academy", url: "https://bloom-academy.com", id: "cmw4k2p91a0007" },
      ],
      siteIdLabel: "Site ID",
      siteIdHint: "Use this ID when sending leads to Lentra.",
      copy: "Copy",
      copied: "Copied",
      sendLabel: "Send leads",
      sendHint: "Add this request to your website to send leads to Lentra.",
      copyCode: "Copy code",
      fieldsLabel: "Lead fields",
      fieldsHint: "These fields are configured for this website.",
      required: "Required",
      optional: "Optional",
      categoryType: "Category",
      fields: [
        { label: "Name", key: "name", type: "text", required: true },
        { label: "Phone", key: "phone", type: "text", required: true },
        { label: "Service", key: "service", type: "category", required: true },
        { label: "Date", key: "date", type: "date", required: false },
        { label: "Time", key: "time", type: "time", required: false },
      ],
    },
  },

  possibility: {
    eyebrow: "Features",
    title: "Everything for working with leads, nothing extra",
    items: [
      {
        label: "Clients and discounts",
        description:
          "One person's leads come together on a client card: contacts, notes, a personal discount and every request.",
      },
      {
        label: "Your own statuses",
        description:
          "Names and colours for your process: Booked, Awaiting payment, Lost.",
      },
      {
        label: "Telegram notifications",
        description: "Every new lead arrives in Telegram with all the form fields.",
      },
      {
        label: "Search",
        description: "Find a lead by name, phone or any other field.",
      },
      {
        label: "Several websites",
        description: "All your websites in one account, each with its own fields and statuses.",
      },
    ],
    client: {
      name: "Emma Clarke",
      phone: "+44 7700 900 123",
      discount: "10% off",
      leadsLabel: "3 leads",
      note: "Prefers morning slots, remind a day before.",
      leads: [
        { date: "5 Dec", text: "Manicure" },
        { date: "14 Nov", text: "Pedicure" },
        { date: "20 Oct", text: "Manicure" },
      ],
    },
    statuses: [
      { name: "New", color: "new" },
      { name: "In progress", color: "blue" },
      { name: "Booked", color: "green" },
      { name: "Awaiting payment", color: "yellow" },
      { name: "Lost", color: "red" },
    ],
    statusesButton: "Add status",
    telegram: {
      bot: "Lentra",
      title: "New lead · Bloom Studio",
      lines: [
        "Name: Emma Clarke",
        "Phone: +44 7700 900 123",
        "Service: Manicure",
        "Date: 5 Dec, 11:00",
      ],
      time: "10:42",
    },
    search: {
      query: "Emma",
      results: [
        { name: "Emma Clarke", meta: "+44 7700 900 123 · Bloom Studio" },
        { name: "Emma Stone", meta: "+44 7700 900 388 · Bloom Academy" },
      ],
    },
    sites: [
      { name: "Bloom Studio", url: "bloom-studio.com", count: "128" },
      { name: "Bloom Academy", url: "bloom-academy.com", count: "42" },
      { name: "Bloom Kids", url: "kids.bloom-studio.com", count: "17" },
    ],
    sitesCountLabel: "leads",
  },

  oneApiForAll: {
    eyebrow: "API",
    titleLines: ["One request,", "and the lead is in your CRM"],
    subtitle:
      "Send leads from the form on your website or from your own server. The fields are the ones you set up for the website.",
    frontendTitle: "From the website form · fetch",
    backendTitle: "From your server · cURL",
    responseLabel: "Response",
    copy: "Copy",
    copied: "Copied",
    note: "Lentra only accepts requests from your website's address: the Origin header is checked against the address in your dashboard.",
    frontendCode: `await fetch("https://www.lentra.tech/api/lead", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-site-id": "cmw1b7l00m0002",
  },
  body: JSON.stringify({
    name: "Emma Clarke",
    phone: "+44 7700 900 123",
    service: "Manicure",
    date: "2026-12-05",
    time: "11:00",
  }),
});`,
    backendCode: `curl -X POST https://www.lentra.tech/api/lead \\
  -H "Content-Type: application/json" \\
  -H "x-site-id: cmw1b7l00m0002" \\
  -H "Origin: https://bloom-studio.com" \\
  -d '{"name":"Emma Clarke","phone":"+44 7700 900 123"}'`,
    response: `{ "success": true, "message": "Lead created successfully" }`,
  },

  forAnyBusiness: {
    eyebrow: "Who it is for",
    titleLines: ["For any business", "that receives leads online"],
    cards: [
      {
        title: "Service business",
        description: "Bookings with a date and time land straight in the calendar.",
      },
      {
        title: "Online store",
        description: "Orders from a form with product, total and delivery fields.",
      },
      {
        title: "Agencies",
        description: "Every client's website in one account, each its own source.",
      },
      {
        title: "Custom websites",
        description: "Any form, landing page or service that can send a request.",
      },
    ],
    trades: [
      "Beauty salons",
      "Dental clinics",
      "Car services",
      "Online schools",
      "Fitness clubs",
      "Device repair",
      "Real estate agencies",
      "Photo studios",
      "Cleaning",
      "Law firms",
      "Travel agencies",
      "Cafés with delivery",
    ],
    pause: "Pause the ticker",
    play: "Play the ticker",
  },

  faq: {
    eyebrow: "FAQ",
    subtitle: "The short version of setup and working with Lentra.",
    contactTitle: "Didn't find an answer?",
    contactText: "Message us on Telegram, we reply within a working day.",
    contactButton: "Message us on Telegram",
    title: "Frequently asked questions",
    questions: [
      {
        question: "What is this service?",
        answer:
          "Lentra is a CRM for leads. Every inquiry from your websites automatically lands in one system where you can see the client's history, statuses, and manager notes.",
      },
      {
        question: "How do I connect my website?",
        answer:
          "Add the website in your dashboard and get its Site ID. Then your website form or your server sends leads to www.lentra.tech/api/lead, and the ready code with your Site ID and fields is already on the Connect leads screen.",
      },
      {
        question: "Can I connect multiple websites?",
        answer:
          "Yes. Each website gets its own Site ID, so leads never get mixed up: you can filter them by source and manage all your projects in a single account.",
      },
      {
        question: "Do I need programming skills?",
        answer:
          "No. If you don't have a developer — we will help you connect Lentra to your website and set up lead collection. Just leave a consultation request below.",
      },
    ],
  },

  consultation: {
    eyebrow: "Consultation",
    title: "Book a consultation",
    subtitle:
      "Leave a request — we will show Lentra in action, help you connect your website, and set up lead collection.",
    benefits: [
      "A demo tailored to your business",
      "Help with connecting your website and the API",
      "A reply within one business day",
    ],
    nameLabel: "Name *",
    namePlaceholder: "John",
    nameError: "Please enter your name",
    phoneLabel: "Phone *",
    phonePlaceholder: "+1 555 123 4567",
    phoneError: "Please enter a valid phone number",
    emailLabel: "Email",
    emailPlaceholder: "john@example.com",
    emailError: "Please enter a valid email",
    siteLabel: "Website",
    sitePlaceholder: "example.com",
    messageLabel: "Comment",
    messagePlaceholder: "Briefly describe what kind of leads you need to collect",
    submit: "Book a consultation",
    submitting: "Sending…",
    note: "By clicking the button, you agree to the processing of your data.",
    success: "Thank you! We received your request and will get in touch soon.",
    error: "Failed to send the request. Please try again or email us.",
  },

  footer: {
    brandText:
      "A CRM for leads: collect inquiries from your website, manage clients, and never lose a single lead.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features", href: "#possibility" },
          { label: "How it works", href: "#how-it-works" },
          { label: "API", href: "#api" },
        ],
      },
      // {
      //   title: "Support",
      //   links: [
      //     { label: "Documentation", href: "#api" },
      //     { label: "FAQ", href: "#faq" },
      //     { label: "Book a consultation", href: "#consultation" },
      //   ],
      // },
      // {
      //   title: "Company",
      //   links: [
      //     { label: "About Lentra", href: "#" },
      //     { label: "Terms of use", href: "#" },
      //     { label: "Privacy policy", href: "#" },
      //   ],
      // },
    ],
    rights: "All rights reserved.",
    consultationLink: "Book a consultation →",
  },

  leadFlow: {
    ariaLabel:
      "A client fills in the booking form on a studio website, the lead appears in Lentra and in Telegram, and the manager sets it to In progress and adds a note",
    siteUrl: "bloom-studio.com",
    siteBrand: "Bloom Studio",
    siteNav: ["Services", "Prices", "Contact"],
    siteTitle: "Book your manicure online",
    siteSub: "We will call you back within 10 minutes.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    phoneLabel: "Phone",
    serviceLabel: "Service",
    services: ["Manicure", "Pedicure", "Brows"],
    submit: "Book now",
    sent: "Request sent",
    packet: "New lead",
    nav: ["Leads", "All leads", "Clients", "Calendar", "Sites", "Connect"],
    search: "Search leads",
    columns: "Columns",
    statusesLabel: "Statuses",
    cols: ["Status", "Name", "Phone", "Created At", "Actions"],
    editSite: "Edit website",
    manageStatuses: "Manage statuses",
    view: "View",
    statusToastTitle: "Status updated",
    statuses: {
      new: "New",
      progress: "In progress",
      booked: "Booked",
      lost: "Lost",
    },
    rows: [
      { name: "Andrew Miller", phone: "+44 7700 900 418", status: "booked", time: "29 Nov, 09:58" },
      { name: "Irene Boyd", phone: "+44 7700 900 562", status: "progress", time: "29 Nov, 09:21" },
      { name: "Martha Green", phone: "+44 7700 900 731", status: "booked", time: "28 Nov, 18:40" },
      { name: "Sophie Lane", phone: "+44 7700 900 205", status: "lost", time: "28 Nov, 15:12" },
      { name: "Oliver Shaw", phone: "+44 7700 900 914", status: "booked", time: "27 Nov, 11:05" },
    ],
    lead: {
      name: "Emma Clarke",
      phone: "+44 7700 900 123",
      time: "10:42",
      created: "29 Nov, 10:42",
      note: "Confirmed, see you Sat",
    },
    back: "Back to leads",
    edit: "Edit",
    remove: "Delete",
    pageTitle: "Lead Details",
    received: "Received",
    receivedAt: "29 Nov 2026, 10:42",
    changedAt: "29 Nov 2026, 10:44",
    changeStatus: "Change status",
    statusMenuTitle: "Lead status",
    leadId: "ID: cmvrz68qr000f",
    fieldsTitle: "Lead data",
    notesLabel: "Manager Notes",
    notePlaceholder: "Enter notes about this lead...",
    saveNote: "Add note",
    historyLabel: "Activity history and logs",
    historyStatus: "Status changed:",
    historyCreated: "Lead received and created in the system",
    historyNote: "Note added",
    dateLabel: "Date and time",
    datePlaceholder: "Pick a date",
    dateValue: "Sat, 5 Dec",
    timeValue: "11:00",
    bookingLabel: "Booking",
    bookingValue: "Manicure · Sat, 5 Dec, 11:00",
    cal: {
      title: "Calendar",
      sub: "Appointments from your websites",
      allStatuses: "All statuses",
      today: "Today",
      period: "30 Nov – 6 Dec 2026",
      views: ["Day", "Week", "Month"],
      weekdays: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
      days: [30, 1, 2, 3, 4, 5, 6],
      count: ["appointment", "appointments", "appointments"],
      events: [
        { day: 0, hour: 10, time: "10:00", name: "Andrew Miller", status: "booked" },
        { day: 1, hour: 12, time: "12:30", name: "Irene Boyd", status: "progress" },
        { day: 2, hour: 14, time: "14:00", name: "Martha Green", status: "booked" },
        { day: 3, hour: 13, time: "13:00", name: "Sophie Lane", status: "lost" },
        { day: 4, hour: 9, time: "09:30", name: "Oliver Shaw", status: "booked" },
      ],
    },
    justNow: "just now",
    toastTitle: "New lead · Lentra",
  },

  video: {
    introKicker: "Lentra · CRM for website leads",
    introTitle: ["From your website", "to your CRM in a second"],
    captions: [
      "A client picks a service, date and time on your site",
      "The lead lands in Lentra and in Telegram at once",
      "Your manager changes the status and adds a note",
      "And the booking is already in the calendar",
    ],
    outroTitle: ["Every lead —", "in one place."],
    outroCta: "Start for free",
    outroUrl: "lentra.tech",
  },
};
