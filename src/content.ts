/**
 * ────────────────────────────────────────────────────────────────────
 *  SITE CONTENT: the single source of truth for this template.
 *
 *  Brand name, copy, navigation, prices, the ledger's rows, the words
 *  inside the drawn plates and the colours all live in this file.
 *  Components only read from it, so you can rebrand the whole site by
 *  editing the objects below (keep the shapes; they are typed in
 *  src/types.ts).
 *
 *  Order: site → theme → nav → hero → howItWorks → ledger → stop →
 *         pricing → faq → closing → footer
 *
 *  This template uses no photographs: the ribbon is drawn on canvas and
 *  the three plates are SVG, all in the colours below.
 * ────────────────────────────────────────────────────────────────────
 */
import type {
  Closing,
  Faq,
  Footer,
  Hero,
  HowItWorks,
  Ledger,
  Navigation,
  Pricing,
  Site,
  Stop,
  Theme,
} from "./types";

/* ── Brand ───────────────────────────────────────────────────────── */

export const site: Site = {
  name: "Quillo",
  title: "Quillo · Your books, kept while you sleep",
  description:
    "Quillo is bookkeeping software for small companies. It reads every receipt, matches every payment and closes the month overnight.",
  skipLink: "Skip to content",
};

/* ── Colours (applied as CSS variables at startup) ──────────────────
 * Tailwind names: bg-canvas, text-fg, bg-accent / text-accent,
 * text-accent-fg, text-deep, text-muted, border-line, border-line-strong.
 * The ribbon reads `accent` and `deep` too.
 */
export const theme: Theme = {
  colors: {
    canvas: "#f2efe8", // bone paper
    fg: "#0d0f14", // ink
    accent: "#1c39e0", // the one blue
    accentFg: "#ffffff", // text on the blue button
    deep: "#09146e", // deep blue for fine details
    muted: "#3a3d45", // muted ink for running text
  },
};

/* ── Navigation ──────────────────────────────────────────────────── */

export const nav: Navigation = {
  label: "Main",
  brand: { label: "Quillo", href: "#top" },
  links: [
    { label: "How it works", href: "#how", hideOnPhone: true },
    { label: "Pricing", href: "#pricing" },
    { label: "Sign in", href: "#" },
  ],
};

/* ── First screen ────────────────────────────────────────────────── */

export const hero: Hero = {
  headline: ["Your books,", "kept while", "you sleep."],
  cta: { label: "Start free", href: "#pricing" },
  sentence:
    "Quillo reads every receipt, matches every payment and closes the month before you open your laptop.",
};

/* ── How it works (three steps, three drawn plates) ──────────────── */

export const howItWorks: HowItWorks = {
  label: "How it works",
  statement: "Three quiet jobs, done every night.",
  steps: [
    {
      numeral: "1",
      title: "It reads the receipt.",
      text: "Forward it or take a photo. Quillo reads the payee, the date, the tax and the total, one line at a time.",
      caption: "Plate 1. A receipt, read line by line.",
    },
    {
      numeral: "2",
      title: "It finds the payment.",
      text: "Each night it pulls your bank lines and pairs every one with the receipt it belongs to.",
      caption: "Plate 2. A bank line meets its receipt.",
    },
    {
      numeral: "3",
      title: "It closes the month.",
      text: "When every line has a home, the month is closed and the books are ready for your accountant.",
      caption: "Plate 3. November, closed overnight.",
    },
  ],
  receipt: {
    vendor: "Quire Paper Co.",
    address: "12 Mill Lane, Harbour Row",
    date: "14 Nov 2026",
    time: "10:42",
    items: [
      { label: "A3 matte stock x2", amount: "48.00" },
      { label: "Archival ink", amount: "36.50" },
    ],
    tax: { label: "Tax 10%", amount: "8.45" },
    total: { label: "Total", amount: "92.95" },
    card: "Card ending 4417",
    thanks: "Thank you",
    read: [
      { label: "Payee", value: "Quire Paper Co." },
      { label: "Date", value: "14 Nov 2026" },
      { label: "Tax", value: "$8.45" },
      { label: "Total", value: "$92.95" },
    ],
    filedAs: { label: "Filed under", value: "Studio supplies" },
  },
  bank: {
    title: "Bank statement · November",
    rows: [
      { date: "13 Nov", payee: "Orrin Mobile", amount: "−68.40" },
      { date: "14 Nov", payee: "Quire Paper Co", amount: "−92.95" },
      { date: "18 Nov", payee: "Moss & Marrow", amount: "+2,250.00" },
      { date: "21 Nov", payee: "Swiftpost Couriers", amount: "−41.75" },
    ],
    matchRow: 1,
    matchLabel: "Matched",
    receiptVendor: "Quire Paper Co.",
    receiptTotal: { label: "Total", amount: "92.95" },
  },
  close: {
    month: "November 2026",
    business: "Fernhill Studio",
    weekdays: ["S", "M", "T", "W", "T", "F", "S"],
    days: 30,
    firstColumn: 0,
    stamp: "Closed",
    stampDate: "1 Dec 2026",
  },
};

