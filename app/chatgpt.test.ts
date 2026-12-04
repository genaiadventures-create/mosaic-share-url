import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { it } from "node:test";
import {
  CHATGPT_APP_URL,
  CHATGPT_COMPARE_HEAD,
  CHATGPT_COMPARE_ROWS,
  CHATGPT_DEMO_URL,
  CHATGPT_FAQ,
  CHATGPT_FORMAT,
  CHATGPT_H1,
  CHATGPT_INTRO,
  CHATGPT_LEAD,
  CHATGPT_MOBILE_CTA,
  CHATGPT_MOBILE_URL,
  CHATGPT_NAME_A,
  CHATGPT_NAME_PAGE_LINK,
  CHATGPT_NAME_Q,
  CHATGPT_PATH,
  CHATGPT_PROMPTS,
  CHATGPT_SAFETY,
  CHATGPT_STEPS,
  CHATGPT_TIPS,
} from "./home/chatgpt-content.ts";
import { NAME_PATH } from "./home/name-story-content.ts";
import { PAGE_DATES, SITE_URL, faqPageNode, innerPageNodes, marketingMetadata } from "./marketing-seo.ts";
import { llmsFullTxt, llmsTxt } from "./llms.ts";
import { FEED_ORDER, PAGE_META } from "./page-meta.ts";
import sitemap from "./sitemap.ts";

const pageSource = readFileSync(new URL("./home/chatgpt/page.tsx", import.meta.url), "utf8");
const copy = [CHATGPT_H1, CHATGPT_INTRO, CHATGPT_LEAD, CHATGPT_FORMAT, CHATGPT_SAFETY, CHATGPT_NAME_Q, CHATGPT_NAME_A,
  ...CHATGPT_TIPS, ...CHATGPT_STEPS, ...CHATGPT_PROMPTS, ...CHATGPT_FAQ.flatMap(({ q, a }) => [q, a])].join(" ");
const answer = (q: string) => CHATGPT_FAQ.find((item) => item.q === q)?.a ?? "";

it("uses the published ChatGPT app URL and a gpt mobile acquisition link", () => {
  assert.equal(CHATGPT_APP_URL, "https://chatgpt.com/plugins/plugin_asdk_app_6b08ce109e988191bf31535a4617bc5c");
  assert.equal(CHATGPT_MOBILE_URL, "https://share.mosaicai.in/get?ref=gpt");
  assert.match(pageSource, /href=\{CHATGPT_APP_URL\}/);
  assert.match(pageSource, /href=\{CHATGPT_MOBILE_URL\}/);
});

it("has a playable local demo with metadata preload and inline controls", () => {
  assert.equal(CHATGPT_DEMO_URL, "/video/mosaic-chatgpt-app-demo.mp4");
  assert.ok(existsSync(new URL(`../public${CHATGPT_DEMO_URL}`, import.meta.url)));
  assert.match(pageSource, /<video\s+controls\s+preload="metadata"\s+playsInline/);
  assert.match(pageSource, /src=\{CHATGPT_DEMO_URL\} type="video\/mp4"/);
});

it("offers the three requested prompts, including a first name and sleepy dragon", () => {
  assert.deepEqual(CHATGPT_PROMPTS, [
    "Read me a sample bedtime story about the stars.",
    "Surprise me with a short bedtime story.",
    "Create a gentle bedtime story for my child Maya about a sleepy dragon.",
  ]);
  assert.match(CHATGPT_STEPS[0], /app directory.*mention Mosaic/);
  assert.match(pageSource, /CHATGPT_PROMPTS\.map/);
});

it("keeps ChatGPT copy within the feature and privacy claim boundaries", () => {
  assert.match(CHATGPT_FORMAT, /narration audio when available/);
  assert.match(CHATGPT_FORMAT, /no pictures in the ChatGPT app/);
  assert.match(CHATGPT_SAFETY, /written by AI and screened by automatic filters, not reviewed by people/);
  assert.doesNotMatch(copy, /illustrat|read.along|highlight|COPPA|unlimited|\b\d+\s+(?:free\s+)?stories|\b(?:five|ten)\s+(?:free\s+)?stories/i);
  assert.doesNotMatch(copy, /Moshi|Oscar|Calm|Epic|Wonderbly|magical|revolutionary|effortless|in seconds/i);
  assert.equal(CHATGPT_MOBILE_CTA, "Want unlimited listening and more stories? Get the Mosaic app");
  assert.match(answer("Is Mosaic in ChatGPT free?"), /free monthly allowance/);
  assert.match(answer("What information about my child does it ask for?"), /Only a first name or a character name/);
  assert.match(answer("Is this the same account as the Mosaic mobile app?"), /separate from your mobile app account/);
  assert.match(answer("Which countries is it available in?"), /United States, Canada, the United Kingdom, Australia, New Zealand and India/);
});

