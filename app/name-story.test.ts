import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { it } from "node:test";
import { CHATGPT_APP_URL, CHATGPT_PATH, CHATGPT_PROMPTS } from "./home/chatgpt-content.ts";
import {
  NAME_CTA,
  NAME_CTA_NOTE,
  NAME_FAQ,
  NAME_FAQ_ITEMS,
  NAME_GET_URL,
  NAME_H1,
  NAME_LEAD,
  NAME_PATH,
  NAME_STEPS,
} from "./home/name-story-content.ts";
import { llmsFullTxt, llmsTxt } from "./llms.ts";
import { PAGE_DATES, SITE_URL, faqPageNode, innerPageNodes, marketingMetadata } from "./marketing-seo.ts";
import { FEED_ORDER, PAGE_META } from "./page-meta.ts";
import { CHANNELS, parseReferral } from "./referral.ts";
import sitemap from "./sitemap.ts";

const pageSource = readFileSync(new URL("./home/personalized-bedtime-story-with-childs-name/page.tsx", import.meta.url), "utf8");
const bareSource = readFileSync(new URL("./personalized-bedtime-story-with-childs-name/page.tsx", import.meta.url), "utf8");
const copy = [
  NAME_H1,
  NAME_LEAD,
  NAME_CTA,
  NAME_CTA_NOTE,
  ...NAME_STEPS.flatMap(({ lead, detail }) => [lead, detail]),
  ...NAME_FAQ_ITEMS.flatMap(({ q, a }) => [q, a]),
].join(" ");

