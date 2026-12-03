/**
 * Shapes for everything in src/content.ts.
 * Edit content.ts, not this file, unless you are adding a brand-new field.
 */

export type Link = {
  label: string;
  /** "#pricing" scrolls to a section; "/path" or "https://…" navigates. */
  href: string;
};

export type Site = {
  name: string;
  /** Browser tab title (also mirror it in index.html for SEO). */
  title: string;
  /** Meta description (also mirror it in index.html for SEO). */
  description: string;
  /** The words of the "Skip to content" link. */
  skipLink: string;
};

export type ThemeColors = {
  /** Page background: bone paper. */
  canvas: string;
  /** Ink: text, rules, line drawings. */
  fg: string;
  /** The one blue: the button, the ribbon, ticks, strikes, the stamp. */
  accent: string;
  /** Text on the blue button. */
  accentFg: string;
  /** Deep blue for fine details (a few ribbon threads, small notes). */
  deep: string;
  /** Muted ink for running text (keep 4.5:1 or more on canvas). */
  muted: string;
};

export type Theme = { colors: ThemeColors };

export type NavLink = Link & {
  /** Hidden on phones, so the top bar keeps two links there. */
  hideOnPhone?: boolean;
};

export type Navigation = {
  /** The wordmark at the top left; its href goes to the top of the page. */
  brand: Link;
  links: NavLink[];
  label: string;
};

export type Hero = {
  /** One string per line of the headline (three short lines). */
  headline: string[];
  cta: Link;
  sentence: string;
};

/* ── How it works: three steps, each with its own drawn plate ─────── */

export type Step = {
  numeral: string;
  title: string;
  text: string;
  /** Caption under the plate, as in a printed manual. */
  caption: string;
};

export type ReceiptLine = { label: string; amount: string };

/** A field Quillo read off the receipt, e.g. { label: "Payee", value: "Quire Paper Co." }. */
export type ReadField = { label: string; value: string };

/** Plate 1: the receipt that Quillo reads line by line. */
export type Receipt = {
  vendor: string;
  address: string;
  date: string;
  time: string;
  items: ReceiptLine[];
  tax: ReceiptLine;
  total: ReceiptLine;
  card: string;
  thanks: string;
  /**
   * What Quillo read, shown beside the receipt as it reads. In this order:
   * from the vendor line, the date line, the tax line and the total line.
   */
  read: [ReadField, ReadField, ReadField, ReadField];
  /** Where the receipt was filed, shown last. */
  filedAs: ReadField;
};

export type BankLine = { date: string; payee: string; amount: string };

/** Plate 2: a bank line matched to the same receipt with a drawn stroke. */
export type BankMatch = {
  title: string;
  rows: BankLine[];
  /** Which row (0-based) is matched to the receipt. */
  matchRow: number;
  matchLabel: string;
  /** The small receipt on the right: its vendor and total. */
  receiptVendor: string;
  receiptTotal: ReceiptLine;
};

/** Plate 3: the month, stamped closed. */
export type MonthClose = {
  month: string;
  business: string;
  /** Seven single letters, starting with the first column. */
  weekdays: string[];
  days: number;
  /** Column (0-based) of the 1st of the month. */
  firstColumn: number;
  stamp: string;
  stampDate: string;
};

export type HowItWorks = {
  label: string;
  statement: string;
  steps: [Step, Step, Step];
  receipt: Receipt;
  bank: BankMatch;
  close: MonthClose;
};

/* ── The ledger ───────────────────────────────────────────────────── */

export type LedgerRow = {
  date: string;
  payee: string;
  category: string;
  /** Money in is positive, money out negative. */
  amount: number;
  receipt: "matched" | "waiting";
};

export type Ledger = {
  label: string;
  statement: string;
  note: string;
  sheet: { business: string; period: string; page: string };
  columns: { date: string; payee: string; category: string; amount: string; receipt: string };
  rows: LedgerRow[];
  matchedLabel: string;
  waitingLabel: string;
  totals: { moneyIn: string; moneyOut: string; net: string };
  /** Intl locale used to write amounts, e.g. "en-US". */
  locale: string;
};

/* ── What you stop doing ──────────────────────────────────────────── */

export type Stop = {
  label: string;
  /** Each chore is set very large and struck through once in view. */
  chores: string[];
  note: string;
};

/* ── Pricing ──────────────────────────────────────────────────────── */

export type Plan = {
  name: string;
  summary: string;
  /** Whole currency units a month. */
  price: number;
  /** Exactly five short lines. */
  features: string[];
  /** The page's one button style; give it to one plan only. */
  cta?: Link;
};

export type Pricing = {
  label: string;
  statement: string;
  currency: string;
  period: string;
  plans: [Plan, Plan];
  note: string;
};

/* ── Questions ────────────────────────────────────────────────────── */

export type FaqItem = { question: string; answer: string };

export type Faq = {
  label: string;
  title: string;
  items: FaqItem[];
};

/* ── Closing and footer ───────────────────────────────────────────── */

export type Closing = {
  /** One string per line of the closing line. */
  lines: string[];
  cta: Link;
  sentence: string;
};

export type Footer = {
  links: Link[];
  copyright: string;
  label: string;
};
