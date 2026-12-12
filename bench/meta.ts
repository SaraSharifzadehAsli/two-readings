/**
 * The benchmark: 16 functions whose doc comment allows two readings, and 8 of
 * the same functions with the comment made precise ("clear" cases).
 *
 * For every case:
 *   file    bench/cases/<id>.ts, the function as a developer would see it
 *   other   bench/other/<other>.ts, the same function under the reading the
 *           code does not follow (for clear cases, the reading the comment rules out)
 *   phrase  the words that allow two readings (clear cases: the words that settle it)
 *   known   arguments on which the two readings give different results
 *   pre     the inputs the comment allows; inputs outside it do not count
 */

const hhmm = (t: unknown) => typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const ymd = (t: unknown) => typeof t === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t) && !isNaN(Date.parse(`${t}T00:00:00Z`));
const whole = (n: unknown, min: number) => typeof n === "number" && Number.isInteger(n) && n >= min;
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

export type Kind = "ambiguous" | "clear";

export interface Case {
  id: string;
  fn: string;
  kind: Kind;
  other: string;
  phrase: string;
  known: unknown[];
  pre: (...args: any[]) => boolean;
}

const preIsOpen = (o: unknown, c: unknown, t: unknown) => hhmm(o) && hhmm(c) && hhmm(t) && mins(o as string) < mins(c as string);
const preFee = (km: unknown) => typeof km === "number" && Number.isFinite(km) && km >= 0;
const preCoupon = (items: unknown, fee: unknown, p: unknown) => whole(items, 0) && whole(fee, 0) && typeof p === "number" && p >= 0 && p <= 100;
const preValid = (e: unknown, n: unknown) => ymd(e) && typeof n === "string" && ymd(n.slice(0, 10)) && /^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/.test(n);
const prePage = (d: unknown, p: unknown, s: unknown) => Array.isArray(d) && whole(p, 1) && whole(s, 1);
const preMatches = (a: unknown, b: unknown) => typeof a === "string" && typeof b === "string";
const preEta = (m: unknown) => whole(m, 1);
const preBlocks = (b: unknown) =>
  Array.isArray(b) && b.every((x) => Array.isArray(x) && x.length === 2 && whole(x[0], 0) && whole(x[1], 0) && x[0] <= x[1]);