it("links its CTAs to share.mosaicai.in/get with a web campaign that the referral parser knows as a channel", () => {
  assert.equal(NAME_GET_URL, "https://share.mosaicai.in/get?ref=web-name");
  const ref = new URL(NAME_GET_URL).searchParams.get("ref");
  assert.ok(CHANNELS.has("web"));
  assert.deepEqual(parseReferral(ref, undefined), { channel: "web", referralCode: "" });
  assert.equal((pageSource.match(/href=\{NAME_GET_URL\}/g) ?? []).length, 2, "top and bottom CTA");
  assert.doesNotMatch(pageSource, /href="https?:\/\/(?!share\.mosaicai\.in\/get\?ref=)/);
});

it("serves on the marketing host only, with canonical metadata, dated nodes, sitemap and feed entries", () => {
  assert.match(bareSource, /notFound\(\)/);
  const { title, description } = PAGE_META[NAME_PATH];
  assert.ok(title.length <= 60 && description.length >= 70 && description.length <= 160);
  assert.match(title, /Personalized Bedtime Story With Your Child's Name/);
  const meta = marketingMetadata(NAME_PATH, title, description);
  assert.equal(meta.alternates?.canonical, `${SITE_URL}${NAME_PATH}`);
  assert.equal(meta.openGraph && "url" in meta.openGraph ? meta.openGraph.url : "", `${SITE_URL}${NAME_PATH}`);
  const { webPage, breadcrumb } = innerPageNodes(NAME_PATH, "x", { datePublished: "2026-12-03", dateModified: PAGE_DATES[NAME_PATH] });
  assert.equal(breadcrumb.itemListElement[1].item, webPage.url);
  assert.ok(sitemap().some(({ url, lastModified }) => url === `${SITE_URL}${NAME_PATH}` && lastModified === PAGE_DATES[NAME_PATH]));
  assert.ok(FEED_ORDER.includes(NAME_PATH));
  assert.match(pageSource, /\.\.\.entityNodes\(\), webPage, breadcrumb, faqPageNode\(PATH, NAME_FAQ_ITEMS\)/);
});

it("renders every FAQ question as a visible H2 answer and publishes the same text as FAQPage JSON-LD", () => {
  assert.equal(NAME_FAQ_ITEMS.length, Object.keys(NAME_FAQ).length);
  assert.equal(new Set(NAME_FAQ_ITEMS.map((i) => i.q)).size, NAME_FAQ_ITEMS.length);
  for (const key of Object.keys(NAME_FAQ)) assert.match(pageSource, new RegExp(`<QA \\{\\.\\.\\.FAQ\\.${key}\\}`), key);
  for (const { q } of NAME_FAQ_ITEMS) assert.match(q, /\?$/);
  const node = faqPageNode(NAME_PATH, NAME_FAQ_ITEMS);
  assert.deepEqual(node.mainEntity.map((e) => [e.name, e.acceptedAnswer.text]), NAME_FAQ_ITEMS.map(({ q, a }) => [q, a]));
  assert.match(NAME_FAQ.how.q, /bedtime story with my child's name/);
});

it("keeps copy inside the verified claim boundaries", () => {
  // One illustration per story, narration without read-along, no counts of free stories, no outcome or safety promises.
  assert.doesNotMatch(copy, /each scene|every scene|every chapter|each chapter|read.along|highlight|word.by.word|light up/i);
  assert.doesNotMatch(copy, /\b\d+\s+(?:free\s+)?stories|\b(?:five|ten)\s+(?:free\s+)?stories|unlimited|tokens?\b|credits?\b/i);
  assert.doesNotMatch(copy, /COPPA|certified|safe for (?:kids|children)|reviewed by (?:our team|humans|experts)|sleep (?:faster|better)|minutes? (?:saved|a night)|downloads?\b|best (?:bedtime|app)/i);
  assert.doesNotMatch(copy, /Moshi|Oscar|Calm|Epic|Wonderbly|Purrytale|HabitStories|Yoto|Tonies/i, "no competitor names");
  assert.doesNotMatch(copy, /OpenAI (?:partner|endorse)|official|partnership/i);
  assert.doesNotMatch(copy, /no ads|screen-free/i, "ad policy and screen-free are not verified for this page");
  assert.doesNotMatch(copy, /magical|revolutionary|effortless|in seconds|unlock|seamless|\u2014|!/i);
  // Review and ChatGPT boundaries.
  assert.match(NAME_FAQ.review.a, /^No\. Stories are written by AI and are not reviewed by people/);
  assert.match(NAME_FAQ.chatgpt.a, /text, with narration audio when available/);
  assert.match(NAME_FAQ.chatgpt.a, /no pictures in the ChatGPT app/);
  assert.match(NAME_FAQ.chatgpt.a, /account is separate from the mobile app/);
  assert.match(NAME_FAQ.cost.a, /free stories to try/);
  assert.doesNotMatch(NAME_FAQ.cost.a, /\$/);
});

it("states the verified app setup and chapter rules, and never promises the name field alone writes the name into the text", () => {
  assert.match(NAME_FAQ.how.a, /first name.*age group.*hobbies/);
  assert.deepEqual(NAME_STEPS.map((s) => s.lead), [
    "Type the name.",
    "Pick an age group.",
    "Choose hobbies.",
    "Describe the story.",
    "Pick a style and a voice.",
    "Read or listen.",
  ]);
  assert.match(NAME_STEPS[1].detail, /0-3, 4-6, 7-9, 10-12 or 12\+/);
  assert.match(NAME_STEPS[1].detail, /0-3 gets one chapter and 4-6 gets two/);
  assert.match(NAME_STEPS[3].detail, /name here too/);
  assert.match(NAME_FAQ.appears.a, /use the name in your idea too/);
  assert.match(NAME_FAQ.length.a, /two chapters.*more than 300 words/);
  assert.match(NAME_FAQ.privacy.a, /first name is enough/);
  assert.ok(CHATGPT_PROMPTS[2].includes("child Maya"), "the page quotes the existing sample prompt");
  assert.match(pageSource, /CHATGPT_PROMPTS\[2\]/);
});

it("links to the ChatGPT page and the ChatGPT app, and back from the guides", () => {
  assert.match(pageSource, /href=\{CHATGPT_APP_URL\}/);
  assert.match(pageSource, /href=\{CHATGPT_PATH\}/);
  assert.equal(CHATGPT_PATH, "/chatgpt");
  assert.ok(CHATGPT_APP_URL.startsWith("https://chatgpt.com/"));
  for (const file of ["./home/best-personalized-bedtime-story-app/page.tsx", "./components/GeoPageLayout.tsx"]) {
    assert.match(readFileSync(new URL(file, import.meta.url), "utf8"), /\/personalized-bedtime-story-with-childs-name/, file);
  }
});

it("lists the page in llms.txt and puts its steps and FAQ in llms-full.txt", () => {
  assert.ok(llmsTxt().includes(`(${SITE_URL}${NAME_PATH})`));
  const full = llmsFullTxt();
  assert.ok(full.includes(`## Personalized bedtime story with your child's name (${SITE_URL}${NAME_PATH})`));
  for (const { lead, detail } of NAME_STEPS) assert.ok(full.includes(`${lead} ${detail}`), lead);
});