it("publishes the exact visible FAQ as FAQPage JSON-LD", () => {
  const faq = faqPageNode(CHATGPT_PATH, CHATGPT_FAQ);
  assert.equal(faq["@id"], `${SITE_URL}${CHATGPT_PATH}#faq`);
  assert.equal(CHATGPT_FAQ.length, 9);
  assert.deepEqual(faq.mainEntity.map(({ name, acceptedAnswer }) => [name, acceptedAnswer.text]), CHATGPT_FAQ.map(({ q, a }) => [q, a]));
  assert.match(pageSource, /faqPageNode\(PATH, CHATGPT_FAQ\)/);
  assert.match(pageSource, /CHATGPT_FAQ\.map/);
  assert.match(answer("How do I delete my data?"), /support@mosaicai\.in/);
  assert.match(readFileSync(new URL("./support/page.tsx", import.meta.url), "utf8"), /support@mosaicai\.in/);
});

it("uses canonical marketing metadata, dated entity and breadcrumb nodes, and sitemap/feed discovery", () => {
  const { title, description } = PAGE_META[CHATGPT_PATH];
  const meta = marketingMetadata(CHATGPT_PATH, title, description);
  assert.equal(meta.alternates?.canonical, `${SITE_URL}${CHATGPT_PATH}`);
  assert.doesNotMatch(description, /illustrat|unlimited|read.along/i);
  const { webPage, breadcrumb } = innerPageNodes(CHATGPT_PATH, CHATGPT_H1, {
    datePublished: PAGE_DATES[CHATGPT_PATH], dateModified: PAGE_DATES[CHATGPT_PATH],
  });
  assert.equal(webPage.url, `${SITE_URL}${CHATGPT_PATH}`);
  assert.equal(breadcrumb.itemListElement[1].item, webPage.url);
  assert.ok(sitemap().some(({ url, lastModified }) => url === webPage.url && lastModified === webPage.dateModified));
  assert.ok(FEED_ORDER.includes(CHATGPT_PATH));
  assert.match(pageSource, /\.\.\.entityNodes\(\), webPage, breadcrumb/);
});

it("makes ChatGPT discoverable from both homepages", () => {
  for (const file of ["./home/page.tsx", "./page.tsx"]) {
    const source = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.match(source, /Also in ChatGPT/);
    assert.match(source, /CHATGPT_HOME_COPY/);
    assert.match(source, /CHATGPT_HOME_LINK/);
  }
});

it("includes ChatGPT facts in llms.txt and all visible FAQ, steps and prompts in llms-full.txt", () => {
  const short = llmsTxt();
  const full = llmsFullTxt();
  assert.ok(short.includes(`(${SITE_URL}${CHATGPT_PATH})`));
  assert.ok(short.includes(CHATGPT_APP_URL));
  assert.ok(short.includes(CHATGPT_FORMAT));
  for (const text of [CHATGPT_SAFETY, ...CHATGPT_STEPS, ...CHATGPT_PROMPTS, ...CHATGPT_FAQ.flatMap(({ q, a }) => [q, a])]) {
    assert.ok(full.includes(text), text);
  }
});

it("answers the search question first: ChatGPT bedtime story with a child's name, text and audio only, no OpenAI claims", () => {
  assert.equal(CHATGPT_FAQ[0].q, CHATGPT_NAME_Q);
  assert.equal(CHATGPT_FAQ[0].a, CHATGPT_NAME_A);
  assert.match(CHATGPT_NAME_Q, /ChatGPT make a bedtime story with my child's name/);
  assert.match(CHATGPT_NAME_A, /first name or a character name/);
  assert.match(CHATGPT_NAME_A, /narration audio when available/);
  assert.match(answer("Does a bedtime story in ChatGPT come with pictures?"), /^No\..*no pictures/);
  assert.match(answer("Is Mosaic made by OpenAI?"), /^No\. ChatGPT is made by OpenAI\. Mosaic Bedtime Stories is a separate app made by Mosaic/);
  assert.doesNotMatch(copy, /partner|endorse|official|certified|approved by/i);
  assert.ok(pageSource.includes("CHATGPT_NAME_A") && pageSource.includes("CHATGPT_TIPS.map"));
  assert.match(pageSource, new RegExp(`href=\\{NAME_PATH\\}`));
  assert.equal(CHATGPT_NAME_PAGE_LINK.includes("child's name"), true);
  assert.ok(NAME_PATH.startsWith("/"));
});

it("keeps mobile-app-only features inside the labelled comparison table", () => {
  assert.deepEqual(CHATGPT_COMPARE_HEAD, ["", "Mosaic in ChatGPT", "Mosaic mobile app"]);
  for (const [label, inChatGPT, inApp] of CHATGPT_COMPARE_ROWS) {
    assert.ok(label && inChatGPT && inApp, label);
    // The ChatGPT column never claims pictures, illustrations or read-along; the mobile column may name its storybook illustration.
    assert.doesNotMatch(inChatGPT.replace("There are no pictures.", ""), /illustrat|picture|read.along|highlight/i, label);
    assert.doesNotMatch(`${inChatGPT} ${inApp}`, /read.along|highlight|unlimited|every scene|each scene|\b\d+\s+(?:free\s+)?stories/i, label);
  }
  assert.match(CHATGPT_COMPARE_ROWS[0][1], /There are no pictures/);
  assert.match(CHATGPT_COMPARE_ROWS[2][1], /separate from the mobile app/);
  assert.match(pageSource, /CHATGPT_COMPARE_ROWS\.map/);
});