export const CASES: Case[] = [
  { id: "is-open", fn: "isOpen", kind: "ambiguous", other: "is-open", phrase: "open at the given time", known: ["10:00", "22:00", "22:00"], pre: preIsOpen },
  { id: "delivery-fee", fn: "deliveryFee", kind: "ambiguous", other: "delivery-fee", phrase: "each extra kilometre costs 5,000 toman", known: [4.5], pre: preFee },
  { id: "pay-after-coupon", fn: "payAfterCoupon", kind: "ambiguous", other: "pay-after-coupon", phrase: "off the order total", known: [200000, 20000, 10], pre: preCoupon },
  { id: "coupon-valid", fn: "couponValid", kind: "ambiguous", other: "coupon-valid", phrase: "valid until its expiry date", known: ["2027-01-05", "2027-01-05T12:00"], pre: preValid },
  { id: "page-of", fn: "pageOf", kind: "ambiguous", other: "page-of", phrase: "page `page`", known: [["a", "b", "c", "d"], 1, 2], pre: prePage },
  {
    id: "split-bill", fn: "splitBill", kind: "ambiguous", other: "split-bill", phrase: "evenly ... in whole toman", known: [100, 3],
    pre: (t: unknown, p: unknown) => whole(t, 0) && whole(p, 1),
  },
  {
    id: "top-rated", fn: "topRated", kind: "ambiguous", other: "top-rated", phrase: "the `n` highest-rated restaurants",
    known: [[{ name: "Kababi", rating: 5 }, { name: "Pizza", rating: 4 }, { name: "Sushi", rating: 4 }], 2],
    pre: (l: unknown, n: unknown) => Array.isArray(l) && l.every((r) => r && typeof r.name === "string" && typeof r.rating === "number") && whole(n, 1),
  },
  { id: "matches", fn: "matches", kind: "ambiguous", other: "matches", phrase: "contains the search text", known: ["Pizza Margherita", "pizza"], pre: preMatches },
  { id: "eta-label", fn: "etaLabel", kind: "ambiguous", other: "eta-label", phrase: "rounded to 5 minutes", known: [21], pre: preEta },
  { id: "merge-blocks", fn: "mergeBlocks", kind: "ambiguous", other: "merge-blocks", phrase: "overlap or touch", known: [[[1, 3], [4, 5]]], pre: preBlocks },
  {
    id: "recent-orders", fn: "recentOrders", kind: "ambiguous", other: "recent-orders", phrase: "the last `days` days",
    known: [[{ id: "a", date: "2026-12-05" }], "2026-12-12", 7],
    pre: (o: unknown, t: unknown, d: unknown) =>
      Array.isArray(o) && ymd(t) && whole(d, 1) && o.every((x) => x && typeof x.id === "string" && ymd(x.date) && x.date <= (t as string)),
  },
  {
    id: "prep-minutes", fn: "prepMinutes", kind: "ambiguous", other: "prep-minutes", phrase: "each extra item", known: [[{ prep: 10, qty: 3 }]],
    pre: (l: unknown) => Array.isArray(l) && l.length >= 1 && l.every((x) => x && typeof x.prep === "number" && x.prep >= 0 && whole(x.qty, 1)),
  },
  { id: "clean-address", fn: "cleanAddress", kind: "ambiguous", other: "clean-address", phrase: "extra spaces", known: ["  Vali Asr   St  "], pre: (s: unknown) => typeof s === "string" },
  {
    id: "can-cancel", fn: "canCancel", kind: "ambiguous", other: "can-cancel", phrase: "within 5 minutes", known: ["12:00", "12:05"],
    pre: (p: unknown, n: unknown) => hhmm(p) && hhmm(n) && mins(n as string) >= mins(p as string),
  },
  {
    id: "sort-by-price", fn: "sortByPrice", kind: "ambiguous", other: "sort-by-price", phrase: "sorts dishes by price",
    known: [[{ name: "Kabab", price: 300000 }, { name: "Salad", price: 90000 }]],
    pre: (d: unknown) => Array.isArray(d) && d.every((x) => x && typeof x.name === "string" && typeof x.price === "number"),
  },
  { id: "initials", fn: "initials", kind: "ambiguous", other: "initials", phrase: "each word", known: ["Ghormeh-Sabzi Special"], pre: (s: unknown) => typeof s === "string" },

  { id: "is-open-clear", fn: "isOpen", kind: "clear", other: "is-open", phrase: "until `close` (not included)", known: ["10:00", "22:00", "22:00"], pre: preIsOpen },
  { id: "delivery-fee-clear", fn: "deliveryFee", kind: "clear", other: "delivery-fee", phrase: "every started kilometre", known: [4.5], pre: preFee },
  { id: "pay-after-coupon-clear", fn: "payAfterCoupon", kind: "clear", other: "pay-after-coupon", phrase: "off the items total only", known: [200000, 20000, 10], pre: preCoupon },
  { id: "coupon-valid-clear", fn: "couponValid", kind: "clear", other: "coupon-valid", phrase: "up to and including its expiry date", known: ["2027-01-05", "2027-01-05T12:00"], pre: preValid },
  { id: "page-of-clear", fn: "pageOf", kind: "clear", other: "page-of", phrase: "numbered from 1", known: [["a", "b", "c", "d"], 1, 2], pre: prePage },
  { id: "matches-clear", fn: "matches", kind: "clear", other: "matches", phrase: "ignoring upper and lower case", known: ["Pizza Margherita", "pizza"], pre: preMatches },
  { id: "eta-label-clear", fn: "etaLabel", kind: "clear", other: "eta-label", phrase: "nearest multiple of 5", known: [21], pre: preEta },
  { id: "merge-blocks-clear", fn: "mergeBlocks", kind: "clear", other: "merge-blocks", phrase: "starts exactly where the other ends", known: [[[1, 3], [4, 5]]], pre: preBlocks },
];

export const caseById = (id: string): Case => {
  const c = CASES.find((x) => x.id === id);
  if (!c) throw new Error(`unknown case ${id}`);
  return c;
};
