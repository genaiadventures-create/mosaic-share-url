// Visible copy for /personalized-bedtime-story-with-childs-name. The page renders it, emits the FAQ as FAQPage JSON-LD,
// and app/llms.ts reuses it, so the page, its markup and llms.txt cannot drift apart.
//
// Claim sources (checked 2026-12-03):
// - App setup steps and style list: mosaic-ai/app/story/step1-4.tsx, character.tsx, style.tsx, voice.tsx.
// - Chapters by age group (0-3 = 1, 4-6 = 2) and "more than 300 words" per chapter: mosaic-backend storyController.ts.
// - ChatGPT app (first name, gentle tone, peaceful ending, text + narration when available, no pictures): mosaic-chatgpt-app
//   src/mcp/tools.ts and src/safety/index.ts, plus chatgpt-content.ts.
// - The mobile app sends the typed idea, hobbies, age group and gender to the story prompt, not the name field, so this page
//   never promises that the name field alone puts the name into the text (see NAME_FAQ.appears).
import type { QA } from "../marketing-seo.ts";

export const NAME_PATH = "/personalized-bedtime-story-with-childs-name";
export const NAME_GET_URL = "https://share.mosaicai.in/get?ref=web-name";

export const NAME_H1 = "Make a personalized bedtime story with your child's name";
export const NAME_LEAD =
  "In the Mosaic app you enter your child's first name, an age group, hobbies and a story idea, then pick a style and a voice. Mosaic writes a new story, adds a storybook illustration and reads it aloud. In ChatGPT, Mosaic writes a gentle story around the first name you give.";
export const NAME_CTA = "Get the Mosaic app";
export const NAME_CTA_NOTE = "Free stories to try on iPhone and Android.";

export type Step = { lead: string; detail: string };

export const NAME_STEPS: Step[] = [
  { lead: "Type the name.", detail: "The name field asks for your child's first name. Use a nickname if you would rather not use the real one." },
  { lead: "Pick an age group.", detail: "Choose 0-3, 4-6, 7-9, 10-12 or 12+. The age group sets the story length: 0-3 gets one chapter and 4-6 gets two." },
  { lead: "Choose hobbies.", detail: "Pick from the list in the app, such as painting, singing, dancing or solving puzzles." },
  {
    lead: "Describe the story.",
    detail:
      "Type the idea in your own words. The app's own example is \"An elephant with big ears\". Use your child's name here too, for example \"Maya and a sleepy dragon\", so the name is part of what you ask for.",
  },
  {
    lead: "Pick a style and a voice.",
    detail: "Styles include Fantasy, Adventures, Funny, Friendship, Educational, Fairy Tales, Bed Time and Inspirational. Narration is a female or male voice.",
  },
  { lead: "Read or listen.", detail: "The finished story is saved in your account with its narration and a storybook illustration." },
];

export type NameQA = QA & { id: string };

// Each answer is the exact text shown under its H2 and the exact text in the FAQPage JSON-LD.
export const NAME_FAQ = {
  how: {
    id: "how-h2",
    q: "How do I make a bedtime story with my child's name in it?",
    a: "Open the Mosaic app, enter your child's first name, pick an age group and hobbies, describe the story you want, then choose a style and a voice. Mosaic writes a new story, adds a storybook illustration and narrates it.",
  },
  appears: {
    id: "appears-h2",
    q: "Will my child's name appear in the story?",
    a: "In Mosaic in ChatGPT, the first name you give is the main character of the story. In the Mosaic mobile app you enter the name during setup and then describe the story idea, so use the name in your idea too to decide how it appears. Read each story first.",
  },
  chatgpt: {
    id: "chatgpt-h2",
    q: "Can I make a personalized bedtime story in ChatGPT instead?",
    a: "Yes. Mosaic Bedtime Stories is an app you can open inside ChatGPT. Mention Mosaic, give a first name or a character name and a story idea, and you get a story as text, with narration audio when available. There are no pictures in the ChatGPT app, and its account is separate from the mobile app.",
  },
  privacy: {
    id: "privacy-h2",
    q: "Which name should I use for my child's story?",
    a: "A first name is enough. The Mosaic app asks for your child's first name, and the ChatGPT app asks for a first name or a character name only. A nickname works if you would rather not use the real name. Leave surnames, school and address out of the story idea too.",
  },
  aloud: {
    id: "aloud-h2",
    q: "Is there a bedtime story app that reads the story aloud?",
    a: "Yes. Mosaic narrates its stories in a female or male voice that you choose when you make the story. The app can keep playing audio in the background, so you can lock the phone and just listen.",
  },
  length: {
    id: "length-h2",
    q: "How long is a personalized bedtime story for a 4-year-old?",
    a: "For the 4 to 6 age group Mosaic writes two chapters and asks for more than 300 words in each, so a story usually runs past 600 words: about five minutes read aloud at an unhurried pace, by our estimate. The 0-3 age group gets one chapter.",
  },
  ages: {
    id: "ages-h2",
    q: "What ages is Mosaic for?",
    a: "In the app you pick an age group, from 0-3 up to 12+, and the story is written for that age.",
  },
  print: {
    id: "print-h2",
    q: "How is this different from a personalized printed book?",
    a: "A printed personalized book is one fixed story. Mosaic writes a new story each time, with a storybook illustration and narration in the app.",
  },
  review: {
    id: "review-h2",
    q: "Does anyone check the story before my child hears it?",
    a: "No. Stories are written by AI and are not reviewed by people before you see them. Read each story first and decide whether it is right for your child.",
  },
  cost: {
    id: "cost-h2",
    q: "Is a personalized bedtime story free to try?",
    a: "Yes. Mosaic has free stories to try on iPhone and Android, and samples in ChatGPT need no sign-in. After the free stories, Mosaic Premium is a monthly subscription that you can cancel any time in the App Store or Google Play.",
  },
} satisfies Record<string, NameQA>;

export const NAME_FAQ_ITEMS: QA[] = Object.values(NAME_FAQ).map(({ q, a }) => ({ q, a }));
