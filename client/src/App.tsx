import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown, ArrowRight, BadgeCheck, Banknote, Check, ChevronDown, ChevronLeft,
  ChevronRight, Crown, Flame, Footprints, Gem, Gift, Heart, Maximize2, Minus, Moon,
  Gauge, Minimize2, Orbit, PackageCheck, Palette, Pause, PersonStanding, Play, Plus, RefreshCcw, RotateCcw, RotateCw, Search,
  ShieldCheck, ShoppingBag, Star, Sun, Timer, Trash2, Truck, X, Zap, ZoomIn,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api } from "./api";
import heroImg from "./assets/hero.webp";
import runnerImg from "./assets/runner.webp";
import hightopImg from "./assets/hightop.webp";
import streetImg from "./assets/street.webp";
import macroImg from "./assets/macro.webp";
import unboxImg from "./assets/unbox.webp";
import nightImg from "./assets/night.webp";
import standImg from "./assets/stand.webp";
import labRealImg from "./assets/lab-real.webp";
import walkF0 from "./assets/walk-f0.webp";
import walkF1 from "./assets/walk-f1.webp";
import walkF2 from "./assets/walk-f2.webp";
import walkF3 from "./assets/walk-f3.webp";
import walkF4 from "./assets/walk-f4.webp";
import walkF5 from "./assets/walk-f5.webp";
import runF0 from "./assets/run-f0.webp";
import runF1 from "./assets/run-f1.webp";
import runF2 from "./assets/run-f2.webp";
import runF3 from "./assets/run-f3.webp";
import runF4 from "./assets/run-f4.webp";
import runF5 from "./assets/run-f5.webp";
import spinAerox0 from "./assets/spin-aerox-0.webp";
import spinAerox1 from "./assets/spin-aerox-1.webp";
import spinAerox2 from "./assets/spin-aerox-2.webp";
import spinAerox3 from "./assets/spin-aerox-3.webp";
import spinAerox4 from "./assets/spin-aerox-4.webp";
import spinAerox5 from "./assets/spin-aerox-5.webp";
import spinAerox6 from "./assets/spin-aerox-6.webp";
import spinAerox7 from "./assets/spin-aerox-7.webp";
import spinAerox8 from "./assets/spin-aerox-8.webp";
import spinAerox9 from "./assets/spin-aerox-9.webp";
import spinAerox10 from "./assets/spin-aerox-10.webp";
import spinAerox11 from "./assets/spin-aerox-11.webp";
import spinAerox12 from "./assets/spin-aerox-12.webp";
import spinAerox13 from "./assets/spin-aerox-13.webp";
import spinAerox14 from "./assets/spin-aerox-14.webp";
import spinAerox15 from "./assets/spin-aerox-15.webp";
import spinFlame0 from "./assets/spin-flame-0.webp";
import spinFlame1 from "./assets/spin-flame-1.webp";
import spinFlame2 from "./assets/spin-flame-2.webp";
import spinFlame3 from "./assets/spin-flame-3.webp";
import spinFlame4 from "./assets/spin-flame-4.webp";
import spinFlame5 from "./assets/spin-flame-5.webp";
import spinFlame6 from "./assets/spin-flame-6.webp";
import spinFlame7 from "./assets/spin-flame-7.webp";
import spinFlame8 from "./assets/spin-flame-8.webp";
import spinFlame9 from "./assets/spin-flame-9.webp";
import spinFlame10 from "./assets/spin-flame-10.webp";
import spinFlame11 from "./assets/spin-flame-11.webp";
import spinFlame12 from "./assets/spin-flame-12.webp";
import spinFlame13 from "./assets/spin-flame-13.webp";
import spinFlame14 from "./assets/spin-flame-14.webp";
import spinFlame15 from "./assets/spin-flame-15.webp";
import spinCourt0 from "./assets/spin-court-0.webp";
import spinCourt1 from "./assets/spin-court-1.webp";
import spinCourt2 from "./assets/spin-court-2.webp";
import spinCourt3 from "./assets/spin-court-3.webp";
import spinCourt4 from "./assets/spin-court-4.webp";
import spinCourt5 from "./assets/spin-court-5.webp";
import spinCourt6 from "./assets/spin-court-6.webp";
import spinCourt7 from "./assets/spin-court-7.webp";
import spinCourt8 from "./assets/spin-court-8.webp";
import spinCourt9 from "./assets/spin-court-9.webp";
import spinCourt10 from "./assets/spin-court-10.webp";
import spinCourt11 from "./assets/spin-court-11.webp";
import spinCourt12 from "./assets/spin-court-12.webp";
import spinCourt13 from "./assets/spin-court-13.webp";
import spinCourt14 from "./assets/spin-court-14.webp";
import spinCourt15 from "./assets/spin-court-15.webp";

/* Real stride frames (6-phase gait cycles, shoes fully in frame) and
   16-angle turntable frames (22.5° steps, scale/baseline normalised onto
   one studio backdrop) for the drag-to-rotate 360° studio view. */
const WALK_FRAMES = [walkF0, walkF1, walkF2, walkF3, walkF4, walkF5];
const RUN_FRAMES = [runF0, runF1, runF2, runF3, runF4, runF5];
const SPIN_AEROX = [spinAerox0, spinAerox1, spinAerox2, spinAerox3, spinAerox4, spinAerox5, spinAerox6, spinAerox7, spinAerox8, spinAerox9, spinAerox10, spinAerox11, spinAerox12, spinAerox13, spinAerox14, spinAerox15];
const SPIN_FLAME = [spinFlame0, spinFlame1, spinFlame2, spinFlame3, spinFlame4, spinFlame5, spinFlame6, spinFlame7, spinFlame8, spinFlame9, spinFlame10, spinFlame11, spinFlame12, spinFlame13, spinFlame14, spinFlame15];
const SPIN_COURT = [spinCourt0, spinCourt1, spinCourt2, spinCourt3, spinCourt4, spinCourt5, spinCourt6, spinCourt7, spinCourt8, spinCourt9, spinCourt10, spinCourt11, spinCourt12, spinCourt13, spinCourt14, spinCourt15];

const FIELDS = actionFields<typeof Actions>();

type Lang = "en" | "bn";
type Theme = "dark" | "light";
type ViewMode = "studio" | "stand" | "walk" | "run";
type Category = "running" | "street";

/* ── Colourways ──
   Only the shoe's coloured part changes: each colourway is a target hue
   applied selectively to pixels near the shoe's own base hue (see
   ShoeImage). Background, skin, clothes, white/black parts and the site
   accent never change. */
const BRAND = "#c8f31d";
interface Colour { key: string; en: string; bn: string; targetHue: number; swatch: string }
const COLOURS: Colour[] = [
  { key: "volt",    en: "Volt Lime",       bn: "ভোল্ট লাইম",       targetHue: 80,  swatch: "#b7e62e" },
  { key: "jade",    en: "Jade Green",      bn: "জেড গ্রিন",         targetHue: 158, swatch: "#1fae7a" },
  { key: "glacier", en: "Glacier Blue",    bn: "গ্লেসিয়ার ব্লু",    targetHue: 197, swatch: "#2fb9e8" },
  { key: "violet",  en: "Nebula Violet",   bn: "নেবুলা ভায়োলেট",   targetHue: 258, swatch: "#8b5cf6" },
  { key: "magenta", en: "Phantom Magenta", bn: "ফ্যান্টম ম্যাজেন্টা", targetHue: 316, swatch: "#e83ec0" },
  { key: "ember",   en: "Ember Orange",    bn: "এম্বার অরেঞ্জ",     targetHue: 25,  swatch: "#f97316" },
];

