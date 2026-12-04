// Shared visible copy for the ChatGPT landing page, its FAQ markup and the AI-assistant summaries.
export const CHATGPT_PATH = "/chatgpt";
export const CHATGPT_APP_URL = "https://chatgpt.com/plugins/plugin_asdk_app_6b08ce109e988191bf31535a4617bc5c";
export const CHATGPT_MOBILE_URL = "https://share.mosaicai.in/get?ref=gpt";
export const CHATGPT_DEMO_URL = "/video/mosaic-chatgpt-app-demo.mp4";

export const CHATGPT_H1 = "Bedtime stories in ChatGPT with Mosaic";
export const CHATGPT_LEAD = "Mosaic Bedtime Stories is now an app inside ChatGPT.";
export const CHATGPT_INTRO = "Try a sample bedtime story, ask for a surprise, or make a gentle story starring your child.";
export const CHATGPT_FORMAT = "Stories come as text, with narration audio when available. There are no pictures in the ChatGPT app.";
export const CHATGPT_PRIMARY_CTA = "Open in ChatGPT";
export const CHATGPT_MOBILE_CTA = "Want unlimited listening and more stories? Get the Mosaic app";
export const CHATGPT_HOME_COPY = "Try a sample bedtime story or make one starring your child with Mosaic Bedtime Stories inside ChatGPT.";
export const CHATGPT_HOME_LINK = "Meet Mosaic in ChatGPT";

export const CHATGPT_STEPS = [
  "In ChatGPT, open the app directory and look for Mosaic Bedtime Stories, or mention Mosaic in a chat.",
  "Try a sample or a surprise story without signing in to Mosaic.",
  "For a personalised story, connect Mosaic and sign in with Google when asked. Give a first name or a character name and a story idea.",
];
export const CHATGPT_PROMPTS = [
  "Read me a sample bedtime story about the stars.",
  "Surprise me with a short bedtime story.",
  "Create a gentle bedtime story for my child Maya about a sleepy dragon.",
];
// Answer to the question parents type: "can ChatGPT make a bedtime story with my child's name". The prompt Mosaic sends the AI
// (mosaic-chatgpt-app/src/safety/index.ts) asks for a gentle story with the first name as main character and a peaceful ending.
export const CHATGPT_NAME_Q = "Can ChatGPT make a bedtime story with my child's name?";
export const CHATGPT_NAME_A =
  "Yes. With Mosaic Bedtime Stories open in ChatGPT, give a first name or a character name and a story idea. Mosaic asks the AI for a gentle bedtime story with that name as the main character and a peaceful ending, as text, with narration audio when available. You do not need to write a long prompt.";
export const CHATGPT_TIPS = [
  "Use a first name or a nickname, not a full name. Mosaic only needs a first name or a character name.",
  "A grown-up runs the chat. Read the story first, then share it with your child.",
  "Samples need no sign-in, so you can try Mosaic before you connect an account.",
];
export const CHATGPT_NAME_PAGE_LINK = "Setup steps and more questions: personalized bedtime story with your child's name";

// Mosaic in ChatGPT next to the Mosaic mobile app. Kept apart from the ChatGPT-only copy because the mobile-app column
// names features (a storybook illustration) that the ChatGPT app does not have.
export const CHATGPT_COMPARE_HEAD = ["", "Mosaic in ChatGPT", "Mosaic mobile app"];
export const CHATGPT_COMPARE_ROWS = [
  ["What you get", "A story as text, with narration audio when available. There are no pictures.", "A story with chapters, a storybook illustration and narration in a female or male voice."],
  ["What you give it", "A first name or a character name and a story idea.", "A first name, an age group, hobbies and a story idea."],
  ["Account", "Its own Mosaic account, separate from the mobile app. Samples need no sign-in.", "Your Mosaic app account, separate from ChatGPT."],
  ["Free to try", "Samples need no sign-in. After Google sign-in there is a free monthly allowance.", "Free stories to try on iPhone and Android."],
];

export const CHATGPT_SAFETY = "Stories are written by AI and screened by automatic filters, not reviewed by people before you see them. Read the story first and decide whether it is right for your child.";

export const CHATGPT_FAQ = [
  { q: CHATGPT_NAME_Q, a: CHATGPT_NAME_A },
  {
    q: "How do I get a bedtime story in ChatGPT?",
    a: "Open the app directory in ChatGPT and look for Mosaic Bedtime Stories, or mention Mosaic in a chat. Ask for a sample, a surprise story, or a story with your child's first name and an idea.",
  },
  {
    q: "Does a bedtime story in ChatGPT come with pictures?",
    a: "No. The ChatGPT app gives the story as text, with narration audio when available, and no pictures. The Mosaic mobile app is a separate app.",
  },
  {
    q: "Is Mosaic made by OpenAI?",
    a: "No. ChatGPT is made by OpenAI. Mosaic Bedtime Stories is a separate app made by Mosaic that you can open inside ChatGPT.",
  },
  {
    q: "Is Mosaic in ChatGPT free?",
    a: "Sample and surprise stories need no Mosaic sign-in. After Google sign-in, you get a free monthly allowance of personalised stories. The allowance is shown in the chat.",
  },
  {
    q: "What information about my child does it ask for?",
    a: "Only a first name or a character name, alongside your story idea. Mosaic in ChatGPT does not ask for your child's age, school, address or photos. Please leave those details out of the chat.",
  },
  {
    q: "Is this the same account as the Mosaic mobile app?",
    a: "No. Your Mosaic account in ChatGPT is separate from your mobile app account. Your mobile app stories and subscription are not linked to it.",
  },
  {
    q: "Which countries is it available in?",
    a: "Mosaic Bedtime Stories in ChatGPT is available in the United States, Canada, the United Kingdom, Australia, New Zealand and India.",
  },
  {
    q: "How do I delete my data?",
    a: 'Email support@mosaicai.in from the email address you signed in with and ask to "delete my Mosaic ChatGPT app data". Disconnecting Mosaic in ChatGPT does not delete stored data.',
  },
];