/* ── The ledger (a page of a small design studio's month) ────────── */

export const ledger: Ledger = {
  label: "The ledger",
  statement: "Every line, checked against its receipt.",
  note: "A page of a small design studio's November, as Quillo kept it. One courier payment is still waiting for its receipt.",
  sheet: { business: "Fernhill Studio", period: "November 2026", page: "Page 11" },
  columns: { date: "Date", payee: "Payee", category: "Category", amount: "Amount", receipt: "Receipt" },
  rows: [
    { date: "2 Nov", payee: "Larkspur Cycles", category: "Client payment", amount: 4800, receipt: "matched" },
    { date: "3 Nov", payee: "Calder Street Studios", category: "Rent", amount: -1450, receipt: "matched" },
    { date: "5 Nov", payee: "Tessel Software", category: "Software", amount: -54, receipt: "matched" },
    { date: "9 Nov", payee: "Kestrel Print Works", category: "Printing", amount: -386.2, receipt: "matched" },
    { date: "13 Nov", payee: "Orrin Mobile", category: "Phone and internet", amount: -68.4, receipt: "matched" },
    { date: "14 Nov", payee: "Quire Paper Co.", category: "Studio supplies", amount: -92.95, receipt: "matched" },
    { date: "18 Nov", payee: "Moss & Marrow", category: "Client payment", amount: 2250, receipt: "matched" },
    { date: "21 Nov", payee: "Swiftpost Couriers", category: "Postage", amount: -41.75, receipt: "waiting" },
    { date: "24 Nov", payee: "Arlo Type Foundry", category: "Font licences", amount: -180, receipt: "matched" },
    { date: "28 Nov", payee: "Hearth Mutual", category: "Insurance", amount: -112.5, receipt: "matched" },
  ],
  matchedLabel: "Receipt matched",
  waitingLabel: "Waiting for a receipt",
  totals: { moneyIn: "Money in", moneyOut: "Money out", net: "Left over" },
  locale: "en-US",
};

/* ── What you stop doing ─────────────────────────────────────────── */

export const stop: Stop = {
  label: "What you stop doing",
  chores: [
    "Chasing receipts",
    "Typing invoices twice",
    "Matching bank lines",
    "Spreadsheets at midnight",
    "Month-end weekends",
  ],
  note: "Quillo does all five overnight and leaves you a short list of anything it could not settle.",
};

/* ── Pricing ─────────────────────────────────────────────────────── */

export const pricing: Pricing = {
  label: "Pricing",
  statement: "Two plans. Both close your month.",
  currency: "$",
  period: "a month",
  plans: [
    {
      name: "Solo",
      summary: "For one person and one business.",
      price: 19,
      features: [
        "One business, two bank accounts",
        "Receipts read from email and photos",
        "Bank lines matched every night",
        "Each month closed by the 2nd",
        "Exports for your accountant",
      ],
    },
    {
      name: "Studio",
      summary: "For a small team that shares the books.",
      price: 49,
      features: [
        "Up to five people and ten accounts",
        "Invoices sent and chased for you",
        "Payroll and contractor payments",
        "A named bookkeeper to ask",
        "Everything in Solo",
      ],
      cta: { label: "Start free", href: "#" },
    },
  ],
  note: "Your first month is free on either plan. We ask for a card only when it ends, and you can cancel before then.",
};

/* ── Questions ───────────────────────────────────────────────────── */

export const faq: Faq = {
  label: "Questions",
  title: "Questions",
  items: [
    {
      question: "Do I still need an accountant?",
      answer:
        "Keep yours. Quillo keeps the books tidy all year, so your accountant starts the year end with clean, matched records instead of a box of paper. Invite them in at no cost.",
    },
    {
      question: "How does Quillo read my receipts?",
      answer:
        "Forward them to your own Quillo address or take a photo with your phone. Quillo reads the payee, date, tax and total, then files each receipt against the bank line it belongs to.",
    },
    {
      question: "What happens when it is not sure?",
      answer:
        "It asks. Anything it cannot match waits on a short list for the morning, with the one question it needs you to answer.",
    },
    {
      question: "Can I leave and take my books with me?",
      answer:
        "Yes. Export every ledger, report and receipt as spreadsheets and PDFs at any time, on either plan.",
    },
  ],
};

/* ── Closing ─────────────────────────────────────────────────────── */

export const closing: Closing = {
  lines: ["Sleep well.", "Quillo closes", "the month."],
  cta: { label: "Start free", href: "#" },
  sentence: "Your first month is free. Bring one bank account and a pile of receipts.",
};

/* ── Footer ──────────────────────────────────────────────────────── */

export const footer: Footer = {
  label: "Footer",
  links: [
    { label: "How it works", href: "#how" },
    { label: "The ledger", href: "#ledger" },
    { label: "Pricing", href: "#pricing" },
    { label: "Questions", href: "#faq" },
  ],
  copyright: "© 2026 Quillo. Bookkeeping for small companies.",
};