interface Product {
  id: string; name: string; bn: string; cat: Category; price: number; was?: number;
  img: string; baseHue: number; hueFull: number; hueFade: number; spin: string[]; colour: number; rating: number; reviews: number;
  badge?: { en: string; bn: string }; limited?: boolean; soldOut: string[];
  descEn: string; descBn: string;
}
const SIZES = ["6", "7", "8", "9", "10", "11"];
const PRODUCTS: Product[] = [
  { id: "aerox-volt", name: "AEROX VOLT", bn: "এরোএক্স ভোল্ট", cat: "running", price: 8490, was: 10990, img: heroImg, baseHue: 78, hueFull: 24, hueFade: 46, spin: SPIN_AEROX, colour: 0, rating: 4.9, reviews: 412, badge: { en: "Bestseller", bn: "বেস্টসেলার" }, soldOut: ["6"], descEn: "Air-cushion heel, featherlight knit. Our flagship.", descBn: "এয়ার-কুশন হিল, হালকা নিট। আমাদের ফ্ল্যাগশিপ।" },
  { id: "flame-runner", name: "FLAME RUNNER", bn: "ফ্লেম রানার", cat: "running", price: 6490, was: 7990, img: runnerImg, baseHue: 2, hueFull: 32, hueFade: 58, spin: SPIN_FLAME, colour: 5, rating: 4.8, reviews: 268, badge: { en: "New", bn: "নতুন" }, soldOut: [], descEn: "Gradient knit, spring-loaded foam sole.", descBn: "গ্রেডিয়েন্ট নিট, স্প্রিংয়ের মতো ফোম সোল।" },
  { id: "court-royal", name: "COURT ROYAL HIGH", bn: "কোর্ট রয়্যাল হাই", cat: "street", price: 9490, img: hightopImg, baseHue: 232, hueFull: 30, hueFade: 54, spin: SPIN_COURT, colour: 2, rating: 4.9, reviews: 187, badge: { en: "Limited", bn: "লিমিটেড" }, limited: true, soldOut: ["11"], descEn: "Premium leather high-top. Court to street.", descBn: "প্রিমিয়াম লেদার হাই-টপ। কোর্ট থেকে রাস্তা।" },
  { id: "aerox-glacier", name: "AEROX GLACIER", bn: "এরোএক্স গ্লেসিয়ার", cat: "running", price: 8490, img: heroImg, baseHue: 78, hueFull: 24, hueFade: 46, spin: SPIN_AEROX, colour: 2, rating: 4.8, reviews: 154, soldOut: [], descEn: "AeroX cushioning in ice blue.", descBn: "বরফ-নীল রঙে AeroX-এর কুশনিং।" },
  { id: "nebula-runner", name: "NEBULA RUNNER", bn: "নেবুলা রানার", cat: "running", price: 6990, was: 8490, img: runnerImg, baseHue: 2, hueFull: 32, hueFade: 58, spin: SPIN_FLAME, colour: 3, rating: 4.7, reviews: 121, soldOut: ["6", "11"], descEn: "Cosmic violet. Made for night streets.", descBn: "মহাজাগতিক বেগুনি। রাতের শহরের জন্য।" },
  { id: "court-ember", name: "COURT EMBER", bn: "কোর্ট এম্বার", cat: "street", price: 8990, was: 10490, img: hightopImg, baseHue: 232, hueFull: 30, hueFade: 54, spin: SPIN_COURT, colour: 5, rating: 4.8, reviews: 98, soldOut: [], descEn: "Burning-orange leather statement.", descBn: "জ্বলন্ত অরেঞ্জ লেদারের স্টেটমেন্ট।" },
  { id: "aerox-phantom", name: "AEROX PHANTOM", bn: "এরোএক্স ফ্যান্টম", cat: "street", price: 8990, img: heroImg, baseHue: 78, hueFull: 24, hueFade: 46, spin: SPIN_AEROX, colour: 4, rating: 5.0, reviews: 76, badge: { en: "Limited", bn: "লিমিটেড" }, limited: true, soldOut: ["7"], descEn: "300 pairs only. Never again.", descBn: "মাত্র ৩০০ জোড়া। আর আসবে না।" },
  { id: "court-jade", name: "COURT JADE", bn: "কোর্ট জেড", cat: "street", price: 7990, img: hightopImg, baseHue: 232, hueFull: 30, hueFade: 54, spin: SPIN_COURT, colour: 1, rating: 4.7, reviews: 143, badge: { en: "New", bn: "নতুন" }, soldOut: [], descEn: "Jade leather, clean white panels.", descBn: "জেড লেদার, সাদা প্যানেল।" },
];
const MODELS = ["aerox-volt", "flame-runner", "court-royal"];
const DROP_AT = new Date("2026-12-20T20:00:00+06:00").getTime();
const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;
const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/* ── Copy ── */
const T = {
  en: {
    collection: "Collection", tryOn: "Try-On Studio", drop: "Limited Drop", vip: "VIP Club",
    heroKicker: "Premium Edition 2026", heroSub: "Air-cushion tech. Limited colourways. Dhaka → all Bangladesh.",
    addBag: "Add to Bag", viewCollection: "View Collection", size: "Size (UK)", soldOut: "sold out",
    reviews: "reviews", freeDelivery: "Free delivery ৳5,000+", cod: "Cash on delivery",
    studioTitle: "SEE IT ON YOU.", studioSub: "Pick a colour. Stand, walk, run, spin it 360° — before you buy.",
    modes: { studio: "Studio 360°", stand: "Standing", walk: "Walking", run: "Running" } as Record<ViewMode, string>,
    spinHint: "Drag to rotate 360°", rotateLeft: "Rotate left 45 degrees", rotateRight: "Rotate right 45 degrees",
    colour: "Colour", model: "Model", dragHint: "Drag to rotate", zoom: "Zoom",
    play: "Play motion", pause: "Pause motion", resetView: "Reset view",
    fullscreen: "View full screen", prevShoe: "Previous shoe", nextShoe: "Next shoe",
    tapShoe: "Tap any shoe for full screen",
    collectionTitle: "THE COLLECTION", all: "All", running: "Running", street: "Street", limited: "Limited",
    search: "Search… e.g. AeroX", pop: "Most popular", low: "Price: low → high", high: "Price: high → low",
    wishlist: "Wishlist", nothing: "Nothing here yet.", showAll: "Show all", off: "off", add: "Add",
    dropKicker: "Limited drop — 20 Dec, 8 PM", dropSub: "Last Phantom batch. 300 pairs only.",
    dropLive: "Drop is live!", days: "Days", hours: "Hrs", mins: "Min", secs: "Sec",
    orderNow: "Order now", saveWishlist: "Save to wishlist",
    craftTitle: "DETAILS YOU CAN FEEL.",
    craft: [["Carbon + Air", "Hand-checked stitching"], ["Premium Unboxing", "Gift box + authenticity card"], ["Dhaka Nights", "Street campaign 2026"]] as [string, string][],
    stats: [["12,000+", "pairs delivered"], ["64", "districts reached"], ["4.9/5", "average rating"], ["24 hrs", "Dhaka delivery"]] as [string, string][],
    perks: [["Fast delivery", "Dhaka 24 hrs · nationwide 2–3 days"], ["Cash on delivery", "Pay when it arrives"], ["7-day exchange", "Wrong size? Swap free"], ["100% original", "Authenticity card in every box"]] as [string, string][],
    streetSays: "STREET SAYS.", bought: "bought",
    vipSub: "The more you buy, the more you unlock.",
    vipTiers: [["SILVER", "From your first order", ["5% VIP discount", "Drop alerts first", "৳300 birthday gift"]], ["GOLD", "৳15,000+ spent", ["10% VIP discount", "Free delivery always", "1-hr early drop access", "Free premium socks"]], ["BLACK", "৳40,000+ spent", ["15% VIP discount", "Guaranteed limited pair", "Personal stylist", "Exclusive events"]]] as [string, string, string[]][],
    mostPopular: "Most popular", join: "Join", joinClub: "club",
    vipNeed: (tier: string, need: string, have: string) => `${tier} needs ${need}+ spent — you're at ${have}`,
    vipJoined: (tier: string) => `Welcome to ${tier} VIP — benefits start on your next order!`,
    contactPh: "Email or mobile number", notify: "Notify me",
    dropTitle: "NEXT DROP, FIRST.", dropNews: "New drop every Friday. First order: 10% off with STRYDE10.",
    subscribed: "Done! You'll hear about the next drop first.",
    faqTitle: "QUESTIONS.",
    faqs: [["How fast is delivery?", "Dhaka within 24 hours, elsewhere 2–3 working days. Free over ৳5,000, otherwise ৳120."], ["Wrong size?", "Free exchange within 7 days for unworn pairs — just share your order code."], ["How do I pay?", "Cash on delivery, bKash or Nagad. Check the pair first, then pay."], ["100% original?", "Yes — every pair ships in a premium gift box with a serial-numbered authenticity card."]] as [string, string][],
    sizeGuide: "Size guide", footLength: "Foot length", qty: "Quantity",
    decrease: "Decrease quantity", increase: "Increase quantity", close: "Close",
    yourBag: "YOUR BAG", checkout: "CHECKOUT", orderDone: "ORDER DONE", bagEmpty: "Your bag is empty.",
    pastOrders: "Past orders", pairs: "pairs", promoPh: "Promo code (STRYDE10)", apply: "Apply",
    promoOk: "10% discount applied!", promoBad: "That code doesn't work. Try STRYDE10.",
    subtotal: "Subtotal", discount: "Discount", delivery: "Delivery", free: "Free", total: "Total",
    freeHint: (n: string) => `Add ${n} more for free delivery!`,
    name: "Your name", phone: "Mobile number", address: "Full address", payment: "Payment",
    namePh: "e.g. Rajon Ahmed", addressPh: "House, road, area, district",
    codShort: "Cash on delivery", bkash: "bKash", nagad: "Nagad",
    payNote: (m: string) => `We'll call with the ${m} number after confirming your order.`,
    totalPay: "Total to pay", back: "Back", confirmOrder: "Confirm order", sending: "Sending order…",
    orderOk: "Order placed!", orderNo: "Order", orderNote: "We'll call to confirm. Dhaka 24 hrs, elsewhere 2–3 days.",
    keepShopping: "Keep shopping", viewBag: "View bag",
    errName: "Please enter your name.", errPhone: "Enter a valid 11-digit number (starts with 01).",
    errAddress: "Please enter your full address.", errOrder: "Order failed — check details and retry.",
    added: (name: string, size: string) => `${name} (UK ${size}) added to bag`,
    wishOn: (name: string) => `${name} saved to wishlist`, wishOff: (name: string) => `${name} removed from wishlist`,
    remove: "Remove from bag", clearWishFilter: "Clear wishlist filter",
    home: "STRYDE home", openBag: "Open bag", viewWishlist: "View wishlist",
    lightMode: "Switch to light mode", darkMode: "Switch to dark mode", language: "ভাষা: বাংলা করুন",
    details: (name: string) => `View ${name} details`, colourway: (name: string) => `Colour: ${name}`,
    wishToggle: (name: string) => `Save or remove ${name} in wishlist`,
    addNamed: (name: string) => `Add ${name} to bag`,
    limitedBatch: "Limited batch — selling fast", instalment: (n: string) => `or ${n}/month × 6 · gift box included`,
    footer: "© 2026 STRYDE — Dhaka, Bangladesh.",
    skip: "Skip to studio", colourLab: "Colour Lab", labTitle: "DESIGN YOUR PAIR.",
    labSub: "Upper, sole, laces, accent — colour each part. Only the shoe changes, never the page.",
    parts: { upper: "Upper", sole: "Sole", laces: "Laces", accent: "Accent" } as Record<LabPart, string>,
    custom: "Custom", colorways: "Colorways", resetColours: "Reset colours",
    addDesign: "Add this design to bag", customDesign: "Custom design", labAlt: "Your customised STRYDE sneaker design",
    angle: "Rotation angle", autoRotate: "Auto-rotate", speed: "Speed",
    enterFs: "Enter true fullscreen", exitFs: "Exit fullscreen",
    fsBlocked: "Fullscreen was blocked by the browser.",
  },
  bn: {
    collection: "কালেকশন", tryOn: "ট্রাই-অন স্টুডিও", drop: "লিমিটেড ড্রপ", vip: "VIP ক্লাব",
    heroKicker: "প্রিমিয়াম এডিশন ২০২৬", heroSub: "এয়ার-কুশন প্রযুক্তি। লিমিটেড কালার। ঢাকা → সারা বাংলাদেশ।",
    addBag: "কার্টে যোগ করুন", viewCollection: "কালেকশন দেখুন", size: "সাইজ (UK)", soldOut: "স্টক শেষ",
    reviews: "রিভিউ", freeDelivery: "৳5,000+ অর্ডারে ফ্রি ডেলিভারি", cod: "ক্যাশ অন ডেলিভারি",
    studioTitle: "পায়ে পরলে কেমন?", studioSub: "কালার বেছে নিন। দাঁড়ানো, হাঁটা, দৌড়, 360° ঘুরিয়ে — কেনার আগেই দেখুন।",
    modes: { studio: "স্টুডিও 360°", stand: "দাঁড়ানো", walk: "হাঁটা", run: "দৌড়ানো" } as Record<ViewMode, string>,
    spinHint: "ড্র্যাগ করে 360° ঘোরান", rotateLeft: "বামে 45° ঘোরান", rotateRight: "ডানে 45° ঘোরান",
    colour: "কালার", model: "মডেল", dragHint: "ড্র্যাগ করে ঘোরান", zoom: "জুম",
    play: "মোশন চালান", pause: "মোশন থামান", resetView: "ভিউ রিসেট করুন",
    fullscreen: "ফুল স্ক্রিনে দেখুন", prevShoe: "আগের জুতা", nextShoe: "পরের জুতা",
    tapShoe: "যেকোনো জুতায় ট্যাপ করলেই ফুল স্ক্রিন",
    collectionTitle: "কালেকশন", all: "সব", running: "রানিং", street: "স্ট্রিট", limited: "লিমিটেড",
    search: "খুঁজুন… যেমন AeroX", pop: "জনপ্রিয় আগে", low: "দাম: কম → বেশি", high: "দাম: বেশি → কম",
    wishlist: "উইশলিস্ট", nothing: "এখানে এখনো কিছু নেই।", showAll: "সব দেখুন", off: "ছাড়", add: "যোগ করুন",
    dropKicker: "লিমিটেড ড্রপ — ২০ ডিসেম্বর, রাত ৮টা", dropSub: "Phantom-এর শেষ ব্যাচ। মাত্র ৩০০ জোড়া।",
    dropLive: "ড্রপ এখন লাইভ!", days: "দিন", hours: "ঘণ্টা", mins: "মিনিট", secs: "সেকেন্ড",
    orderNow: "এখনই অর্ডার করুন", saveWishlist: "উইশলিস্টে রাখুন",
    craftTitle: "ডিটেইলেই প্রিমিয়াম।",
    craft: [["কার্বন + এয়ার", "প্রতিটা সেলাই হাতে যাচাই"], ["প্রিমিয়াম আনবক্সিং", "গিফট বক্স + অথেনটিসিটি কার্ড"], ["ঢাকার রাত", "স্ট্রিট ক্যাম্পেইন ২০২৬"]] as [string, string][],
    stats: [["12,000+", "জোড়া ডেলিভারি"], ["64", "জেলায় পৌঁছেছে"], ["4.9/5", "গড় রেটিং"], ["24 ঘণ্টা", "ঢাকায় ডেলিভারি"]] as [string, string][],
    perks: [["দ্রুত ডেলিভারি", "ঢাকায় 24 ঘণ্টা · সারা দেশে 2–3 দিন"], ["ক্যাশ অন ডেলিভারি", "পণ্য হাতে পেয়ে টাকা দিন"], ["7 দিনের এক্সচেঞ্জ", "সাইজ না মিললে ফ্রি বদলি"], ["100% অরিজিনাল", "প্রতিটা বক্সে অথেনটিসিটি কার্ড"]] as [string, string][],
    streetSays: "কাস্টমাররা যা বলেন।", bought: "কিনেছেন",
    vipSub: "যত বেশি কিনবেন, তত বেশি সুবিধা।",
    vipTiers: [["SILVER", "প্রথম অর্ডারেই", ["5% VIP ছাড়", "ড্রপের খবর সবার আগে", "জন্মদিনে ৳300 গিফট"]], ["GOLD", "৳15,000+ কেনাকাটায়", ["10% VIP ছাড়", "সব অর্ডারে ফ্রি ডেলিভারি", "ড্রপে 1 ঘণ্টা আগাম অ্যাক্সেস", "ফ্রি প্রিমিয়াম মোজা"]], ["BLACK", "৳40,000+ কেনাকাটায়", ["15% VIP ছাড়", "লিমিটেড ড্রপে গ্যারান্টিড জোড়া", "পার্সোনাল স্টাইলিস্ট", "এক্সক্লুসিভ ইভেন্ট"]]] as [string, string, string[]][],
    mostPopular: "সবচেয়ে জনপ্রিয়", join: "যোগ দিন", joinClub: "ক্লাবে",
    vipNeed: (tier: string, need: string, have: string) => `${tier} টিয়ারের জন্য ${need}+ কেনাকাটা লাগবে — আপনার এখন ${have}`,
    vipJoined: (tier: string) => `${tier} VIP ক্লাবে স্বাগতম — সুবিধা পরের অর্ডার থেকেই!`,
    contactPh: "ইমেইল বা মোবাইল নম্বর", notify: "জানান",
    dropTitle: "পরের ড্রপ, সবার আগে।", dropNews: "প্রতি শুক্রবার নতুন ড্রপ। প্রথম অর্ডারে STRYDE10 কোডে 10% ছাড়।",
    subscribed: "হয়ে গেছে! পরের ড্রপের খবর সবার আগে পাবেন।",
    faqTitle: "প্রশ্নোত্তর।",
    faqs: [["ডেলিভারি পেতে কতদিন?", "ঢাকায় 24 ঘণ্টা, বাইরে 2–3 কর্মদিবস। ৳5,000+ অর্ডারে ফ্রি, অন্যথায় ৳120।"], ["সাইজ না মিললে?", "7 দিনের মধ্যে অব্যবহৃত জোড়া ফ্রি এক্সচেঞ্জ — শুধু অর্ডার কোড জানালেই হবে।"], ["পেমেন্ট কীভাবে?", "ক্যাশ অন ডেলিভারি, বিকাশ ও নগদ। পণ্য যাচাই করে তারপর টাকা দিন।"], ["100% অরিজিনাল তো?", "হ্যাঁ — প্রতিটা জোড়া প্রিমিয়াম গিফট বক্সে সিরিয়ালসহ অথেনটিসিটি কার্ডসহ আসে।"]] as [string, string][],
    sizeGuide: "সাইজ গাইড", footLength: "পায়ের দৈর্ঘ্য", qty: "পরিমাণ",
    decrease: "পরিমাণ কমান", increase: "পরিমাণ বাড়ান", close: "বন্ধ করুন",
    yourBag: "আপনার ব্যাগ", checkout: "চেকআউট", orderDone: "অর্ডার সম্পন্ন", bagEmpty: "ব্যাগ খালি।",
    pastOrders: "আগের অর্ডার", pairs: "জোড়া", promoPh: "প্রোমো কোড (STRYDE10)", apply: "প্রয়োগ",
    promoOk: "10% ছাড় প্রয়োগ হয়েছে!", promoBad: "এই কোডটি কাজ করছে না। STRYDE10 চেষ্টা করুন।",
    subtotal: "সাবটোটাল", discount: "ছাড়", delivery: "ডেলিভারি", free: "ফ্রি", total: "মোট",
    freeHint: (n: string) => `আর ${n} কিনলেই ডেলিভারি ফ্রি!`,
    name: "আপনার নাম", phone: "মোবাইল নম্বর", address: "সম্পূর্ণ ঠিকানা", payment: "পেমেন্ট মাধ্যম",
    namePh: "যেমন: রজন আহমেদ", addressPh: "বাসা, রোড, এলাকা, জেলা",
    codShort: "ক্যাশ অন ডেলিভারি", bkash: "বিকাশ", nagad: "নগদ",
    payNote: (m: string) => `অর্ডার কনফার্মের পর ফোনে ${m} নম্বর জানিয়ে দেওয়া হবে।`,
    totalPay: "মোট পরিশোধ", back: "ফিরুন", confirmOrder: "অর্ডার নিশ্চিত করুন", sending: "অর্ডার পাঠানো হচ্ছে…",
    orderOk: "অর্ডার সফল!", orderNo: "অর্ডার নম্বর", orderNote: "ফোনে কনফার্ম করা হবে। ঢাকায় 24 ঘণ্টা, বাইরে 2–3 দিন।",
    keepShopping: "আরও কেনাকাটা করুন", viewBag: "কার্ট দেখুন",
    errName: "আপনার নাম লিখুন।", errPhone: "সঠিক 11 ডিজিটের নম্বর দিন (01 দিয়ে শুরু)।",
    errAddress: "সম্পূর্ণ ঠিকানা লিখুন।", errOrder: "অর্ডার পাঠানো যায়নি — তথ্য দেখে আবার চেষ্টা করুন।",
    added: (name: string, size: string) => `${name} (UK ${size}) কার্টে যোগ হয়েছে`,
    wishOn: (name: string) => `${name} উইশলিস্টে সেভ হয়েছে`, wishOff: (name: string) => `${name} উইশলিস্ট থেকে সরানো হয়েছে`,
    remove: "কার্ট থেকে সরান", clearWishFilter: "উইশলিস্ট ফিল্টার বন্ধ করুন",
    home: "STRYDE হোম", openBag: "কার্ট খুলুন", viewWishlist: "উইশলিস্ট দেখুন",
    lightMode: "লাইট মোডে যান", darkMode: "ডার্ক মোডে যান", language: "Switch language to English",
    details: (name: string) => `${name} বিস্তারিত দেখুন`, colourway: (name: string) => `কালার: ${name}`,
    wishToggle: (name: string) => `${name} উইশলিস্টে রাখুন বা সরান`,
    addNamed: (name: string) => `${name} কার্টে যোগ করুন`,
    limitedBatch: "লিমিটেড ব্যাচ — দ্রুত শেষ হয়", instalment: (n: string) => `কিস্তিতে ${n}/মাস × 6 · গিফট বক্সসহ`,
    footer: "© 2026 STRYDE — ঢাকা, বাংলাদেশ।",
    skip: "স্টুডিওতে যান", colourLab: "কালার ল্যাব", labTitle: "নিজের জোড়া ডিজাইন করুন।",
    labSub: "আপার, সোল, ফিতা, অ্যাকসেন্ট — প্রতিটি অংশের রং বেছে নিন। শুধু জুতাই বদলাবে, পেজ নয়।",
    parts: { upper: "আপার", sole: "সোল", laces: "ফিতা", accent: "অ্যাকসেন্ট" } as Record<LabPart, string>,
    custom: "কাস্টম", colorways: "রঙের সেট", resetColours: "রং রিসেট করুন",
    addDesign: "এই ডিজাইন কার্টে যোগ করুন", customDesign: "কাস্টম ডিজাইন", labAlt: "আপনার কাস্টমাইজ করা STRYDE জুতার ডিজাইন",
    angle: "ঘোরানোর কোণ", autoRotate: "অটো-রোটেট", speed: "গতি",
    enterFs: "আসল ফুলস্ক্রিন চালু করুন", exitFs: "ফুলস্ক্রিন বন্ধ করুন",
    fsBlocked: "ব্রাউজার ফুলস্ক্রিন আটকে দিয়েছে।",
  },
} as const;

/* ── Colour Lab ──
   Per-part colouring on a photorealistic shoe photo: upper / sole /
   laces / accent each have preset swatches and a custom picker, plus
   one-tap colorways. The base photo (lab-real.webp) is shot with each
   part in its own saturated colour (royal-blue upper, yellow sole,
   lime laces, magenta accent) on a transparent cutout, so the WebGL
   renderer below can recolour each part realistically — knit texture,
   stitching, shading and highlights preserved — while the page theme
   never follows the colours. */
