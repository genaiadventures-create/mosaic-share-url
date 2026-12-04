// /llms.txt and /llms-full.txt (https://llmstxt.org): a plain markdown summary for AI assistants.
// Built from home/content.ts so the facts match the visible page and its JSON-LD.
import {
  ANDROID_URL,
  BOOKS,
  BOOKS_FAQ,
  BOOKS_LINE,
  BOOK_SPECS,
  FAQ,
  IOS_URL,
  PRICE_LINE,
  SITE_URL,
  amazonUrl,
  type Book,
} from "./home/content.ts";
import {
  BEDTIME_FAQ_ITEMS,
  BEDTIME_SOURCES,
  COLOR_WRITE_FAQ_ITEMS,
  MAHABHARATA_FAQ_ITEMS,
  MAHABHARATA_SOURCES,
  type Source,
} from "./home/geo-content.ts";
import {
  GENERATOR_CHECKLIST,
  GENERATOR_FAQ_ITEMS,
  GENERATOR_SOURCES,
  GENERATOR_STEPS,
  ROUNDUP_APPS,
  ROUNDUP_FAQ_ITEMS,
  ROUNDUP_LEAD,
  ROUNDUP_METHOD,
  ROUNDUP_SOURCES,
  type RoundupApp,
} from "./home/guides-content.ts";

import {
  CHATGPT_APP_URL,
  CHATGPT_COMPARE_HEAD,
  CHATGPT_COMPARE_ROWS,
  CHATGPT_FAQ,
  CHATGPT_FORMAT,
  CHATGPT_INTRO,
  CHATGPT_LEAD,
  CHATGPT_PROMPTS,
  CHATGPT_SAFETY,
  CHATGPT_STEPS,
  CHATGPT_TIPS,
} from "./home/chatgpt-content.ts";
import { NAME_FAQ_ITEMS, NAME_LEAD, NAME_PATH, NAME_STEPS } from "./home/name-story-content.ts";

type Link = { name: string; path: string; note: string };

const PAGES: Link[] = [
  { name: "Bedtime story in ChatGPT with Mosaic", path: "/chatgpt", note: "Bedtime stories inside ChatGPT: can ChatGPT make a story with your child's name, samples, starter prompts, ChatGPT app vs mobile app, availability and account help" },
  { name: "Personalized bedtime story with your child's name", path: NAME_PATH, note: "How to make a bedtime story with your child's name in the Mosaic app or in ChatGPT: setup steps, which name to use, narration, story length, review and free stories to try" },
  { name: "Mosaic home", path: "/", note: "What the app does, pricing, books and FAQ" },
  { name: "Mosaic Books", path: "/books", note: "The two color-and-write paperbacks: format, scene lists, ISBNs, prices, FAQ and Amazon links" },
  {
    name: "Best personalized bedtime story app",
    path: "/best-personalized-bedtime-story-app",
    note: "How Mosaic makes a story, story length, safety, pricing, platforms, and a comparison of audio-library, read-along and generator apps with cited research",
  },
  {
    name: "Best bedtime story apps for kids",
    path: "/best-bedtime-story-apps",
    note: "Honest 2026 comparison of Mosaic, Oscar Stories, Moshi, Calm Kids, Epic and Wonderbly: personalization, narration, ages, price and platforms, with sources checked November 2026",
  },
  {
    name: "AI bedtime story generator: is it safe for kids?",
    path: "/ai-bedtime-story-generator",
    note: "How AI story generators work, what to check before using one, how Mosaic handles privacy, ads and review, and the steps to make a story with your child's name",
  },
  {
    name: "Mahabharata story book for kids",
    path: "/mahabharata-story-for-kids-book",
    note: "Arjuna's Archery School: age suitability, scene list, how it relates to the epic, and cited sources",
  },
  {
    name: "Color-and-write books for ages 5-8",
    path: "/color-and-write-books-ages-5-8",
    note: "What a color-and-write book is, ages, page and scene counts, how to use it, and cited research",
  },
];

const LEGAL: Link[] = [
  { name: "Privacy policy", path: "/privacy-policy", note: "How Mosaic handles personal data" },
  { name: "Terms and conditions", path: "/terms-and-conditions", note: "Terms of use for the app" },
];

const link = ({ name, path, note }: Link) => `- [${name}](${SITE_URL}${path}): ${note}`;

const bookLine = (b: Book) =>
  `- [${b.title}: ${b.subtitle}](${amazonUrl(b.asin)}): ${b.blurb} Paperback, ages 5-8, 50 pages, 22 scenes, $${b.price} on Amazon. ASIN ${b.asin}${b.isbn ? `, ISBN ${b.isbn}` : ""}.`;

