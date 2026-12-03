import { motion, type Variants } from "motion/react";
import { ledger } from "../../content";
import { EASE_OUT, IN_VIEW } from "../../lib/motion";
import { ledgerAmount } from "../../lib/money";
import type { LedgerRow } from "../../types";
import { Rise } from "../ui/Rise";
import { RunningHead } from "../ui/RunningHead";

/**
 * The ledger: a real table set as a page of a ledger book, with a double blue margin rule and blue ruled lines.
 * Rows are written in once as the section scrolls in; the totals are worked out from the rows.
 */
const body: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const line: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export function Ledger() {
  const { rows, columns, locale } = ledger;
  const moneyIn = rows.filter((r) => r.amount > 0).reduce((sum, r) => sum + r.amount, 0);
  const moneyOut = rows.filter((r) => r.amount < 0).reduce((sum, r) => sum + r.amount, 0);
  const net = moneyIn + moneyOut;
  const totalsDelay = 0.15 + rows.length * 0.09 + 0.2;

  return (
    <section id="ledger" aria-labelledby="ledger-title" className="px-gutter pt-[clamp(120px,14vw,240px)]">
      <RunningHead label={ledger.label} aside={ledger.sheet.page} />

      <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Rise className="lg:col-span-4">
          <h2
            id="ledger-title"
            className="m-0 max-w-[12ch] font-display text-[clamp(40px,4.8vw,84px)] leading-[0.96] font-semibold tracking-[-0.02em] text-balance opsz-96"
          >
            {ledger.statement}
          </h2>
          <p className="mt-8 mb-0 max-w-[36ch] text-[16px] leading-[1.55] text-muted">{ledger.note}</p>
        </Rise>

        <div className="lg:col-span-8 lg:col-start-5 lg:pt-3">
          <table className="ledger-table">
            <caption className="pb-4 text-left caption-top">
              <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span className="font-display text-[clamp(20px,1.8vw,26px)] font-semibold tracking-[-0.01em]">
                  {ledger.sheet.business}
                </span>
                <span className="text-[14px] text-muted">{ledger.sheet.period}</span>
              </span>
            </caption>
            <thead>
              <tr className="border-t-[1.5px] border-fg">
                <th scope="col" className="col-date">
                  {columns.date}
                </th>
                <th scope="col" className="col-payee">
                  {columns.payee}
                </th>
                <th scope="col" className="col-category">
                  {columns.category}
                </th>
                <th scope="col" className="col-amount">
                  {columns.amount}
                </th>
                <th scope="col" className="col-receipt">
                  <span className="sr-only">{columns.receipt}</span>
                </th>
              </tr>
            </thead>
            <motion.tbody initial="hidden" whileInView="shown" viewport={IN_VIEW} variants={body}>
              {rows.map((row) => (
                <motion.tr key={`${row.date}-${row.payee}`} variants={line}>
                  <Row row={row} />
                </motion.tr>
              ))}
            </motion.tbody>
            <motion.tfoot
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={IN_VIEW}
              transition={{ delay: totalsDelay, duration: 0.8 }}
            >
              <Total label={ledger.totals.moneyIn} value={ledgerAmount(moneyIn, locale, false)} />
              <Total label={ledger.totals.moneyOut} value={ledgerAmount(moneyOut, locale)} />
              <Total label={ledger.totals.net} value={ledgerAmount(net, locale, false)} grand />
            </motion.tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

function Row({ row }: { row: LedgerRow }) {
  const waiting = row.receipt === "waiting";
  return (
    <>
      <td className="col-date text-[14px] text-muted">{row.date}</td>
      <td className="col-payee">
        <span className="block text-[16px] leading-[1.3] font-medium">{row.payee}</span>
        <span className="block text-[13px] leading-[1.35] text-muted sm:hidden">{row.category}</span>
        {waiting && (
          <span aria-hidden="true" className="mt-0.5 block text-[13px] leading-[1.35] font-medium text-deep">
            {ledger.waitingLabel}
          </span>
        )}
      </td>
      <td className="col-category text-[15px] text-muted">{row.category}</td>
      <td className="col-amount text-[16px]">{ledgerAmount(row.amount, ledger.locale)}</td>
      <td className="col-receipt">
        {waiting ? <Waiting /> : <Tick />}
        <span className="sr-only">{waiting ? ledger.waitingLabel : ledger.matchedLabel}</span>
      </td>
    </>
  );
}

function Total({ label, value, grand = false }: { label: string; value: string; grand?: boolean }) {
  return (
    <tr className={grand ? "grand" : undefined}>
      <td className="col-date" />
      <th scope="row" className="col-payee text-[15px] font-medium">
        {label}
      </th>
      <td className="col-category" />
      <td className="col-amount text-[16px]">{value}</td>
      <td className="col-receipt" />
    </tr>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mx-auto block size-4">
      <path
        d="M3 8.5 6.5 12 13 4.5"
        className="fill-none stroke-accent"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Waiting() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mx-auto block size-4">
      <circle cx="8" cy="8" r="5.5" className="fill-none stroke-deep" strokeWidth={1.4} strokeDasharray="2.2 2.2" />
    </svg>
  );
}