type LabPart = "upper" | "sole" | "laces" | "accent";
type LabColours = Record<LabPart, string>;
const LAB_PARTS: LabPart[] = ["upper", "sole", "laces", "accent"];
const LAB_DEFAULT: LabColours = { upper: "#1b2436", sole: "#f2efe9", laces: "#e9e5dc", accent: "#ff5b3a" };
const LAB_WAYS: { en: string; bn: string; colours: LabColours }[] = [
  { en: "Ember", bn: "এম্বার", colours: LAB_DEFAULT },
  { en: "Volt", bn: "ভোল্ট", colours: { upper: "#141a02", sole: "#f2efe9", laces: "#c8f31d", accent: "#c8f31d" } },
  { en: "Glacier", bn: "গ্লেসিয়ার", colours: { upper: "#e6eef6", sole: "#ffffff", laces: "#9ccbe6", accent: "#2a8fd0" } },
  { en: "Moss", bn: "মস", colours: { upper: "#24392e", sole: "#ece6d4", laces: "#d4c9a0", accent: "#e2a93b" } },
  { en: "Orchid", bn: "অর্কিড", colours: { upper: "#3a2147", sole: "#f6e8f2", laces: "#f0c9e4", accent: "#c45bf0" } },
  { en: "Graphite", bn: "গ্রাফাইট", colours: { upper: "#2a2b30", sole: "#d9dade", laces: "#ffffff", accent: "#8aa0ff" } },
];
const LAB_PRESETS = ["#1b2436", "#2a2b30", "#f2efe9", "#ffffff", "#c8f31d", "#ff5b3a", "#e2a93b", "#2f9e6e", "#2a8fd0", "#6a5cff", "#c45bf0", "#141416"];
const HEX_RE = /^#[0-9a-f]{6}$/i;

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, DROP_AT - now);
  return { live: diff === 0, days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, mins: Math.floor(diff / 60000) % 60, secs: Math.floor(diff / 1000) % 60 };
}
const stored = (key: string, fallback: string) => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};

/* ── Selective shoe recolour ──
   Changing colour must change ONLY the shoe's coloured part — never the
   background, skin, clothes or the white/black parts of the shoe. A tiny
   shared WebGL renderer shifts the hue of pixels whose hue sits near the
   shoe's base hue and that are properly saturated; every other pixel is
   passed through untouched. Results are cached as blob URLs, so each
   (photo, colourway) pair is rendered once on the GPU. */
const recolorCache = new Map<string, Promise<string>>();
const imageCache = new Map<string, Promise<HTMLImageElement>>();
let glState: {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  tex: WebGLTexture;
  uBase: WebGLUniformLocation | null;
  uShift: WebGLUniformLocation | null;
  uFull: WebGLUniformLocation | null;
  uFade: WebGLUniformLocation | null;
} | null | undefined;
let recolorQueue: Promise<unknown> = Promise.resolve();

function loadImage(src: string): Promise<HTMLImageElement> {
  let cached = imageCache.get(src);
  if (!cached) {
    cached = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    imageCache.set(src, cached);
  }
  return cached;
}

function initGL() {
  if (glState !== undefined) return glState;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true });
    if (!gl) { glState = null; return glState; }
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER,
      "attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }");
    const fs = compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTex;
      uniform float uBase; uniform float uShift; uniform float uFull; uniform float uFade;
      vec3 rgb2hsv(vec3 c){
        vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
        vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
        vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
        float d = q.x - min(q.w, q.y);
        float e = 1.0e-10;
        return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
      }
      vec3 hsv2rgb(vec3 c){
        vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
        vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
        return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
      }
      void main(){
        vec4 tex = texture2D(uTex, vUv);
        vec3 hsv = rgb2hsv(tex.rgb);
        float dist = abs(fract(hsv.x - uBase + 0.5) - 0.5);
        float mask = (1.0 - smoothstep(uFull, uFade, dist))
          * smoothstep(0.16, 0.42, hsv.y)
          * smoothstep(0.02, 0.10, hsv.z);
        hsv.x = fract(hsv.x + uShift * mask);
        hsv.y = clamp(hsv.y * (1.0 + 0.18 * mask), 0.0, 1.0);
        gl_FragColor = vec4(hsv2rgb(hsv), tex.a);
      }`);
    if (!vs || !fs) { glState = null; return glState; }
    const prog = gl.createProgram();
    if (!prog) { glState = null; return glState; }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { glState = null; return glState; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture();
    if (!tex) { glState = null; return glState; }
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    glState = {
      canvas, gl, tex,
      uBase: gl.getUniformLocation(prog, "uBase"),
      uShift: gl.getUniformLocation(prog, "uShift"),
      uFull: gl.getUniformLocation(prog, "uFull"),
      uFade: gl.getUniformLocation(prog, "uFade"),
    };
  } catch {
    glState = null;
  }
  return glState;
}

async function renderRecolor(src: string, baseHue: number, targetHue: number, full: number, fade: number, maxDim = 1152): Promise<string> {
  const img = await loadImage(src);
  const st = initGL();
  if (!st) return src;
  const { canvas, gl } = st;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.bindTexture(gl.TEXTURE_2D, st.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.uniform1f(st.uBase, baseHue / 360);
  gl.uniform1f(st.uShift, (targetHue - baseHue) / 360);
  gl.uniform1f(st.uFull, full / 360);
  gl.uniform1f(st.uFade, fade / 360);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return new Promise<string>((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob ? URL.createObjectURL(blob) : canvas.toDataURL("image/webp", 0.92)),
      "image/webp", 0.92,
    );
  });
}

function recoloredSrc(src: string, baseHue: number, targetHue: number, full: number, fade: number, maxDim = 1152): Promise<string> {
  const shift = ((targetHue - baseHue + 540) % 360) - 180;
  if (Math.abs(shift) < 3) return Promise.resolve(src);
  const key = `${src}|${baseHue}|${targetHue}|${full}|${fade}|${maxDim}`;
  let cached = recolorCache.get(key);
  if (!cached) {
    cached = recolorQueue.then(() => renderRecolor(src, baseHue, targetHue, full, fade, maxDim));
    recolorQueue = cached.catch(() => undefined);
    recolorCache.set(key, cached);
  }
  return cached;
}

/* A shoe photo whose coloured part — and only that part — follows the
   selected colourway. Shows the original instantly, then swaps in the
   recoloured render; on a colour change the previous render stays until
   the new one is ready, so there is never a flash. */
function ShoeImage({ src, alt, baseHue, targetHue, full = 24, fade = 46, maxDim = 1152, className, style }: {
  src: string; alt: string; baseHue: number; targetHue: number;
  full?: number; fade?: number; maxDim?: number; className?: string; style?: CSSProperties;
}) {
  const [display, setDisplay] = useState(src);
  const [prevSrc, setPrevSrc] = useState(src);
  if (prevSrc !== src) { setPrevSrc(src); setDisplay(src); }
  useEffect(() => {
    let live = true;
    recoloredSrc(src, baseHue, targetHue, full, fade, maxDim)
      .then((url) => { if (live) setDisplay(url); })
      .catch(() => undefined);
    return () => { live = false; };
  }, [src, baseHue, targetHue, full, fade, maxDim]);
  return <img src={display} alt={alt} draggable={false} className={className} style={style} />;
}

/* On-foot shoe base hues differ per scene (walk/stand volt ~72°, the
   night-run knit reads greener ~108°) — measured from the frames. */
const ON_FOOT = {
  walk: { baseHue: 72, full: 24, fade: 46 },
  run: { baseHue: 108, full: 26, fade: 48 },
  stand: { baseHue: 72, full: 24, fade: 46 },
};

/* ── Colour Lab photorealistic recolour ──
   Each part of the base photo sits at a known hue (measured from the
   image). A pixel is assigned to its nearest part hue, then colourised
   to that part's chosen colour: target hue/saturation with the photo's
   own lightness remapped around the target, so a navy upper still shows
   knit shading, a white sole keeps its foam texture and shadows, and
   neutral parts (lining, eyelets, specular highlights) stay untouched. */
const LAB_BASE_HUES: Record<LabPart, number> = { upper: 224, sole: 46, laces: 74, accent: 326 };
const labCache = new Map<string, Promise<string>>();
let labGL: {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  tex: WebGLTexture;
  uniforms: Record<LabPart, WebGLUniformLocation | null>;
} | null | undefined;

function hexToHsl(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  const l = (mx + mn) / 2;
  if (d === 0) return [0, 0, l];
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  if (h < 0) h += 6;
  return [h / 6, s, l];
}

function initLabGL() {
  if (labGL !== undefined) return labGL;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, alpha: true });
    if (!gl) { labGL = null; return labGL; }
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER,
      "attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }");
    const fs = compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTex;
      uniform vec3 uUpper; uniform vec3 uSole; uniform vec3 uLaces; uniform vec3 uAccent;
      vec3 rgb2hsv(vec3 c){
        vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
        vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
        vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
        float d = q.x - min(q.w, q.y);
        return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1.0e-10)), d / (q.x + 1.0e-10), q.x);
      }
      vec3 hsl2rgb(vec3 c){
        vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
        return c.z + c.y * (rgb - 0.5) * (1.0 - abs(2.0 * c.z - 1.0));
      }
      float partWeight(float hue, float baseDeg){
        float dist = abs(fract(hue - baseDeg / 360.0 + 0.5) - 0.5) * 360.0;
        float w = max(0.0, 1.0 - dist / 48.0);
        return w * w * w * w * w * w;
      }
      vec3 partColour(vec3 target, float light){
        float lo = clamp(target.z + (light - 0.45) * 0.55, 0.015, 0.97);
        return hsl2rgb(vec3(target.x, target.y, lo));
      }
      void main(){
        vec4 tex = texture2D(uTex, vUv);
        vec3 hsv = rgb2hsv(tex.rgb);
        float mx = max(max(tex.r, tex.g), tex.b);
        float mn = min(min(tex.r, tex.g), tex.b);
        float light = (mx + mn) * 0.5;
        float gate = smoothstep(0.14, 0.38, hsv.y) * smoothstep(0.03, 0.12, hsv.z);
        float wU = partWeight(hsv.x, ${LAB_BASE_HUES.upper}.0);
        float wS = partWeight(hsv.x, ${LAB_BASE_HUES.sole}.0);
        float wL = partWeight(hsv.x, ${LAB_BASE_HUES.laces}.0);
        float wA = partWeight(hsv.x, ${LAB_BASE_HUES.accent}.0);
        float total = max(wU + wS + wL + wA, 1.0e-6);
        vec3 coloured = (partColour(uUpper, light) * wU
          + partColour(uSole, light) * wS
          + partColour(uLaces, light) * wL
          + partColour(uAccent, light) * wA) / total;
        gl_FragColor = vec4(mix(tex.rgb, coloured, gate), tex.a);
      }`);
    if (!vs || !fs) { labGL = null; return labGL; }
    const prog = gl.createProgram();
    if (!prog) { labGL = null; return labGL; }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { labGL = null; return labGL; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture();
    if (!tex) { labGL = null; return labGL; }
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    labGL = {
      canvas, gl, tex,
      uniforms: {
        upper: gl.getUniformLocation(prog, "uUpper"),
        sole: gl.getUniformLocation(prog, "uSole"),
        laces: gl.getUniformLocation(prog, "uLaces"),
        accent: gl.getUniformLocation(prog, "uAccent"),
      },
    };
  } catch {
    labGL = null;
  }
  return labGL;
}

async function renderLabShoe(colours: LabColours): Promise<string> {
  const img = await loadImage(labRealImg);
  const st = initLabGL();
  if (!st) return labRealImg;
  const { canvas, gl } = st;
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.bindTexture(gl.TEXTURE_2D, st.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  for (const part of LAB_PARTS) {
    const [h, s, l] = hexToHsl(colours[part]);
    gl.uniform3f(st.uniforms[part], h, s, l);
  }
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return new Promise<string>((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob ? URL.createObjectURL(blob) : canvas.toDataURL("image/webp", 0.92)),
      "image/webp", 0.92,
    );
  });
}

/* Own queue on its own canvas: a colour change in the Lab must never
   wait behind the studio turntable's frame recolours. */
let labQueue: Promise<unknown> = Promise.resolve();
function labShoeSrc(colours: LabColours): Promise<string> {
  const key = LAB_PARTS.map((part) => colours[part].toLowerCase()).join(",");
  let cached = labCache.get(key);
  if (!cached) {
    cached = labQueue.then(() => renderLabShoe(colours));
    labQueue = cached.catch(() => undefined);
    labCache.set(key, cached);
  }
  return cached;
}

/* The real shoe, recoloured per part. The previous render stays on
   screen until the new colour is ready, so dragging the custom colour
   picker never flashes the base photo. */
function LabShoe({ colours, alt }: { colours: LabColours; alt: string }) {
  const [display, setDisplay] = useState("");
  const key = LAB_PARTS.map((part) => colours[part]).join(",");
  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => {
      labShoeSrc(colours)
        .then((url) => { if (live) setDisplay(url); })
        .catch(() => undefined);
    }, display ? 40 : 0);
    return () => { live = false; clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (
    <div role="img" aria-label={alt} className="relative aspect-[1438/783] w-full">
      {display && (
        <img src={display} alt="" draggable={false}
          className="absolute inset-0 h-full w-full select-none object-contain"
          style={{ filter: "drop-shadow(0 30px 28px rgba(0,0,0,.32))" }} />
      )}
    </div>
  );
}

/* ── Studio 360° turntable ──
   Drag with mouse or finger to rotate the shoe a full circle: 16 real
   angles (22.5° steps) crossfaded with eased blending, velocity-tracked
   inertia on release, gentle auto-rotate after a few idle seconds
   (pauses on hover / while dragging / when paused), keyboard arrows and
   ±45° nudge buttons. Frames are normalised onto one studio backdrop at
   a fixed 4:3, so the shoe stays the same size, centred and fully
   visible on every device; on taller stages it letterboxes into a
   matching spotlight backdrop instead of cropping. */