export function llmsTxt(): string {
  return [
    "# Mosaic",
    "",
    "> Mosaic is an iPhone and Android app that writes a new bedtime story with your child as the hero, adds a storybook-style illustration and reads the story aloud. Mosaic also publishes two color-and-write paperback story books for ages 5-8, sold on Amazon.",
    "",
    "Key facts:",
    "",
    "- Best for ages 3 to 10; in the app a parent picks an age group from 0-3 up to 12+.",
    `- Pricing: ${PRICE_LINE} Cancel any time in the App Store or Google Play.`,
    "- Stories are written, illustrated and narrated with AI. No ads. A grown-up sets up the app and can read every story first. Accounts are for adults 18+; stories are private to the account by default.",
    "- Story length: the 0-3 age group gets one chapter and the 4-6 group gets two. Each chapter is requested at more than 300 words.",
    "- Platforms: iPhone and iPad (iOS 15.1 or later) and Android. The App Store listing shows English only.",
    "- Story types: personalized generator (Mosaic), pre-written audio library (for example Moshi), read-along book app (for example Epic).",
    "- Narration in a female or male voice.",
    `- Books: ${BOOKS_LINE}`,
    `- Book format: ${BOOK_SPECS} The pictures were made with AI image tools and the story text was drafted with an AI writing assistant, then reviewed by the publisher.`,
    "- Contact: support@mosaicai.in",
    "",
    "## Pages",
    "",
    ...PAGES.map(link),
    "",
    "## Mosaic in ChatGPT",
    "",
    CHATGPT_LEAD,
    CHATGPT_FORMAT,
    "Samples need no Mosaic sign-in. Google sign-in gives a free monthly allowance of personalised stories. Available in the US, Canada, the UK, Australia, New Zealand and India; accounts are separate from the mobile app.",
    `- [Open Mosaic in ChatGPT](${CHATGPT_APP_URL}): Mosaic Bedtime Stories`,
    "",
    "## Get the app",
    "",
    `- [Mosaic on the App Store (iPhone)](${IOS_URL}): Mosaic: Create Bedtime Stories`,
    `- [Mosaic on Google Play (Android)](${ANDROID_URL}): Mosaic: Create Bedtime Stories`,
    "",
    "## Books",
    "",
    ...BOOKS.map(bookLine),
    "",
    "## Optional",
    "",
    `- [Full text for AI assistants](${SITE_URL}/llms-full.txt): This file plus the complete FAQ`,
    ...LEGAL.map(link),
    "",
  ].join("\n");
}

const qaBlock = (items: { q: string; a: string }[]) => items.flatMap(({ q, a }) => [`### ${q}`, "", a, ""]);
const appLine = (a: RoundupApp) =>
  `- [${a.name}](${a.url}): ${a.what}. Personalization: ${a.personalization}. Narration: ${a.narration}. Ages: ${a.ages}. Price: ${a.price}. Platforms: ${a.platforms}.`;
const sourceBlock = (items: Source[]) => items.map((s) => `- [${s.label}](${s.href}): ${s.supports}`);

export function llmsFullTxt(): string {
  return [
    llmsTxt().trimEnd(),
    "",
    `## Mosaic in ChatGPT (${SITE_URL}/chatgpt)`,
    "",
    CHATGPT_INTRO,
    "",
    ...CHATGPT_STEPS.map((step, i) => `${i + 1}. ${step}`),
    "",
    "Starter prompts:",
    "",
    ...CHATGPT_PROMPTS.map((prompt) => `- ${prompt}`),
    "",
    "Tips:",
    "",
    ...CHATGPT_TIPS.map((tip) => `- ${tip}`),
    "",
    CHATGPT_SAFETY,
    "",
    "Mosaic in ChatGPT compared with the Mosaic mobile app:",
    "",
    ...CHATGPT_COMPARE_ROWS.map(([label, inChatGPT, inApp]) => `- ${label}. ${CHATGPT_COMPARE_HEAD[1]}: ${inChatGPT} ${CHATGPT_COMPARE_HEAD[2]}: ${inApp}`),
    "",
    ...qaBlock(CHATGPT_FAQ),
    `## Personalized bedtime story with your child's name (${SITE_URL}${NAME_PATH})`,
    "",
    NAME_LEAD,
    "",
    "Steps in the Mosaic app:",
    "",
    ...NAME_STEPS.map((s, i) => `${i + 1}. ${s.lead} ${s.detail}`),
    "",
    ...qaBlock(NAME_FAQ_ITEMS),
    "## FAQ",
    "",
    ...qaBlock(FAQ),
    `## Personalized bedtime story apps (${SITE_URL}/best-personalized-bedtime-story-app)`,
    "",
    ...qaBlock(BEDTIME_FAQ_ITEMS),
    "Sources:",
    "",
    ...sourceBlock(BEDTIME_SOURCES),
    "",
    `## Best bedtime story apps for kids (${SITE_URL}/best-bedtime-story-apps)`,
    "",
    ROUNDUP_LEAD,
    "",
    "Comparison, checked November 2026 against each company's own site or store listing (not a ranking):",
    "",
    ...ROUNDUP_APPS.map(appLine),
    "",
    "How the apps were judged:",
    "",
    ...ROUNDUP_METHOD.map((m) => `- ${m}`),
    "",
    ...qaBlock(ROUNDUP_FAQ_ITEMS),
    "Sources:",
    "",
    ...sourceBlock(ROUNDUP_SOURCES),
    "",
    `## AI bedtime story generator (${SITE_URL}/ai-bedtime-story-generator)`,
    "",
    ...qaBlock(GENERATOR_FAQ_ITEMS),
    "What to check before using a generator:",
    "",
    ...GENERATOR_CHECKLIST.map((c) => `- ${c.lead} ${c.detail}`),
    "",
    "Steps to make a story with your child's name in Mosaic:",
    "",
    ...GENERATOR_STEPS.map((c, i) => `${i + 1}. ${c.lead} ${c.detail}`),
    "",
    "Sources:",
    "",
    ...sourceBlock(GENERATOR_SOURCES),
    "",
    `## Mahabharata story book for kids (${SITE_URL}/mahabharata-story-for-kids-book)`,
    "",
    ...qaBlock(MAHABHARATA_FAQ_ITEMS),
    "Sources:",
    "",
    ...sourceBlock(MAHABHARATA_SOURCES),
    "",
    `## Color-and-write books for ages 5-8 (${SITE_URL}/color-and-write-books-ages-5-8)`,
    "",
    ...qaBlock(COLOR_WRITE_FAQ_ITEMS),
    `## Mosaic books FAQ (${SITE_URL}/books)`,
    "",
    ...qaBlock(BOOKS_FAQ),
  ].join("\n");
}

export function textResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