function SpinView({ product, colour, alt, playing = true, zoom = 1, spinHint, rotateLeft, rotateRight, angleLabel, autoLabel, resetLabel }: {
  product: Product; colour: Colour; alt: string; playing?: boolean; zoom?: number;
  spinHint: string; rotateLeft: string; rotateRight: string;
  angleLabel: string; autoLabel: string; resetLabel: string;
}) {
  const reduced = typeof window !== "undefined"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = product.spin;
  const step = 360 / frames.length;
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRef = useRef(true);
  autoRef.current = autoRotate;
  const [interacted, setInteracted] = useState(false);
  const angleRef = useRef(0);
  const velocityRef = useRef(0); // deg per ms, for inertia
  const targetRef = useRef<number | null>(null); // nudge tween destination
  const autoSpeedRef = useRef(0); // deg per ms, ramps up when idle
  const lastInteractRef = useRef(0);
  const hoverRef = useRef(false);
  const dragRef = useRef<{ id: number; lastX: number; lastT: number; width: number } | null>(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const applyAngle = (deg: number) => {
    angleRef.current = deg;
    setAngle(deg);
  };
  const markInteract = () => {
    lastInteractRef.current = performance.now();
    autoSpeedRef.current = 0;
  };

  /* Preload every angle so a fast drag never shows a blank frame. */
  useEffect(() => {
    for (const src of frames) { const img = new Image(); img.src = src; }
  }, [frames]);

  /* One rAF loop drives inertia, nudge tweens and idle auto-rotate. */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      if (!dragRef.current && dt > 0) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - angleRef.current;
          if (Math.abs(diff) < 0.05) {
            applyAngle(targetRef.current);
            targetRef.current = null;
          } else {
            applyAngle(angleRef.current + diff * (1 - Math.exp(-dt / 95)));
          }
        } else if (Math.abs(velocityRef.current) > 0.004) {
          applyAngle(angleRef.current + velocityRef.current * dt);
          velocityRef.current *= Math.exp(-dt / 340);
        } else if (
          playingRef.current && autoRef.current && !hoverRef.current
          && now - lastInteractRef.current > 2600
        ) {
          autoSpeedRef.current = Math.min(0.015, autoSpeedRef.current + dt * 0.000012);
          applyAngle(angleRef.current + autoSpeedRef.current * dt);
        } else {
          autoSpeedRef.current = 0;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const nudge = (dir: 1 | -1) => {
    markInteract();
    setInteracted(true);
    velocityRef.current = 0;
    const base = targetRef.current ?? angleRef.current;
    targetRef.current = base + dir * 45;
    if (reduced) { applyAngle(targetRef.current); targetRef.current = null; }
  };

  const norm = ((angle % 360) + 360) % 360;
  const pos = norm / step;
  const i0 = Math.floor(pos) % frames.length;
  const i1 = (i0 + 1) % frames.length;
  const frac = pos - Math.floor(pos);
  const blend = frac * frac * (3 - 2 * frac); // smoothstep crossfade
  const frameImg = (i: number, opacity: number, z: number) => (
    <ShoeImage key={frames[i]} src={frames[i] ?? product.img} alt={i === i0 ? alt : ""}
      baseHue={product.baseHue} targetHue={colour.targetHue}
      full={product.hueFull} fade={product.hueFade} maxDim={1080}
      className="absolute inset-0 h-full w-full select-none object-contain"
      style={{ opacity, zIndex: z }} />
  );

  return (
    <div className="spin-stage absolute inset-0 overflow-hidden bg-black" role="slider" tabIndex={0}
      aria-label={`${alt} — ${spinHint}`} aria-valuemin={0} aria-valuemax={360}
      aria-valuenow={Math.round(norm)} aria-valuetext={`${Math.round(norm)}°`}
      style={{ cursor: dragging ? "grabbing" : "grab" }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") hoverRef.current = true; }}
      onPointerLeave={() => { hoverRef.current = false; }}
      onPointerDown={(e) => {
        if (e.button !== undefined && e.button > 0) return;
        dragRef.current = {
          id: e.pointerId, lastX: e.clientX, lastT: performance.now(),
          width: e.currentTarget.clientWidth || 1,
        };
        targetRef.current = null;
        velocityRef.current = 0;
        markInteract();
        setDragging(true);
        setInteracted(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== e.pointerId) return;
        const now = performance.now();
        const dt = Math.max(1, now - drag.lastT);
        const dDeg = ((e.clientX - drag.lastX) / drag.width) * 400;
        drag.lastX = e.clientX;
        drag.lastT = now;
        velocityRef.current = velocityRef.current * 0.55 + (dDeg / dt) * 0.45;
        markInteract();
        applyAngle(angleRef.current + dDeg);
      }}
      onPointerUp={(e) => {
        if (dragRef.current?.id !== e.pointerId) return;
        dragRef.current = null;
        setDragging(false);
        markInteract();
        if (reduced) velocityRef.current = 0;
        velocityRef.current = Math.max(-1.6, Math.min(1.6, velocityRef.current));
      }}
      onPointerCancel={() => {
        dragRef.current = null;
        velocityRef.current = 0;
        setDragging(false);
        markInteract();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); nudge(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); nudge(-1); }
        if (e.key === "Home") { e.preventDefault(); markInteract(); targetRef.current = Math.round(angleRef.current / 360) * 360; }
      }}>
      {/* Studio backdrop: spotlight + floor, matches the frames' own set */}
      <div className="absolute inset-0" aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 42%, rgba(255,255,255,.13), rgba(255,255,255,0) 62%)," +
            "linear-gradient(180deg, #0a0a0c 0%, #050506 58%, #0c0c0e 78%, #060607 100%)",
        }} />
      <div className="absolute inset-0" style={{ transform: `scale(${zoom})`, transition: "transform .35s cubic-bezier(.22,1,.36,1)" }}>
        {frameImg(i0, 1, 1)}
        {blend > 0.001 && frameImg(i1, blend, 2)}
      </div>
      {/* Turntable chrome: nudge buttons, degree readout, angle track */}
      <div className="absolute inset-x-0 bottom-3.5 z-10 flex flex-col items-center gap-2 px-4 sm:bottom-4">
        <div className="flex items-center gap-1 rounded-full bg-black/55 p-1 text-white shadow-lg ring-1 ring-white/15 backdrop-blur-md">
          <button type="button" aria-label={rotateLeft} onPointerDown={(e) => e.stopPropagation()}
            onClick={() => nudge(-1)}
            className="grid size-9 place-items-center rounded-full transition hover:bg-white/15 active:scale-90">
            <RotateCcw className="size-4" />
          </button>
          <span className="flex min-w-16 items-center justify-center gap-1.5 px-1 text-xs font-bold tabular-nums">
            <Orbit className="size-3.5" style={{ color: BRAND }} />
            {Math.round(norm)}°
            {!interacted && <span className="hidden font-semibold text-white/85 min-[480px]:inline">· {spinHint}</span>}
          </span>
          <button type="button" aria-label={rotateRight} onPointerDown={(e) => e.stopPropagation()}
            onClick={() => nudge(1)}
            className="grid size-9 place-items-center rounded-full transition hover:bg-white/15 active:scale-90">
            <RotateCw className="size-4" />
          </button>
          <span className="mx-0.5 h-5 w-px bg-white/20" aria-hidden />
          <button type="button" aria-label={autoLabel} aria-pressed={autoRotate}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => {
              const next = !autoRotate;
              setAutoRotate(next);
              if (next) lastInteractRef.current = performance.now() - 3000;
              else autoSpeedRef.current = 0;
            }}
            className={`grid size-9 place-items-center rounded-full transition active:scale-90 ${autoRotate ? "text-black" : "hover:bg-white/15"}`}
            style={autoRotate ? { background: BRAND } : undefined}>
            <Orbit className="size-4" />
          </button>
          <button type="button" aria-label={resetLabel} onPointerDown={(e) => e.stopPropagation()}
            onClick={() => {
              markInteract();
              velocityRef.current = 0;
              targetRef.current = Math.round(angleRef.current / 360) * 360;
              if (reduced) { applyAngle(targetRef.current); targetRef.current = null; }
            }}
            className="grid size-9 place-items-center rounded-full transition hover:bg-white/15 active:scale-90">
            <RefreshCcw className="size-4" />
          </button>
        </div>
        <input type="range" min={0} max={359} step={1} value={Math.round(norm)} aria-label={angleLabel}
          onPointerDown={(e) => e.stopPropagation()}
          onChange={(e) => {
            markInteract();
            setInteracted(true);
            velocityRef.current = 0;
            targetRef.current = null;
            applyAngle(Number(e.target.value));
          }}
          className="angle-range w-[min(420px,64%)]" />
        {!interacted && (
          <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur min-[480px]:hidden">
            ⟷ {spinHint}
          </span>
        )}
        <div className="flex w-[min(420px,72%)] items-end gap-[3px]" aria-hidden>
          {frames.map((src, i) => {
            const d = Math.min(Math.abs(i - pos), frames.length - Math.abs(i - pos));
            const active = Math.max(0, 1 - d);
            return (
              <span key={src} className="flex-1 rounded-full"
                style={{
                  height: `${3 + active * 7}px`,
                  background: active > 0.5 ? BRAND : `rgba(255,255,255,${0.18 + active * 0.4})`,
                }} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* On-foot / studio stage. Studio is the drag-to-rotate 360° turntable;
   walk and run play real stride frames (no interpolated ghosting) fully
   inside the frame over a blurred backdrop, so both shoes are always
   completely visible. */
function MotionView({ mode, product, colour, alt, playing = true, zoom = 1, speed = 1, spinHint, rotateLeft, rotateRight, angleLabel, autoLabel, resetLabel }: {
  mode: ViewMode; product: Product; colour: Colour; alt: string;
  playing?: boolean; zoom?: number; speed?: number; spinHint: string; rotateLeft: string; rotateRight: string;
  angleLabel: string; autoLabel: string; resetLabel: string;
}) {
  const reduced = typeof window !== "undefined"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = mode === "walk" ? WALK_FRAMES : mode === "run" ? RUN_FRAMES : null;
  const [frame, setFrame] = useState(0);
  useEffect(() => { setFrame(0); }, [mode]);
  useEffect(() => {
    if (!frames || !playing || reduced) return;
    const id = setInterval(
      () => setFrame((f) => (f + 1) % frames.length),
      Math.round((mode === "run" ? 110 : 175) / speed),
    );
    return () => clearInterval(id);
  }, [frames, playing, reduced, mode, speed]);

  if (mode === "studio") {
    return (
      <SpinView product={product} colour={colour} alt={alt} playing={playing} zoom={zoom}
        spinHint={spinHint} rotateLeft={rotateLeft} rotateRight={rotateRight}
        angleLabel={angleLabel} autoLabel={autoLabel} resetLabel={resetLabel} />
    );
  }

  if (frames) {
    const current = frames[frame] ?? frames[0]!;
    return (
      <div className="absolute inset-0 overflow-hidden bg-black" role="img" aria-label={alt}>
        <ShoeImage src={current} alt="" {...ON_FOOT[mode === "run" ? "run" : "walk"]} targetHue={colour.targetHue} maxDim={1024}
          className="absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-50 blur-2xl" />
        {frames.map((src, i) => (
          <ShoeImage key={src} src={src} alt="" {...ON_FOOT[mode === "run" ? "run" : "walk"]} targetHue={colour.targetHue} maxDim={1024}
            className="absolute inset-0 h-full w-full select-none object-contain"
            style={{ opacity: i === frame ? 1 : 0, transition: "opacity 70ms linear" }} />
        ))}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-black" role="img" aria-label={alt}>
      <ShoeImage src={standImg} alt="" {...ON_FOOT.stand} targetHue={colour.targetHue} maxDim={1024}
        className="absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-50 blur-2xl" />
      <ShoeImage src={standImg} alt={alt} {...ON_FOOT.stand} targetHue={colour.targetHue} maxDim={1024}
        className={`absolute inset-0 h-full w-full select-none object-contain ${playing && !reduced ? "motion-stand" : ""}`} />
    </div>
  );
}

export function App() {
  const queryClient = useQueryClient();
  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const cart = state.data?.cart ?? [];
  const wishlist = state.data?.wishlist ?? [];
  const orders = state.data?.orders ?? [];

  const [lang, setLang] = useState<Lang>(() => (stored("stryde-lang", "en") === "bn" ? "bn" : "en"));
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("stryde-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch { /* ignore */ }
    return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  const t = T[lang];
  useEffect(() => {
    try { localStorage.setItem("stryde-lang", lang); } catch { /* ignore */ }
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
  }, [lang]);
  useEffect(() => { try { localStorage.setItem("stryde-theme", theme); } catch { /* ignore */ } }, [theme]);

  const [colourIdx, setColourIdx] = useState(0);
  const colour = COLOURS[colourIdx] ?? COLOURS[0]!;
  /* Pre-warm the recolour cache in idle time — turntable frames first
     (the studio opens on the 360° view), then gait frames — so dragging
     or switching mode never flashes the original colour. */
  useEffect(() => {
    const warm = () => {
      const seen = new Set<string>();
      for (const p of PRODUCTS) {
        for (const src of p.spin) {
          if (seen.has(src)) continue;
          seen.add(src);
          void recoloredSrc(src, p.baseHue, colour.targetHue, p.hueFull, p.hueFade, 1080).catch(() => undefined);
        }
      }
      for (const src of WALK_FRAMES) void recoloredSrc(src, ON_FOOT.walk.baseHue, colour.targetHue, ON_FOOT.walk.full, ON_FOOT.walk.fade, 1024).catch(() => undefined);
      for (const src of RUN_FRAMES) void recoloredSrc(src, ON_FOOT.run.baseHue, colour.targetHue, ON_FOOT.run.full, ON_FOOT.run.fade, 1024).catch(() => undefined);
    };
    const ric = (window as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) { const id = ric(warm, { timeout: 2500 }); return () => (window as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id); }
    const id = setTimeout(warm, 900);
    return () => clearTimeout(id);
  }, [colour]);
  const [heroSize, setHeroSize] = useState("9");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  /* Try-on studio */
  const [modelId, setModelId] = useState("aerox-volt");
  const [mode, setMode] = useState<ViewMode>("studio");
  const [motionPlaying, setMotionPlaying] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [viewReset, setViewReset] = useState(0);
  const [dragX, setDragX] = useState(0);
  const dragRef = useRef<{ startX: number; base: number } | null>(null);
  const model = byId(modelId) ?? PRODUCTS[0]!;
  const [studioSize, setStudioSize] = useState("9");
  const [motionSpeed, setMotionSpeed] = useState(1);
  const [labTilt, setLabTilt] = useState({ x: 0, y: 0 });
  const [labColours, setLabColours] = useState<LabColours>(() => {
    try {
      const saved = JSON.parse(stored("stryde-lab-colours", "{}")) as Partial<LabColours>;
      const out = { ...LAB_DEFAULT };
      for (const part of LAB_PARTS) {
        const v = saved[part];
        if (v && HEX_RE.test(v)) out[part] = v.toLowerCase();
      }
      return out;
    } catch { return LAB_DEFAULT; }
  });
  useEffect(() => {
    try { localStorage.setItem("stryde-lab-colours", JSON.stringify(labColours)); } catch { /* ignore */ }
  }, [labColours]);

  /* Full-screen shoe viewer */
  const [fs, setFs] = useState<{ product: Product; colour: number; mode: ViewMode; size: string } | null>(null);
  const [fsPlaying, setFsPlaying] = useState(true);
  const [fsSpeed, setFsSpeed] = useState(1);
  const [nativeFs, setNativeFs] = useState(false);
  const fsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onChange = () => setNativeFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  function openFullscreen(p: Product, colourIdx: number, viewMode: ViewMode) {
    setFs({
      product: p, colour: colourIdx, mode: viewMode,
      size: SIZES.find((s) => !p.soldOut.includes(s)) ?? "9",
    });
    setFsPlaying(true);
  }
  useEffect(() => {
    if (!fs) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFs(null);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        setFs((cur) => {
          if (!cur) return cur;
          const idx = PRODUCTS.findIndex((p) => p.id === cur.product.id);
          const next = PRODUCTS[(idx + (e.key === "ArrowRight" ? 1 : PRODUCTS.length - 1)) % PRODUCTS.length] ?? cur.product;
          return { ...cur, product: next, colour: next.colour, size: SIZES.find((s) => !next.soldOut.includes(s)) ?? "9" };
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, [fs !== null]);

  const [cat, setCat] = useState<"all" | Category | "limited">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"pop" | "low" | "high">("pop");
  const [wishOnly, setWishOnly] = useState(false);
  const [cardColour, setCardColour] = useState<Record<string, number>>({});

  const [selected, setSelected] = useState<Product | null>(null);
  const [modalColour, setModalColour] = useState(0);
  const [modalMode, setModalMode] = useState<ViewMode>("studio");
  const [modalSize, setModalSize] = useState("9");
  const [modalQty, setModalQty] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "form" | "done">("cart");
  const [promo, setPromo] = useState("");
  const [promoOn, setPromoOn] = useState(false);
  const [promoMsg, setPromoMsg] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "cod" as "cod" | "bkash" | "nagad" });
  const [formError, setFormError] = useState("");
  const [lastOrder, setLastOrder] = useState<{ code: string; total: number } | null>(null);
  const [toast, setToast] = useState("");
  const [contact, setContact] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [vipTier, setVipTier] = useState<string | null>(null);
  const [vipContact, setVipContact] = useState("");
  const [vipJoined, setVipJoined] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdown = useCountdown();
  // Sticky mobile buy bar appears only after the hero (with its own size
  // selector + Add button) has scrolled away, so it never covers controls.
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
      { threshold: 0.1 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  const pname = (p: Product) => (lang === "bn" ? p.bn : p.name);
  const cname = (c: Colour) => (lang === "bn" ? c.bn : c.en);
  function showToast(msg: string) {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  }
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });

  const addToCart = useMutation({
    mutationFn: (args: { productId: string; size: string; qty: number; design?: string }) => api.addToCart({ design: "", ...args }),
    onSuccess: (_d, args) => {
      invalidate();
      const p = byId(args.productId);
      showToast(t.added(p ? pname(p) : "STRYDE", args.size));
    },
  });
  const setQty = useMutation({ mutationFn: (args: { id: number; qty: number }) => api.setCartQty(args), onSuccess: invalidate });
  const toggleWish = useMutation({
    mutationFn: (productId: string) => api.toggleWishlist({ productId }),
    onSuccess: (d, productId) => {
      invalidate();
      const p = byId(productId);
      showToast(d.wishlisted ? t.wishOn(p ? pname(p) : "") : t.wishOff(p ? pname(p) : ""));
    },
  });
  const cartLines = useMemo(
    () => cart.map((line) => { const product = byId(line.productId); return product ? { ...line, product } : null; })
      .filter((l): l is NonNullable<typeof l> => l !== null),
    [cart],
  );
  const cartCount = cartLines.reduce((s, l) => s + l.qty, 0);
  const subtotal = cartLines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const lifetimeSpend = orders.reduce((sum, o) => sum + o.total, 0);
  const vipRate = vipJoined === "BLACK" ? 0.15 : vipJoined === "GOLD" ? 0.1 : vipJoined === "SILVER" ? 0.05 : 0;
  const discount = Math.round(subtotal * ((promoOn ? 0.1 : 0) + vipRate));
  const delivery = cartLines.length === 0 || vipJoined === "GOLD" || vipJoined === "BLACK" || subtotal - discount >= 5000 ? 0 : 120;
  const total = subtotal - discount + delivery;

  const placeOrder = useMutation({
    mutationFn: () => api.placeOrder({
      name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), payment: form.payment,
      promoCode: promoOn ? promo.trim() : "",
      vipTier: (vipJoined === "SILVER" || vipJoined === "GOLD" || vipJoined === "BLACK" ? vipJoined : "") as "" | "SILVER" | "GOLD" | "BLACK",
      items: cartLines.map((l) => ({ productId: l.product.id, name: l.design ? `${l.product.name} (Custom ${l.design})` : l.product.name, size: l.size, qty: l.qty, price: l.product.price })),
    }),
    onSuccess: (d) => { invalidate(); setLastOrder({ code: d.code, total: d.total }); setStep("done"); setPromoOn(false); setPromo(""); },
    onError: () => setFormError(t.errOrder),
  });
  const subscribe = useMutation({ mutationFn: () => api.subscribe({ contact: contact.trim() }), onSuccess: () => setSubscribed(true) });
  const joinVip = useMutation({
    mutationFn: (tier: string) => api.subscribe({ contact: `VIP-${tier}: ${vipContact.trim()}` }),
    onSuccess: (_d, tier) => { setVipJoined(tier); showToast(t.vipJoined(tier)); },
  });

  const visible = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (cat === "limited" && !p.limited) return false;
      if ((cat === "running" || cat === "street") && p.cat !== cat) return false;
      if (wishOnly && !wishlist.includes(p.id)) return false;
      const q = search.trim().toLowerCase();
      if (q && !`${p.name} ${p.bn}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "pop") list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [cat, search, sort, wishOnly, wishlist]);

  const heroProduct = PRODUCTS[0]!;
  function openProduct(p: Product) {
    setSelected(p);
    setModalColour(cardColour[p.id] ?? p.colour);
    setModalMode("studio");
    setModalQty(1);
    setShowSizeGuide(false);
    setModalSize(SIZES.find((s) => !p.soldOut.includes(s)) ?? "9");
  }
  function submitOrder() {
    if (form.name.trim().length < 2) return setFormError(t.errName);
    if (!/^01[3-9]\d{8}$/.test(form.phone.trim())) return setFormError(t.errPhone);
    if (form.address.trim().length < 8) return setFormError(t.errAddress);
    setFormError("");
    placeOrder.mutate();
  }

  const swatches = (value: number, onPick: (i: number) => void, size = "size-10") => (
    <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label={t.colour}>
      {COLOURS.map((c, i) => (
        <button key={c.key} type="button" aria-label={t.colourway(cname(c))} aria-pressed={value === i}
          onClick={() => onPick(i)}
          className={`${size} rounded-full border-2 shadow-md transition-transform hover:scale-110 ${value === i ? "scale-110 border-[var(--text)] ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg)]" : "border-black/10"}`}
          style={{ background: `linear-gradient(135deg, ${c.swatch}, ${c.swatch}99 55%, #141416)` }} />
      ))}
    </div>
  );
  const sizeChips = (value: string, onPick: (s: string) => void, soldOut: string[]) => (
    <div className="flex flex-wrap gap-2" role="group" aria-label={t.size}>
      {SIZES.map((s) => {
        const out = soldOut.includes(s);
        return (
          <button key={s} type="button" disabled={out} aria-pressed={value === s}
            aria-label={`UK ${s}${out ? ` (${t.soldOut})` : ""}`} onClick={() => onPick(s)}
            className={`min-w-11 rounded-full px-3 py-2.5 text-sm font-bold transition-all ${out ? "bg-[var(--chip)] text-[var(--dim)] line-through opacity-50" : value === s ? "btn-primary shadow-lg" : "bg-[var(--chip)] hover:bg-[var(--chip-hover)]"}`}>
            {s}
          </button>
        );
      })}
    </div>
  );
  const modeTabs = (value: ViewMode, onPick: (m: ViewMode) => void) => (
    <div className="@container">
    <div className="grid grid-cols-4 gap-1 rounded-full bg-[var(--chip)] p-1" role="group" aria-label={t.tryOn}>
      {([["studio", Orbit], ["stand", PersonStanding], ["walk", Footprints], ["run", Zap]] as const).map(([m, Icon]) => (
        <button key={m} type="button" aria-pressed={value === m} onClick={() => onPick(m)}
          className={`flex items-center justify-center gap-1.5 rounded-full px-2 py-2.5 text-[13px] font-bold transition-all sm:text-sm ${value === m ? "btn-primary shadow-lg" : "text-[var(--dim)] hover:text-[var(--text)]"}`}>
          <Icon className="size-4 shrink-0" />
          <span className="whitespace-nowrap @min-[430px]:hidden">{m === "studio" ? "360°" : t.modes[m]}</span>
          <span className="hidden whitespace-nowrap @min-[430px]:inline">{t.modes[m]}</span>
        </button>
      ))}
    </div>
    </div>
  );

  return (
    <div className={`grain theme-${theme} min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-500`}
      style={{ "--accent": BRAND } as CSSProperties}>
      <a href="#tryon" className="skip-link" onClick={(e) => { e.preventDefault(); scrollToId("tryon"); }}>{t.skip}</a>
      {/* ── Nav ── */}
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-safe">
        <div className="glass-nav mx-auto mt-3 flex max-w-6xl items-center justify-between gap-2 rounded-full py-2 pl-5 pr-2 shadow-[0_18px_45px_-18px_rgba(0,0,0,0.45)] ring-1 ring-[var(--line)]"
          style={{ background: "var(--nav)" }}>
          <button type="button" aria-label={t.home} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-2xl tracking-wide">
            STRYDE<span style={{ color: BRAND }}>.</span>
          </button>
          <nav className="hidden items-center gap-5 text-sm font-semibold text-[var(--dim)] lg:flex">
            <button type="button" onClick={() => scrollToId("tryon")} className="hover:text-[var(--text)]">{t.tryOn}</button>
            <button type="button" onClick={() => scrollToId("lab")} className="hover:text-[var(--text)]">{t.colourLab}</button>
            <button type="button" onClick={() => scrollToId("collection")} className="hover:text-[var(--text)]">{t.collection}</button>
            <button type="button" onClick={() => scrollToId("drop")} className="hover:text-[var(--text)]">{t.drop}</button>
            <button type="button" onClick={() => scrollToId("vip")} className="gold-text flex items-center gap-1 font-bold">
              <Crown className="size-4 text-[#d4af37]" /> {t.vip}
            </button>
          </nav>
          <div className="flex items-center gap-1.5">
            <div className="flex rounded-full bg-[var(--chip)] p-1" role="group" aria-label={t.language}>
              {(["en", "bn"] as const).map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} lang={l === "bn" ? "bn" : "en"}
                  aria-label={l === "bn" ? "বাংলা" : "English"} onClick={() => setLang(l)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all ${lang === l ? "bg-[var(--text)] text-[var(--bg)] shadow" : "text-[var(--dim)] hover:text-[var(--text)]"}`}>
                  {l === "bn" ? "বাংলা" : "EN"}
                </button>
              ))}
            </div>
            <button type="button" aria-label={theme === "dark" ? t.lightMode : t.darkMode}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="icon-btn size-10">
              {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <button type="button" aria-label={t.viewWishlist}
              onClick={() => { setWishOnly((v) => !v); scrollToId("collection"); }} className="icon-btn relative size-10">
              <Heart className={`size-5 ${wishOnly ? "fill-[#ff4d6d] text-[#ff4d6d]" : ""}`} />
              {wishlist.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-[#ff4d6d] text-[11px] font-bold text-white">{wishlist.length}</span>}
            </button>
            <div className="relative">
              <button type="button" aria-label={t.openBag} onClick={() => { setStep("cart"); setCartOpen(true); }}
                className="btn btn-primary size-10 !rounded-full">
                <ShoppingBag className="size-5" />
              </button>
              {cartCount > 0 && <span key={cartCount} className="animate-bump pointer-events-none absolute -right-1 -top-1 z-10 grid size-5 place-items-center rounded-full bg-[var(--text)] text-[11px] font-bold text-[var(--bg)] ring-2 ring-[var(--bg)]">{cartCount}</span>}
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative pt-32 sm:pt-40"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
        }}>
        <div className="pointer-events-none absolute left-1/2 top-48 size-[36rem] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700"
          style={{ background: `${BRAND}${theme === "dark" ? "26" : "40"}` }} aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4">
          <span className="premium-ring inline-flex items-center gap-1.5 rounded-full bg-black/70 px-4 py-1.5 text-xs font-bold tracking-widest">
            <Crown className="size-4 text-[#d4af37]" /><span className="gold-text">{t.heroKicker.toUpperCase()}</span>
          </span>
          <h1 className="font-display mt-4 text-[19vw] leading-[0.9] sm:text-[9.5rem]">
            RUN THE<br /><span className="text-outline">FUTURE</span><span style={{ color: BRAND }}>.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-[var(--dim)]">{t.heroSub}</p>

          <div className="relative z-10 mx-auto mt-12 max-w-3xl">
            <div className="font-display pointer-events-none absolute inset-0 grid select-none place-items-center text-[26vw] text-[var(--text)] opacity-[0.05] sm:text-[13rem]" aria-hidden>AEROX</div>
            <div style={{ transform: `perspective(900px) rotateY(${tilt.x * 7}deg) rotateX(${-tilt.y * 5}deg)`, transition: "transform .25s ease-out" }}>
              <button type="button" aria-label={`${t.details(pname(heroProduct))} — ${t.fullscreen}`}
                onClick={() => openFullscreen(heroProduct, colourIdx, "studio")} className="block w-full cursor-zoom-in">
                <ShoeImage src={heroImg} alt={`STRYDE AeroX — ${cname(colour)}`} baseHue={78}
                  targetHue={colour.targetHue}
                  className="animate-floaty premium-ring relative w-full rounded-[2rem] object-cover shadow-[0_40px_90px_-20px_rgba(0,0,0,0.55)]"
                  style={{ aspectRatio: "3/2" }} />
              </button>
            </div>
            <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">
              <Maximize2 className="size-3.5" /> {t.fullscreen}
            </span>
            <div className="absolute bottom-4 left-4 rounded-2xl bg-black/55 px-4 py-3 text-[#f2efe6] backdrop-blur-md ring-1 ring-white/10">
              <p className="font-display text-lg leading-none">{heroProduct.name}</p>
              <p className="mt-1 text-sm text-white/70">{cname(colour)} · <span className="font-bold text-white">{taka(heroProduct.price)}</span>
                {heroProduct.was && <span className="ml-2 line-through opacity-60">{taka(heroProduct.was)}</span>}</p>
            </div>
          </div>

          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 pb-20 pt-10">
            {swatches(colourIdx, setColourIdx, "size-11")}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-sm font-medium text-[var(--dim)]">{t.size}</span>
              {sizeChips(heroSize, setHeroSize, heroProduct.soldOut)}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => addToCart.mutate({ productId: heroProduct.id, size: heroSize, qty: 1 })}
                className="btn btn-primary animate-glow px-8 py-4 text-base">
                <ShoppingBag className="size-5" /> {t.addBag} — {taka(heroProduct.price)}
              </button>
              <button type="button" onClick={() => scrollToId("tryon")} className="btn btn-dark px-8 py-4 text-base">
                <PersonStanding className="size-5" /> {t.tryOn}
              </button>
            </div>
            <p className="text-center text-sm text-[var(--dim)]">
              {t.instalment(taka(Math.round(heroProduct.price / 6)))} · <Star className="mb-0.5 inline size-4 fill-[var(--accent)] text-[var(--accent)]" /> 4.9 · 2,400+ {t.reviews}
            </p>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="overflow-hidden py-2.5 transition-colors duration-700" style={{ background: BRAND }} aria-hidden>
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-display text-lg text-black">
          {[0, 1].map((n) => (
            <span key={n} className="flex gap-8">
              {["NEW DROP EVERY FRIDAY", "FREE DELIVERY ৳5,000+", "CASH ON DELIVERY", "7-DAY EXCHANGE", "100% ORIGINAL", "STRYDE10 = 10% OFF"].map((x) => (
                <span key={x} className="flex items-center gap-8">{x}<Zap className="size-4 fill-black" /></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Try-On Studio ── */}
      <section id="tryon" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:py-32">
        <div data-reveal>
          <p className="flex items-center gap-2 text-sm font-bold tracking-widest">
            <PersonStanding className="size-4" style={{ color: BRAND }} />
            <span style={{ color: BRAND }}>{t.tryOn.toUpperCase()}</span>
          </p>
          <h2 className="font-display mt-2 text-5xl sm:text-7xl">{t.studioTitle}</h2>
          <p className="mt-3 text-lg text-[var(--dim)]">{t.studioSub}</p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* Stage */}
          <div className="premium-ring relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)]"
            style={{ touchAction: "pan-y", cursor: "grab" }}
            onPointerDown={(e) => { if (mode !== "studio") dragRef.current = { startX: e.clientX, base: dragX }; }}
            onPointerMove={(e) => {
              if (!dragRef.current || mode === "studio") return;
              const dx = e.clientX - dragRef.current.startX;
              setDragX(Math.max(-38, Math.min(38, dragRef.current.base + dx / 4)));
            }}
            onPointerUp={() => { dragRef.current = null; }}
            onPointerLeave={() => { dragRef.current = null; }}>
            <div className="absolute inset-0"
              style={mode === "studio" ? undefined : { transform: `perspective(1000px) rotateY(${dragX}deg) scale(${zoom})`, transition: dragRef.current ? "none" : "transform .45s cubic-bezier(.22,1,.36,1)" }}>
              <MotionView key={`${mode}-${model.id}-${viewReset}`} mode={mode} product={model} colour={colour}
                playing={motionPlaying} zoom={zoom} speed={motionSpeed} spinHint={t.spinHint} angleLabel={t.angle} autoLabel={t.autoRotate} resetLabel={t.resetView}
                rotateLeft={t.rotateLeft} rotateRight={t.rotateRight}
                alt={`${model.name} — ${cname(colour)} — ${t.modes[mode]}`} />
            </div>
            <span className="font-display absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/60 px-4 py-1.5 text-sm text-white backdrop-blur">
              {motionPlaying && (
                <span className="live-dot size-2 rounded-full" style={{ background: BRAND }} aria-hidden />
              )}
              {t.modes[mode].toUpperCase()} · {cname(colour).toUpperCase()}
              {(mode === "walk" || mode === "run") && (
                <span className="tabular-nums text-white/70">· {((mode === "run" ? 14 : 5) * motionSpeed).toFixed(1)} km/h</span>
              )}
            </span>
            <button type="button" aria-label={`${t.details(pname(model))} — ${t.fullscreen}`}
              onClick={() => openFullscreen(model, colourIdx, mode)}
              className="btn btn-primary !absolute right-4 top-4 px-3.5 py-2.5 text-sm sm:px-4">
              <Maximize2 className="size-4" /> <span className="hidden min-[480px]:inline">{t.fullscreen}</span>
            </button>
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <button type="button" aria-label={motionPlaying ? t.pause : t.play} aria-pressed={motionPlaying}
                onClick={() => setMotionPlaying((v) => !v)}
                className="btn btn-primary size-11 !rounded-full">
                {motionPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
              </button>
              <button type="button" aria-label={t.resetView} onClick={() => { setDragX(0); setZoom(1); setViewReset((v) => v + 1); }}
                className="grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition-transform active:scale-90">
                <RotateCcw className="size-5" />
              </button>
            </div>
            {mode !== "studio" && (
              <span className="absolute bottom-5 right-5 hidden text-xs font-semibold tracking-widest text-white/70 sm:block">{t.dragHint.toUpperCase()} ⟷</span>
            )}
            {(mode === "walk" || mode === "run") && (
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15" aria-hidden>
                {motionPlaying && (
                  <div key={mode} className="h-full origin-left"
                    style={{ background: BRAND, animation: `fs-progress ${(mode === "run" ? 0.66 : 1.05) / motionSpeed}s linear infinite` }} />
                )}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="space-y-7">
            {modeTabs(mode, (m) => { setMode(m); setDragX(0); setMotionPlaying(true); })}
            <div>
              <p className="mb-3 text-sm font-bold tracking-wide text-[var(--dim)]">{t.model.toUpperCase()}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.model}>
                {MODELS.map((id) => {
                  const p = byId(id)!;
                  return (
                    <button key={id} type="button" aria-pressed={modelId === id}
                      onClick={() => { setModelId(id); setStudioSize(SIZES.find((s) => !p.soldOut.includes(s)) ?? "9"); }}
                      className={`btn px-5 py-3 text-sm ${modelId === id ? "btn-dark" : "btn-ghost"}`}>
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold tracking-wide text-[var(--dim)]">{t.colour.toUpperCase()} — <span className="text-[var(--text)]">{cname(colour)}</span></p>
              {swatches(colourIdx, setColourIdx, "size-11")}
            </div>
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--dim)]">
                <ZoomIn className="size-4" /> {t.zoom.toUpperCase()}
              </p>
              <input type="range" min={1} max={1.7} step={0.01} value={zoom} aria-label={t.zoom}
                onChange={(e) => setZoom(Number(e.target.value))} className="zoom-range w-full" />
            </div>
            {(mode === "walk" || mode === "run") && (
              <div className="animate-pop">
                <p className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--dim)]">
                  <Gauge className="size-4" /> {t.speed.toUpperCase()}
                  <span className="ml-auto tabular-nums text-[var(--text)]">{motionSpeed.toFixed(1)}× · {((mode === "run" ? 14 : 5) * motionSpeed).toFixed(1)} km/h</span>
                </p>
                <input type="range" min={0.5} max={2} step={0.1} value={motionSpeed} aria-label={t.speed}
                  onChange={(e) => setMotionSpeed(Number(e.target.value))} className="speed-range w-full" />
              </div>
            )}
            <div>
              <p className="mb-3 text-sm font-bold tracking-wide text-[var(--dim)]">{t.size.toUpperCase()}</p>
              {sizeChips(studioSize, setStudioSize, model.soldOut)}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button type="button" onClick={() => addToCart.mutate({ productId: model.id, size: studioSize, qty: 1 })}
                className="btn btn-primary flex-1 px-6 py-4 text-base">
                <ShoppingBag className="size-5" /> {t.addBag} — {taka(model.price)}
              </button>
              <button type="button" aria-label={t.wishToggle(pname(model))} aria-pressed={wishlist.includes(model.id)}
                onClick={() => toggleWish.mutate(model.id)} className="icon-btn size-[3.4rem] shrink-0">
                <Heart className={`size-6 ${wishlist.includes(model.id) ? "fill-[#ff4d6d] text-[#ff4d6d]" : ""}`} />
              </button>
            </div>
            <p className="flex items-center gap-2 text-sm text-[var(--dim)]">
              <Flame className="size-4 text-[#ff8a3d]" /> {t.limitedBatch} · {t.instalment(taka(Math.round(model.price / 6)))}
            </p>
          </div>
        </div>
      </section>

      {/* ── Colour Lab ── */}
      <section id="lab" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-4 sm:pb-32">
        <div data-reveal>
          <p className="flex items-center gap-2 text-sm font-bold tracking-widest">
            <Palette className="size-4" style={{ color: BRAND }} />
            <span style={{ color: BRAND }}>{t.colourLab.toUpperCase()}</span>
          </p>
          <h2 className="font-display mt-2 text-5xl sm:text-7xl">{t.labTitle}</h2>
          <p className="mt-3 max-w-xl text-lg text-[var(--dim)]">{t.labSub}</p>
        </div>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="premium-ring relative overflow-hidden rounded-[2rem] bg-[var(--surface)] px-6 py-10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.45)] sm:px-10"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setLabTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
            }}
            onPointerLeave={() => setLabTilt({ x: 0, y: 0 })}>
            <div className="pointer-events-none absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ background: `${labColours.accent}30`, transition: "background .5s ease" }} aria-hidden />
            <div className="relative" style={{ transform: `perspective(1000px) rotateY(${labTilt.x * 8}deg) rotateX(${-labTilt.y * 5}deg)`, transition: "transform .25s ease-out" }}>
              <div className="lab-float">
                <LabShoe colours={labColours} alt={t.labAlt} />
              </div>
              <div className="lab-floor mx-auto -mt-2 h-7 w-[70%] rounded-full bg-black/40 blur-md" aria-hidden />
            </div>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-2" role="group" aria-label={t.colorways}>
              {LAB_WAYS.map((way) => {
                const active = LAB_PARTS.every((part) => labColours[part] === way.colours[part]);
                return (
                  <button key={way.en} type="button" aria-pressed={active}
                    onClick={() => setLabColours({ ...way.colours })}
                    className={`btn px-4 py-2.5 text-sm ${active ? "btn-dark" : "btn-ghost"}`}>
                    <span className="flex" aria-hidden>
                      {LAB_PARTS.map((part) => (
                        <span key={part} className="-mr-1.5 h-[18px] w-3 rounded-md ring-2 ring-[var(--surface)]"
                          style={{ background: way.colours[part] }} />
                      ))}
                    </span>
                    <span className="ml-2">{lang === "bn" ? way.bn : way.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="rounded-[2rem] bg-[var(--surface)] p-6 ring-1 ring-[var(--line)] sm:p-8">
            {LAB_PARTS.map((part, pi) => (
              <div key={part} className={pi > 0 ? "mt-6 border-t border-[var(--line)] pt-6" : ""}>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="font-bold">{t.parts[part]}</p>
                  <label className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] py-1 pl-3.5 pr-1.5 text-xs font-bold text-[var(--dim)]">
                    {t.custom}
                    <span className="size-5 rounded-full shadow-inner ring-1 ring-black/20" style={{ background: labColours[part] }} aria-hidden />
                    <input type="color" value={labColours[part]} aria-label={`${t.parts[part]} — ${t.custom}`}
                      onChange={(e) => setLabColours((prev) => ({ ...prev, [part]: e.target.value }))}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
                  </label>
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t.parts[part]}>
                  {LAB_PRESETS.map((preset) => (
                    <button key={preset} type="button" aria-label={`${t.parts[part]}: ${preset}`}
                      aria-pressed={labColours[part] === preset}
                      onClick={() => setLabColours((prev) => ({ ...prev, [part]: preset }))}
                      className={`size-8 rounded-full border-2 shadow transition-transform hover:scale-[1.15] ${labColours[part] === preset ? "scale-110 border-[var(--text)] ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--surface)]" : "border-black/10"}`}
                      style={{ background: preset }} />
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => addToCart.mutate({ productId: heroProduct.id, size: studioSize, qty: 1, design: LAB_PARTS.map((part) => labColours[part]).join(",") })}
                className="btn btn-primary flex-1 px-6 py-4">
                <ShoppingBag className="size-5" /> {t.addDesign}
              </button>
              <button type="button" onClick={() => setLabColours({ ...LAB_DEFAULT })} className="btn btn-ghost px-6 py-4">
                <RefreshCcw className="size-4" /> {t.resetColours}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Collection ── */}
      <section id="collection" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-4">
        <h2 className="font-display text-5xl sm:text-7xl" data-reveal>
          {t.collectionTitle}<span style={{ color: BRAND }}>.</span>
        </h2>
        <p className="mt-3 flex items-center gap-2 text-[15px] font-medium text-[var(--dim)]" data-reveal>
          <Maximize2 className="size-4" style={{ color: BRAND }} /> {t.tapShoe}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label={t.collection}>
            {([["all", t.all], ["running", t.running], ["street", t.street], ["limited", t.limited]] as const).map(([key, label]) => (
              <button key={key} type="button" aria-pressed={cat === key} onClick={() => setCat(key)}
                className={`btn shrink-0 px-5 py-2.5 text-sm ${cat === key ? "btn-primary" : "btn-ghost"}`}>{label}</button>
            ))}
            {wishOnly && (
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#ff4d6d]/15 px-4 py-2.5 text-sm font-bold text-[#ff6b8a]">
                <Heart className="size-4 fill-current" /> {t.wishlist}
                <button type="button" aria-label={t.clearWishFilter} onClick={() => setWishOnly(false)}><X className="size-4" /></button>
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <label className="relative flex-1 sm:w-52">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--dim)]" />
              <input aria-label={t.search} value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.search}
                className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]" />
            </label>
            <select aria-label={t.pop} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm font-medium outline-none">
              <option value="pop">{t.pop}</option>
              <option value="low">{t.low}</option>
              <option value="high">{t.high}</option>
            </select>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="mt-12 rounded-[2rem] border border-dashed border-[var(--line)] px-6 py-16 text-center">
            <p className="font-display text-3xl">{t.nothing}</p>
            <button type="button" onClick={() => { setSearch(""); setCat("all"); setWishOnly(false); }}
              className="btn btn-primary mt-6 px-7 py-3">{t.showAll}</button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {visible.map((p) => {
              const wished = wishlist.includes(p.id);
              const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
              const ci = cardColour[p.id] ?? p.colour;
              const cc = COLOURS[ci] ?? COLOURS[0]!;
              return (
                <article key={p.id}
                  className="group overflow-hidden rounded-[1.75rem] bg-[var(--surface)] ring-1 ring-[var(--line)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-20px_rgba(0,0,0,0.45)]">
                  <div className="relative">
                    <button type="button" aria-label={`${t.details(pname(p))} — ${t.fullscreen}`}
                      onClick={() => openFullscreen(p, ci, "studio")} className="block w-full cursor-zoom-in">
                      <ShoeImage src={p.img} alt={`${p.name} — ${cname(cc)}`} baseHue={p.baseHue}
                        targetHue={cc.targetHue} full={p.hueFull} fade={p.hueFade}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                    </button>
                    <span className="pointer-events-none absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-transform duration-300 group-hover:scale-110" aria-hidden>
                      <Maximize2 className="size-4" />
                    </span>
                    {p.badge && (
                      <span className={`absolute left-3 top-3 flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${p.limited ? "bg-[#ff5a1f] text-white" : "bg-[#c8f31d] text-black"}`}>
                        {p.limited && <Flame className="size-3.5" />}{lang === "bn" ? p.badge.bn : p.badge.en}
                      </span>
                    )}
                    {off > 0 && <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-[#c8f31d] backdrop-blur">−{off}% {t.off}</span>}
                    <button type="button" aria-label={t.wishToggle(pname(p))} aria-pressed={wished}
                      onClick={() => toggleWish.mutate(p.id)}
                      className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-black/55 backdrop-blur transition-transform active:scale-90">
                      <Heart className={`size-5 ${wished ? "fill-[#ff4d6d] text-[#ff4d6d]" : "text-white"}`} />
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg leading-tight">{p.name}</h3>
                        <p className="mt-0.5 text-sm text-[var(--dim)]">{cname(cc)}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-bold">
                        <Star className="size-4 fill-[var(--accent)] text-[var(--accent)]" />{p.rating.toFixed(1)}
                        <span className="font-normal text-[var(--dim)]">({p.reviews})</span>
                      </span>
                    </div>
                    <div className="mt-4">
                      {swatches(ci, (i) => setCardColour((prev) => ({ ...prev, [p.id]: i })), "size-6")}
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="font-display text-xl">{taka(p.price)}
                        {p.was && <span className="ml-2 align-middle font-sans text-sm text-[var(--dim)] line-through">{taka(p.was)}</span>}
                      </p>
                      <button type="button" aria-label={t.addNamed(pname(p))} onClick={() => openProduct(p)}
                        className="btn btn-dark px-4 py-2.5 text-sm">
                        <Plus className="size-4" /> {t.add}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ── Limited drop ── */}
      <section id="drop" className="scroll-mt-24 bg-[#f2efe6] text-[#141310]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:grid-cols-2 sm:py-28" data-reveal>
          <div>
            <p className="flex items-center gap-2 font-bold text-[#e04a12]"><Timer className="size-5" /> {t.dropKicker}</p>
            <h2 className="font-display mt-3 text-6xl leading-[0.95] sm:text-7xl">PHANTOM<br />RETURNS<span className="text-[#e04a12]">.</span></h2>
            <p className="mt-4 text-lg text-[#4c483e]">{t.dropSub}</p>
            {countdown.live ? (
              <p className="font-display mt-8 text-4xl text-[#e04a12]">{t.dropLive}</p>
            ) : (
              <div className="mt-8 flex gap-2.5" aria-label={t.drop}>
                {([[countdown.days, t.days], [countdown.hours, t.hours], [countdown.mins, t.mins], [countdown.secs, t.secs]] as const).map(([v, label]) => (
                  <div key={label} className="min-w-[4.4rem] rounded-2xl bg-[#141310] px-3 py-3 text-center text-[#f2efe6] shadow-lg">
                    <p className="font-display text-3xl leading-none tabular-nums">{String(v).padStart(2, "0")}</p>
                    <p className="mt-1 text-xs text-[#b9b4a4]">{label}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <button type="button" onClick={() => { const p = byId("aerox-phantom"); if (p) openProduct(p); }}
                className="btn btn-dark px-8 py-4">{t.orderNow} <ArrowRight className="size-5" /></button>
              <button type="button" aria-pressed={wishlist.includes("aerox-phantom")} onClick={() => toggleWish.mutate("aerox-phantom")}
                className="btn border-2 border-[#141310]/25 px-8 py-4 hover:bg-black/5">
                <Heart className={`size-5 ${wishlist.includes("aerox-phantom") ? "fill-[#ff4d6d] text-[#ff4d6d]" : ""}`} /> {t.saveWishlist}
              </button>
            </div>
          </div>
          <button type="button" aria-label={`${t.details("AeroX Phantom")} — ${t.fullscreen}`}
            onClick={() => { const p = byId("aerox-phantom"); if (p) openFullscreen(p, 4, "studio"); }}
            className="relative block w-full cursor-zoom-in">
            <ShoeImage src={heroImg} alt="AeroX Phantom — Phantom Magenta" baseHue={78}
              targetHue={316}
              className="w-full rounded-[2rem] object-cover shadow-2xl"
              style={{ aspectRatio: "4/3" }} />
            <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur" aria-hidden>
              <Maximize2 className="size-3.5" /> {t.fullscreen}
            </span>
          </button>
        </div>
      </section>

      {/* ── Craft ── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <p className="flex items-center gap-2 text-sm font-bold tracking-widest" data-reveal>
          <Gem className="size-4 text-[#d4af37]" /><span className="gold-text">THE CRAFT</span>
        </p>
        <h2 className="font-display mt-2 text-5xl sm:text-7xl" data-reveal>{t.craftTitle}</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {([[macroImg, 0], [unboxImg, 1], [nightImg, 2]] as const).map(([img, i]) => {
            const [title, tag] = t.craft[i] ?? ["", ""];
            return (
              <figure key={title} className="group relative overflow-hidden rounded-[1.75rem] ring-1 ring-[var(--line)]" data-reveal>
                <img src={img} alt={title} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" aria-hidden />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-[#f2efe6]">
                  <p className="font-display text-2xl">{title}</p>
                  <p className="mt-1 text-sm text-white/75">{tag}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 text-center sm:grid-cols-4" data-reveal>
          {t.stats.map(([v, l]) => (
            <div key={l} className="rounded-[1.75rem] bg-[var(--surface)] px-4 py-7 ring-1 ring-[var(--line)]">
              <p className="font-display gold-text text-3xl sm:text-4xl">{v}</p>
              <p className="mt-1.5 text-sm text-[var(--dim)]">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4" data-reveal>
          {([Truck, Banknote, RefreshCcw, ShieldCheck] as const).map((Icon, i) => {
            const [title, desc] = t.perks[i] ?? ["", ""];
            return (
              <div key={title} className="rounded-[1.75rem] bg-[var(--surface)] p-6 ring-1 ring-[var(--line)]">
                <Icon className="size-7" style={{ color: BRAND }} />
                <p className="mt-3 font-bold">{title}</p>
                <p className="mt-1 text-sm text-[var(--dim)]">{desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Campaign ── */}
      <section className="relative">
        <img src={streetImg} alt="STRYDE campaign — city streets" loading="lazy" className="h-[30rem] w-full object-cover sm:h-[38rem]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-6xl px-4 pb-14" data-reveal>
            <h2 className="font-display text-6xl leading-[0.92] text-[#f2efe6] sm:text-8xl">
              MOVE BEYOND<br /><span style={{ color: BRAND }}>LIMITS.</span>
            </h2>
            <button type="button" onClick={() => scrollToId("collection")} className="btn btn-primary mt-8 px-8 py-4">
              {t.viewCollection} <ArrowDown className="size-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Reviews + newsletter ── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <h2 className="font-display text-5xl sm:text-7xl" data-reveal>{t.streetSays}</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {([
            ["Tanvir Hasan", "Mirpur, Dhaka", "AeroX Volt", "Looks premium, feels even better. Fresh feet all day on campus.", "ছবির মতোই প্রিমিয়াম। সারাদিন ক্যাম্পাসে হেঁটেও পা ফ্রেশ।"],
            ["Sakib Rahman", "Chattogram", "Court Royal High", "Leather quality stunned my friends. Perfect fit.", "লেদারের কোয়ালিটি দেখে বন্ধুরা অবাক। সাইজ একদম পারফেক্ট।"],
            ["Rifat Ahmed", "Sylhet", "Flame Runner", "Grip on wet roads is unreal. Delivered in two days.", "ভেজা রাস্তায়ও গ্রিপ অসাধারণ। দুই দিনে ডেলিভারি।"],
          ] as const).map(([name, place, modelName, en, bn]) => (
            <figure key={name} className="rounded-[1.75rem] bg-[var(--surface)] p-7 ring-1 ring-[var(--line)]" data-reveal>
              <div className="flex gap-0.5" aria-label="5/5">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4" style={{ fill: BRAND, color: BRAND }} />)}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed">“{lang === "bn" ? bn : en}”</blockquote>
              <figcaption className="mt-5 text-sm text-[var(--dim)]">
                <span className="font-bold text-[var(--text)]">{name}</span> · {place} · {t.bought} {modelName}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 rounded-[2rem] p-8 text-black transition-colors duration-700 sm:p-12" style={{ background: BRAND }} data-reveal>
          <h3 className="font-display text-4xl sm:text-5xl">{t.dropTitle}</h3>
          <p className="mt-3 max-w-md font-medium">{t.dropNews}</p>
          {subscribed ? (
            <p className="mt-6 flex items-center gap-2 font-bold"><Check className="size-5" /> {t.subscribed}</p>
          ) : (
            <form className="mt-6 flex max-w-md gap-2" onSubmit={(e) => { e.preventDefault(); if (contact.trim().length >= 5) subscribe.mutate(); }}>
              <input {...FIELDS.subscribe.contact} aria-label={t.contactPh} value={contact}
                onChange={(e) => setContact(e.target.value)} placeholder={t.contactPh}
                className="min-w-0 flex-1 rounded-full border-2 border-black/20 bg-white/80 px-5 py-3.5 font-medium text-black outline-none placeholder:text-black/50 focus:border-black" />
              <button type="submit" disabled={subscribe.isPending} className="btn btn-dark shrink-0 px-7 py-3.5 disabled:opacity-60">{t.notify}</button>
            </form>
          )}
        </div>
      </section>

      {/* ── VIP ── */}
      <section id="vip" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24">
        <div className="text-center" data-reveal>
          <p className="flex items-center justify-center gap-2 text-sm font-bold tracking-widest">
            <Crown className="size-5 text-[#d4af37]" /><span className="gold-text">STRYDE VIP CLUB</span>
          </p>
          <h2 className="font-display mt-3 text-5xl sm:text-7xl">JOIN THE <span className="gold-text">ELITE.</span></h2>
          <p className="mt-3 text-lg text-[var(--dim)]">{t.vipSub}</p>
        </div>
        <div className="mt-14 grid items-stretch gap-5 sm:grid-cols-3">
          {t.vipTiers.map(([tier, cond, perks], ti) => {
            const hot = ti === 1;
            return (
              <div key={tier} data-reveal
                className={`relative flex flex-col rounded-[1.75rem] p-7 ${hot ? "premium-ring bg-[var(--surface)] shadow-[0_30px_70px_-25px_rgba(212,175,55,0.5)] sm:-my-3 sm:py-10" : "bg-[var(--surface)] ring-1 ring-[var(--line)]"}`}>
                {hot && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#d4af37] to-[#f3d67b] px-4 py-1 text-xs font-black text-black">{t.mostPopular}</span>}
                <p className={`font-display text-3xl ${hot ? "gold-text" : ""}`}>{tier}</p>
                <p className="mt-1 text-sm text-[var(--dim)]">{cond}</p>
                <ul className="mt-6 flex-1 space-y-3 text-[15px]">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <BadgeCheck className={`mt-0.5 size-4 shrink-0 ${hot ? "text-[#d4af37]" : ""}`} style={hot ? undefined : { color: BRAND }} />{perk}
                    </li>
                  ))}
                </ul>
                <button type="button" aria-pressed={vipTier === tier}
                  onClick={() => {
                    const need = tier === "BLACK" ? 40000 : tier === "GOLD" ? 15000 : 0;
                    if (lifetimeSpend < need) { showToast(t.vipNeed(tier, taka(need), taka(lifetimeSpend))); return; }
                    setVipTier(tier); setVipJoined("");
                  }}
                  className={`btn mt-8 w-full py-3.5 ${hot ? "btn-gold" : "btn-ghost"}`}>
                  <Gift className="size-4" /> {t.join} {tier} {t.joinClub}
                </button>
              </div>
            );
          })}
        </div>
        {vipTier && (
          <div className="premium-ring animate-pop mx-auto mt-10 max-w-xl rounded-[1.75rem] bg-[var(--surface)] p-7 text-center">
            {vipJoined ? (
              <p className="flex items-center justify-center gap-2 font-bold" style={{ color: BRAND }}>
                <BadgeCheck className="size-5" /> {t.vipJoined(vipJoined)}
              </p>
            ) : (
              <>
                <p className="font-display text-2xl"><span className="gold-text">{vipTier}</span> VIP</p>
                <form className="mt-5 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (vipContact.trim().length >= 5) joinVip.mutate(vipTier); }}>
                  <input aria-label={t.contactPh} value={vipContact} onChange={(e) => setVipContact(e.target.value)}
                    placeholder={t.contactPh}
                    className="min-w-0 flex-1 rounded-full border border-[var(--line)] bg-[var(--chip)] px-5 py-3.5 outline-none placeholder:text-[var(--dim)] focus:border-[#d4af37]" />
                  <button type="submit" disabled={joinVip.isPending} className="btn btn-gold shrink-0 px-7 py-3.5 disabled:opacity-60">{t.join}</button>
                </form>
              </>
            )}
          </div>
        )}
      </section>

      {/* ── FAQ ── */}
      <section className="mx-auto max-w-3xl px-4 pb-24">
        <h2 className="font-display text-center text-5xl" data-reveal>{t.faqTitle}</h2>
        <div className="mt-10 space-y-3">
          {t.faqs.map(([q, a], i) => (
            <div key={q} className="overflow-hidden rounded-[1.5rem] bg-[var(--surface)] ring-1 ring-[var(--line)]">
              <button type="button" aria-expanded={faqOpen === i} onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-3 px-6 py-5 text-left font-bold">
                {q}
                <ChevronDown className={`size-5 shrink-0 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} style={{ color: BRAND }} />
              </button>
              {faqOpen === i && <p className="animate-pop px-6 pb-6 leading-relaxed text-[var(--dim)]">{a}</p>}
            </div>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-[var(--dim)]">
          <PackageCheck className="size-4" style={{ color: BRAND }} /> {t.freeDelivery} · {t.cod}
        </p>
      </section>

      {/* ── Footer ── */}
      <footer className="mx-auto max-w-6xl px-4 pb-safe">
        <p className="font-display select-none text-[18vw] leading-none text-[var(--text)] opacity-[0.06] sm:text-[10rem]" aria-hidden>STRYDE</p>
        <div className="flex flex-col gap-4 border-t border-[var(--line)] py-8 text-sm text-[var(--dim)] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer}</p>
          <div className="flex gap-6 font-semibold">
            <button type="button" onClick={() => scrollToId("tryon")} className="hover:text-[var(--text)]">{t.tryOn}</button>
            <button type="button" onClick={() => scrollToId("collection")} className="hover:text-[var(--text)]">{t.collection}</button>
            <button type="button" onClick={() => { setStep("cart"); setCartOpen(true); }} className="hover:text-[var(--text)]">{t.yourBag}</button>
          </div>
        </div>
      </footer>
      {/* Spacer so the sticky mobile bar never covers the footer end */}
      <div className="h-24 sm:hidden" aria-hidden />

      {/* ── Sticky mobile bar ── */}
      {pastHero && !selected && !cartOpen && !fs && (
        <div className="animate-pop fixed inset-x-3 bottom-safe-offset-3 z-40 sm:hidden">
          <div className="premium-ring flex items-center gap-3 rounded-full bg-black/85 py-2 pl-5 pr-2 text-white shadow-2xl backdrop-blur-xl">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{model.name} · {cname(colour)}</p>
              <p className="text-sm font-bold" style={{ color: BRAND }}>{taka(model.price)} <span className="text-xs font-normal text-white/60">UK {studioSize}</span></p>
            </div>
            <button type="button" onClick={() => addToCart.mutate({ productId: model.id, size: studioSize, qty: 1 })}
              className="btn btn-primary shrink-0 px-5 py-3 text-sm">
              <ShoppingBag className="size-4" /> {t.add}
            </button>
          </div>
        </div>
      )}

      {/* ── Product modal ── */}
      {selected && (() => {
        const mc = COLOURS[modalColour] ?? COLOURS[0]!;
        return (
          <div className="fixed inset-0 z-50 grid place-items-end bg-black/70 backdrop-blur-sm sm:place-items-center sm:p-4"
            role="dialog" aria-modal="true" aria-label={t.details(pname(selected))} onClick={() => setSelected(null)}>
            <div className="animate-pop max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-[var(--surface)] text-[var(--text)] sm:rounded-[2rem]"
              onClick={(e) => e.stopPropagation()}>
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <MotionView key={`${modalMode}-${selected.id}`} mode={modalMode} product={selected} colour={mc}
                  spinHint={t.spinHint} angleLabel={t.angle} autoLabel={t.autoRotate} resetLabel={t.resetView} rotateLeft={t.rotateLeft} rotateRight={t.rotateRight}
                  alt={`${selected.name} — ${cname(mc)} — ${t.modes[modalMode]}`} />
                <button type="button" aria-label={`${t.details(pname(selected))} — ${t.fullscreen}`}
                  onClick={() => { const p = selected; setSelected(null); openFullscreen(p, modalColour, modalMode); }}
                  className="btn btn-primary !absolute right-[4.25rem] top-4 px-3.5 py-2.5 text-sm">
                  <Maximize2 className="size-4" /> <span className="hidden min-[480px]:inline">{t.fullscreen}</span>
                </button>
                <button type="button" aria-label={t.close} onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-transform active:scale-90">
                  <X className="size-5" />
                </button>
                <span className="font-display absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/60 px-4 py-1.5 text-sm text-white backdrop-blur">
                  <span className="live-dot size-2 rounded-full" style={{ background: BRAND }} aria-hidden />
                  {t.modes[modalMode].toUpperCase()}
                </span>
              </div>
              <div className="space-y-6 p-6 sm:p-8">
                {modeTabs(modalMode, setModalMode)}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-3xl leading-none">{selected.name}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--dim)]">
                      <Star className="size-4" style={{ fill: BRAND, color: BRAND }} />
                      <b className="text-[var(--text)]">{selected.rating.toFixed(1)}</b> · {selected.reviews} {t.reviews}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl" style={{ color: BRAND }}>{taka(selected.price)}</p>
                    {selected.was && <p className="text-sm text-[var(--dim)] line-through">{taka(selected.was)}</p>}
                  </div>
                </div>
                <p className="leading-relaxed text-[var(--dim)]">{lang === "bn" ? selected.descBn : selected.descEn}</p>
                <div>
                  <p className="mb-3 text-sm font-bold tracking-wide text-[var(--dim)]">{t.colour.toUpperCase()} — <span className="text-[var(--text)]">{cname(mc)}</span></p>
                  {swatches(modalColour, setModalColour, "size-11")}
                </div>
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-bold tracking-wide text-[var(--dim)]">{t.size.toUpperCase()}</p>
                    <button type="button" aria-expanded={showSizeGuide} onClick={() => setShowSizeGuide((v) => !v)}
                      className="text-sm font-semibold underline underline-offset-4" style={{ color: BRAND }}>{t.sizeGuide}</button>
                  </div>
                  {showSizeGuide && (
                    <div className="animate-pop mb-3 overflow-hidden rounded-2xl ring-1 ring-[var(--line)]">
                      <table className="w-full text-center text-sm">
                        <thead className="bg-[var(--chip)] font-bold"><tr><th className="py-2">UK</th><th>EU</th><th>{t.footLength}</th></tr></thead>
                        <tbody className="text-[var(--dim)]">
                          {[["6", "40", "25.0 cm"], ["7", "41", "25.7 cm"], ["8", "42", "26.0 cm"], ["9", "43", "27.1 cm"], ["10", "44", "27.9 cm"], ["11", "45", "28.3 cm"]].map(([uk, eu, cm]) => (
                            <tr key={uk} className="border-t border-[var(--line)]">
                              <td className="py-1.5 font-bold text-[var(--text)]">{uk}</td><td>{eu}</td><td>{cm}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {sizeChips(modalSize, setModalSize, selected.soldOut)}
                </div>
                <div className="flex items-center gap-3 pb-safe">
                  <div className="flex items-center gap-1 rounded-full bg-[var(--chip)] p-1" aria-label={t.qty}>
                    <button type="button" aria-label={t.decrease} onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      className="grid size-10 place-items-center rounded-full hover:bg-[var(--chip-hover)]"><Minus className="size-4" /></button>
                    <span className="min-w-6 text-center font-bold tabular-nums">{modalQty}</span>
                    <button type="button" aria-label={t.increase} onClick={() => setModalQty((q) => Math.min(10, q + 1))}
                      className="grid size-10 place-items-center rounded-full hover:bg-[var(--chip-hover)]"><Plus className="size-4" /></button>
                  </div>
                  <button type="button" disabled={addToCart.isPending}
                    onClick={() => { addToCart.mutate({ productId: selected.id, size: modalSize, qty: modalQty }); setSelected(null); }}
                    className="btn btn-primary flex-1 px-5 py-4 disabled:opacity-60">
                    <ShoppingBag className="size-5" /> {t.addBag} — {taka(selected.price * modalQty)}
                  </button>
                  <button type="button" aria-label={t.wishToggle(pname(selected))} aria-pressed={wishlist.includes(selected.id)}
                    onClick={() => toggleWish.mutate(selected.id)} className="icon-btn size-[3.4rem] shrink-0">
                    <Heart className={`size-6 ${wishlist.includes(selected.id) ? "fill-[#ff4d6d] text-[#ff4d6d]" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── Full-screen shoe viewer ── */}
      {fs && (() => {
        const fc = COLOURS[fs.colour] ?? COLOURS[0]!;
        const fp = fs.product;
        const stepProduct = (dir: 1 | -1) => {
          const idx = PRODUCTS.findIndex((p) => p.id === fp.id);
          const next = PRODUCTS[(idx + dir + PRODUCTS.length) % PRODUCTS.length] ?? fp;
          setFs({ ...fs, product: next, colour: next.colour, size: SIZES.find((s) => !next.soldOut.includes(s)) ?? "9" });
        };
        return (
          <div ref={fsRef} className="theme-dark animate-pop fixed inset-0 z-[70] flex flex-col bg-black text-[#f2efe6] lg:flex-row"
            role="dialog" aria-modal="true" aria-label={`${t.details(pname(fp))} — ${t.fullscreen}`}
            style={{ "--accent": BRAND, "--text": "#f2efe6", "--dim": "#b9b4a4", "--chip": "rgba(255,255,255,.12)", "--chip-hover": "rgba(255,255,255,.22)", "--line": "rgba(255,255,255,.16)", "--bg": "#000000", "--surface": "#141416" } as CSSProperties}>
            {/* Stage */}
            <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-black lg:aspect-auto lg:min-h-0 lg:flex-1">
              <MotionView key={`${fp.id}-${fs.mode}`} mode={fs.mode} product={fp} colour={fc}
                playing={fsPlaying} speed={fsSpeed} spinHint={t.spinHint} angleLabel={t.angle} autoLabel={t.autoRotate} resetLabel={t.resetView}
                rotateLeft={t.rotateLeft} rotateRight={t.rotateRight}
                alt={`${fp.name} — ${cname(fc)} — ${t.modes[fs.mode]}`} />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 px-4 pb-2 pt-safe sm:px-6">
                <div className="pt-3">
                  <p className="font-display text-2xl leading-none sm:text-3xl">{fp.name}</p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-white/75">
                    {fsPlaying && (
                      <span className="live-dot size-2 rounded-full" style={{ background: BRAND }} aria-hidden />
                    )}
                    {t.modes[fs.mode]} · {cname(fc)}
                  </p>
                </div>
                <div className="mt-3 flex shrink-0 gap-2">
                  <button type="button" aria-label={nativeFs ? t.exitFs : t.enterFs} aria-pressed={nativeFs}
                    onClick={async () => {
                      try {
                        if (document.fullscreenElement) await document.exitFullscreen();
                        else if (fsRef.current?.requestFullscreen) await fsRef.current.requestFullscreen();
                        else showToast(t.fsBlocked);
                      } catch { showToast(t.fsBlocked); }
                    }}
                    className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-transform active:scale-90">
                    {nativeFs ? <Minimize2 className="size-5" /> : <Maximize2 className="size-5" />}
                  </button>
                  <button type="button" aria-label={t.close}
                    onClick={() => { if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined); setFs(null); }}
                    className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-transform active:scale-90">
                    <X className="size-5" />
                  </button>
                </div>
              </div>
              <button type="button" aria-label={t.prevShoe} onClick={() => stepProduct(-1)}
                className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition-transform active:scale-90">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" aria-label={t.nextShoe} onClick={() => stepProduct(1)}
                className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition-transform active:scale-90">
                <ChevronRight className="size-6" />
              </button>
              {(fs.mode === "walk" || fs.mode === "run") && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15" aria-hidden>
                  {fsPlaying && (
                    <div key={fs.mode} className="h-full origin-left"
                      style={{ background: BRAND, animation: `fs-progress ${(fs.mode === "run" ? 0.66 : 1.05) / fsSpeed}s linear infinite` }} />
                  )}
                </div>
              )}
            </div>
            {/* Controls */}
            <aside className="min-h-0 w-full flex-1 overflow-y-auto bg-[#101012] px-5 pb-safe pt-5 sm:px-6 lg:w-[24rem] lg:flex-none lg:pt-safe">
              <div className="space-y-6 pb-4 lg:pt-3">
                {modeTabs(fs.mode, (m) => { setFs({ ...fs, mode: m }); setFsPlaying(true); })}
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-4xl leading-none" style={{ color: BRAND }}>{taka(fp.price)}</p>
                    {fp.was && <p className="mt-1.5 text-sm text-[var(--dim)] line-through">{taka(fp.was)}</p>}
                  </div>
                  <p className="flex items-center gap-1.5 text-sm text-[var(--dim)]">
                    <Star className="size-4" style={{ fill: BRAND, color: BRAND }} />
                    <b className="text-white">{fp.rating.toFixed(1)}</b> · {fp.reviews} {t.reviews}
                  </p>
                </div>
                <p className="leading-relaxed text-[var(--dim)]">{lang === "bn" ? fp.descBn : fp.descEn}</p>
                <div>
                  <p className="mb-3 text-sm font-bold tracking-wide text-[var(--dim)]">{t.colour.toUpperCase()} — <span className="text-white">{cname(fc)}</span></p>
                  {swatches(fs.colour, (i) => setFs({ ...fs, colour: i }), "size-11")}
                </div>
                {(fs.mode === "walk" || fs.mode === "run") && (
                  <div className="animate-pop">
                    <p className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--dim)]">
                      <Gauge className="size-4" /> {t.speed.toUpperCase()}
                      <span className="ml-auto tabular-nums text-white">{fsSpeed.toFixed(1)}× · {((fs.mode === "run" ? 14 : 5) * fsSpeed).toFixed(1)} km/h</span>
                    </p>
                    <input type="range" min={0.5} max={2} step={0.1} value={fsSpeed} aria-label={t.speed}
                      onChange={(e) => setFsSpeed(Number(e.target.value))} className="speed-range w-full" />
                  </div>
                )}
                <div>
                  <p className="mb-3 text-sm font-bold tracking-wide text-[var(--dim)]">{t.size.toUpperCase()}</p>
                  {sizeChips(fs.size, (s) => setFs({ ...fs, size: s }), fp.soldOut)}
                </div>
                <div className="flex items-center gap-3">
                  <button type="button" aria-label={fsPlaying ? t.pause : t.play} aria-pressed={fsPlaying}
                    onClick={() => setFsPlaying((v) => !v)} className="btn btn-ghost size-[3.4rem] shrink-0 !rounded-full">
                    {fsPlaying ? <Pause className="size-6" /> : <Play className="size-6" />}
                  </button>
                  <button type="button" disabled={addToCart.isPending}
                    onClick={() => addToCart.mutate({ productId: fp.id, size: fs.size, qty: 1 })}
                    className="btn btn-primary animate-glow flex-1 px-5 py-4 text-base disabled:opacity-60">
                    <ShoppingBag className="size-5" /> {t.addBag}
                  </button>
                  <button type="button" aria-label={t.wishToggle(pname(fp))} aria-pressed={wishlist.includes(fp.id)}
                    onClick={() => toggleWish.mutate(fp.id)} className="icon-btn size-[3.4rem] shrink-0">
                    <Heart className={`size-6 ${wishlist.includes(fp.id) ? "fill-[#ff4d6d] text-[#ff4d6d]" : ""}`} />
                  </button>
                </div>
                <p className="flex items-center gap-2 text-sm text-[var(--dim)]">
                  <Truck className="size-4" style={{ color: BRAND }} /> {t.freeDelivery} · {t.cod}
                </p>
              </div>
            </aside>
          </div>
        );
      })()}

      {/* ── Cart drawer ── */}
      {cartOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={t.yourBag}>
          <button type="button" aria-label={t.close} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <aside className="animate-pop absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-[var(--surface)] text-[var(--text)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-6 pb-4 pt-safe">
              <h3 className="font-display pt-3 text-2xl">
                {step === "done" ? t.orderDone : step === "form" ? t.checkout : `${t.yourBag} (${cartCount})`}
              </h3>
              <button type="button" aria-label={t.close} onClick={() => setCartOpen(false)} className="icon-btn mt-3 size-10">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === "done" && lastOrder ? (
                <div className="text-center">
                  <span className="btn-primary mx-auto grid size-20 place-items-center rounded-full"><Check className="size-10" /></span>
                  <p className="font-display mt-6 text-3xl">{t.orderOk}</p>
                  <p className="mt-3 text-[var(--dim)]">{t.orderNo} <b className="text-[var(--text)]">{lastOrder.code}</b> · {t.total}{" "}
                    <b style={{ color: BRAND }}>{taka(lastOrder.total)}</b></p>
                  <p className="mt-2 text-sm text-[var(--dim)]">{t.orderNote}</p>
                  <button type="button" onClick={() => { setCartOpen(false); scrollToId("collection"); }}
                    className="btn btn-primary mt-8 w-full py-4">{t.keepShopping}</button>
                </div>
              ) : cartLines.length === 0 ? (
                <div className="text-center">
                  <ShoppingBag className="mx-auto size-14 text-[var(--dim)] opacity-40" />
                  <p className="font-display mt-4 text-2xl">{t.bagEmpty}</p>
                  <button type="button" onClick={() => { setCartOpen(false); scrollToId("collection"); }}
                    className="btn btn-primary mt-6 w-full py-4">{t.viewCollection}</button>
                  {orders.length > 0 && (
                    <div className="mt-10 text-left">
                      <p className="font-bold">{t.pastOrders}</p>
                      <ul className="mt-3 space-y-2">
                        {orders.map((o) => (
                          <li key={o.id} className="flex items-center justify-between rounded-2xl bg-[var(--chip)] px-4 py-3 text-sm">
                            <span><b>{o.code}</b>
                              <span className="block text-[var(--dim)]">{o.itemCount} {t.pairs} · {new Date(o.createdAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB")}</span>
                            </span>
                            <b style={{ color: BRAND }}>{taka(o.total)}</b>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : step === "cart" ? (
                <>
                  <ul className="space-y-3">
                    {cartLines.map((l) => (
                      <li key={l.id} className="flex gap-3 rounded-[1.5rem] bg-[var(--chip)] p-3">
                        {l.design ? (
                          <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[var(--surface)] px-1.5">
                            <LabShoe alt={t.customDesign} colours={Object.fromEntries(
                              LAB_PARTS.map((part, i) => [part, l.design.split(",")[i] ?? LAB_DEFAULT[part]]),
                            ) as LabColours} />
                          </span>
                        ) : (
                          <ShoeImage src={l.product.img} alt={l.product.name} baseHue={l.product.baseHue}
                            targetHue={COLOURS[l.product.colour]?.targetHue ?? 80}
                            full={l.product.hueFull} fade={l.product.hueFade}
                            className="size-20 shrink-0 rounded-2xl object-cover" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-display leading-tight">{l.product.name}</p>
                          <p className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--dim)]">
                            UK {l.size}
                            {l.design && (
                              <>
                                <span aria-hidden>·</span> {t.customDesign}
                                <span className="flex" aria-hidden>
                                  {l.design.split(",").map((hex, i) => (
                                    <span key={i} className="-mr-1 size-3.5 rounded-full ring-2 ring-[var(--chip)]" style={{ background: hex }} />
                                  ))}
                                </span>
                              </>
                            )}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full bg-[var(--surface)] p-0.5">
                              <button type="button" aria-label={t.decrease} onClick={() => setQty.mutate({ id: l.id, qty: l.qty - 1 })}
                                className="grid size-8 place-items-center rounded-full hover:bg-[var(--chip-hover)]"><Minus className="size-3.5" /></button>
                              <span className="min-w-5 text-center text-sm font-bold tabular-nums">{l.qty}</span>
                              <button type="button" aria-label={t.increase} onClick={() => setQty.mutate({ id: l.id, qty: Math.min(10, l.qty + 1) })}
                                className="grid size-8 place-items-center rounded-full hover:bg-[var(--chip-hover)]"><Plus className="size-3.5" /></button>
                            </div>
                            <p className="font-bold">{taka(l.product.price * l.qty)}</p>
                          </div>
                        </div>
                        <button type="button" aria-label={`${pname(l.product)} — ${t.remove}`}
                          onClick={() => setQty.mutate({ id: l.id, qty: 0 })}
                          className="self-start rounded-full p-2 text-[var(--dim)] hover:text-[#ff6b8a]">
                          <Trash2 className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <form className="mt-6 flex gap-2" onSubmit={(e) => {
                    e.preventDefault();
                    if (promo.trim().toUpperCase() === "STRYDE10") { setPromoOn(true); setPromoMsg(t.promoOk); }
                    else { setPromoOn(false); setPromoMsg(t.promoBad); }
                  }}>
                    <input {...FIELDS.placeOrder.promoCode} aria-label={t.promoPh} value={promo}
                      onChange={(e) => setPromo(e.target.value)} placeholder={t.promoPh}
                      className="min-w-0 flex-1 rounded-full border border-[var(--line)] bg-[var(--chip)] px-4 py-3 text-sm uppercase outline-none placeholder:normal-case placeholder:text-[var(--dim)] focus:border-[var(--accent)]" />
                    <button type="submit" className="btn btn-dark shrink-0 px-6 py-3 text-sm">{t.apply}</button>
                  </form>
                  {promoMsg && <p className="mt-2 text-sm font-medium" style={{ color: promoOn ? BRAND : "#ff6b8a" }}>{promoMsg}</p>}
                  <dl className="mt-7 space-y-2.5 border-t border-[var(--line)] pt-6 text-[15px]">
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">{t.subtotal}</dt><dd className="font-medium">{taka(subtotal)}</dd></div>
                    {discount > 0 && <div className="flex justify-between" style={{ color: BRAND }}><dt>{t.discount}{vipJoined ? ` (VIP ${vipJoined}${promoOn ? " + promo" : ""})` : ""}</dt><dd>−{taka(discount)}</dd></div>}
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">{t.delivery}</dt><dd className="font-medium">{delivery === 0 ? t.free : taka(delivery)}</dd></div>
                    {delivery > 0 && <p className="text-sm text-[var(--dim)]">{t.freeHint(taka(5000 - (subtotal - discount)))}</p>}
                    <div className="flex justify-between border-t border-[var(--line)] pt-3 text-lg font-bold">
                      <dt>{t.total}</dt><dd style={{ color: BRAND }}>{taka(total)}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="co-name" className="mb-1.5 block text-sm font-bold">{t.name} *</label>
                    <input {...FIELDS.placeOrder.name} id="co-name" value={form.name} placeholder={t.namePh}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-2xl border border-[var(--line)] bg-[var(--chip)] px-4 py-3.5 outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]" />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="mb-1.5 block text-sm font-bold">{t.phone} *</label>
                    <input {...FIELDS.placeOrder.phone} id="co-phone" inputMode="tel" value={form.phone} placeholder="01XXXXXXXXX"
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-2xl border border-[var(--line)] bg-[var(--chip)] px-4 py-3.5 outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]" />
                  </div>
                  <div>
                    <label htmlFor="co-address" className="mb-1.5 block text-sm font-bold">{t.address} *</label>
                    <textarea {...FIELDS.placeOrder.address} id="co-address" rows={3} value={form.address} placeholder={t.addressPh}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full rounded-2xl border border-[var(--line)] bg-[var(--chip)] px-4 py-3.5 outline-none placeholder:text-[var(--dim)] focus:border-[var(--accent)]" />
                  </div>
                  <fieldset>
                    <legend className="mb-2 text-sm font-bold">{t.payment}</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {([["cod", t.codShort], ["bkash", t.bkash], ["nagad", t.nagad]] as const).map(([key, label]) => (
                        <button key={key} type="button" aria-pressed={form.payment === key}
                          onClick={() => setForm({ ...form, payment: key })}
                          className={`btn px-2 py-3.5 text-sm ${form.payment === key ? "btn-primary" : "btn-ghost"}`}>{label}</button>
                      ))}
                    </div>
                    {form.payment !== "cod" && <p className="mt-2 text-sm text-[var(--dim)]">{t.payNote(form.payment === "bkash" ? t.bkash : t.nagad)}</p>}
                  </fieldset>
                  <dl className="space-y-2.5 rounded-[1.5rem] bg-[var(--chip)] p-5 text-[15px]">
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">{cartCount} {t.pairs}</dt><dd>{taka(subtotal)}</dd></div>
                    {discount > 0 && <div className="flex justify-between" style={{ color: BRAND }}><dt>{t.discount}</dt><dd>−{taka(discount)}</dd></div>}
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">{t.delivery}</dt><dd>{delivery === 0 ? t.free : taka(delivery)}</dd></div>
                    <div className="flex justify-between border-t border-[var(--line)] pt-2.5 font-bold"><dt>{t.totalPay}</dt><dd style={{ color: BRAND }}>{taka(total)}</dd></div>
                  </dl>
                  {formError && <p className="font-medium text-[#ff6b8a]" role="alert">{formError}</p>}
                </div>
              )}
            </div>
            {step !== "done" && cartLines.length > 0 && (
              <div className="border-t border-[var(--line)] px-6 pb-safe pt-4">
                {step === "cart" ? (
                  <button type="button" onClick={() => { setFormError(""); setStep("form"); }}
                    className="btn btn-primary mb-2 w-full py-4 text-base">
                    {t.checkout} — {taka(total)} <ArrowRight className="size-5" />
                  </button>
                ) : (
                  <div className="flex gap-2 pb-2">
                    <button type="button" onClick={() => setStep("cart")} className="btn btn-ghost px-6 py-4">{t.back}</button>
                    <button type="button" disabled={placeOrder.isPending} onClick={submitOrder}
                      className="btn btn-primary flex-1 py-4 disabled:opacity-60">
                      {placeOrder.isPending ? t.sending : `${t.confirmOrder} — ${taka(total)}`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div role="status"
          className="btn-primary animate-pop fixed inset-x-4 bottom-safe-offset-4 z-[60] mx-auto flex max-w-sm items-center gap-2.5 rounded-full px-5 py-3.5 font-bold shadow-2xl">
          <Check className="size-5 shrink-0" />
          <span className="min-w-0 flex-1">{toast}</span>
          <button type="button" onClick={() => { setToast(""); setStep("cart"); setCartOpen(true); }}
            className="shrink-0 underline underline-offset-4">{t.viewBag}</button>
        </div>
      )}
    </div>
  );
}
