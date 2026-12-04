// Content for the two guide pages: the bedtime story app roundup and the AI story generator guide.
// The pages render these strings and emit them as FAQPage / ItemList JSON-LD, and app/llms.ts reuses them.
// Competitor facts were read from each company's own site or store listing in November 2026; where a fact was not
// stated there, the cell says "Not listed". Mosaic facts trace to skills/DESIGN_BRIEF.md section 10, content.ts,
// the privacy policy and the backend story prompt.
import { PRICE_LINE } from "./content.ts";
import type { QA } from "../marketing-seo.ts";
import type { Source } from "./geo-content.ts";

export type QAWithId = QA & { id: string };

export const ROUNDUP_PATH = "/best-bedtime-story-apps";
export const GENERATOR_PATH = "/ai-bedtime-story-generator";

export type RoundupApp = {
  id: string;
  name: string;
  // Official page for the product, used as the link and as the ItemList url.
  url: string;
  what: string;
  personalization: string;
  narration: string;
  ages: string;
  price: string;
  platforms: string;
  bestFor: string;
  fit: string;
};

// Listed by type, not by merit: personalized generators first, then audio libraries, then printed books.
// Mosaic is our own app, so it is listed first and marked as ours.
export const ROUNDUP_APPS: RoundupApp[] = [
  {
    id: "mosaic",
    name: "Mosaic",
    url: "https://mosaicai.in/",
    what: "App that writes a new illustrated story about your child",
    personalization: "Your child's profile (name, age group, hobbies) and your own story idea",
    narration: "Yes, in a female or male voice",
    ages: "3 to 8; age groups run from 0-3 to 12+",
    price: "Free to try, then Premium $4.99 a month",
    platforms: "iPhone and iPad (iOS 15.1 or later), Android",
    bestFor:
      "A new story tonight about whatever your child asks for, starring them, with pictures and a narrator. The entry price is low and there is no trial that turns into a charge.",
    fit: "The text is written by AI, so read it first. The App Store listing shows English only, there is no web version, and it needs a connection to make a story.",
  },
];

// Visible Q&A for the roundup. Each answer is the exact text shown under its H2 and the exact text in the FAQPage JSON-LD.
export const ROUNDUP_FAQ = {
  best: {
    id: "best-h2",
    q: "Which bedtime story app is best for kids?",
    a: "It depends on what you want each night. A personalized generator fits a child who asks for new stories about a favorite topic. An audio library fits families who want the same recorded stories on repeat. A printed book fits a gift or keepsake.",
  },
  audio: {
    id: "audio-h2",
    q: "Which bedtime story apps have audio narration?",
    a: "Personalized generators narrate each new story in a female or male voice. Audio libraries narrate recorded stories. Printed books are read aloud by a grown-up.",
  },
  name: {
    id: "name-h2",
    q: "Which apps make a story with my child's name in it?",
    a: "Personalized generators write a new story around your child, with narration and pictures. Printed books can add your child's name to a fixed story. Audio libraries do not personalize.",
  },
  moshi: {
    id: "moshi-h2",
    q: "What is a good alternative to an audio library for bedtime stories?",
    a: "It depends on what you like. For another library of calming recorded stories, look at an audio-library app. For a story about your own child, look at a personalized generator such as Mosaic. For books to read together, look at a children's book library. We have not tested how any app affects sleep.",
  },
  pictures: {
    id: "pictures-h2",
    q: "Which bedtime story app creates custom stories with pictures?",
    a: "Personalized generators add illustrations to the stories they generate. Printed books are illustrated by artists.",
  },
  free: {
    id: "free-h2",
    q: "Which bedtime story apps are free to try?",
    a: "Personalized generators let you try free stories. Audio libraries and book libraries often offer free trials or samples. Printed books are sold per title.",
  },
  safe: {
    id: "safe-h2",
    q: "Are AI-generated bedtime stories safe for kids?",
    a: "Not automatically. Check who runs the account, what the app stores about your child, whether it shows ads and who else can see the story, and read each story first. Our guide to AI bedtime story generators covers the full checklist.",
  },
} satisfies Record<string, QAWithId>;

export const ROUNDUP_FAQ_ITEMS: QA[] = Object.values(ROUNDUP_FAQ).map(({ q, a }) => ({ q, a }));

export const ROUNDUP_LEAD =
  "Bedtime story apps fall into a few types: personalized generators, audio libraries of recorded stories, and printed books you can hold. Mosaic is a personalized generator — you choose whether it fits your family. We make Mosaic, so try it yourself.";

// Every external link supports the facts named beside it. All were opened in November 2026.
export const ROUNDUP_SOURCES: Source[] = [
  {
    href: "https://apps.apple.com/us/app/mosaic-create-bedtime-stories/id6751470484",
    label: "Mosaic on the App Store",
    supports: "Mosaic's platforms, iOS 15.1 requirement and English-only listing",
  },
];

export const ROUNDUP_METHOD = [
  "We started with the apps that search results and AI assistants name for bedtime stories for kids, and kept the ones with an official page we could open.",
  "Every row comes from the company's own site or store listing, opened in November 2026. If a page did not state a fact, the cell says Not listed rather than a guess.",
  "We compare the same six things for each app: what it is, personalization, narration, ages, price and platforms.",
  "We did not use star ratings, review counts or parent reviews, and we did not test how any app affects sleep.",
  "The apps are grouped by type, not ranked. Prices and trials change, so check the store before you subscribe.",
];

// Mosaic's own sources for the generator guide.
export const GENERATOR_FAQ = {
  what: {
    id: "hero-h1",
    q: "What is an AI bedtime story generator, and is it safe for kids?",
    a: "An AI bedtime story generator is an app that writes a new story from details you give it, such as your child's name and a topic. It can be safe for kids when a parent runs it, reads the story first and knows what the app stores. No generator is safe by default, so check the points below.",
  },
  how: {
    id: "how-h2",
    q: "How does an AI bedtime story generator work?",
    a: "You type in details such as a name, an age group and an idea. The app turns them into written instructions for a language model, which is software trained on large amounts of text to predict likely next words. Other models can draw pictures and read the text aloud. The software does not understand your child, so it can get things wrong.",
  },
  safe: {
    id: "safe-h2",
    q: "Are AI-generated bedtime stories safe for kids?",
    a: "The text is generated, not written by a person, so it can include things you did not ask for. Instructions to the AI can ask for age-appropriate language and a calm ending, but they are not a guarantee. Common Sense Media says there is no foolproof way to stop generative AI producing harmful content. Read each story first, especially for children under 6.",
  },
  check: {
    id: "check-h2",
    q: "What should I check before using an AI story generator with my child?",
    a: "Check six things: who the account is for, what you have to enter about your child, where it is sent and stored, whether there are ads, who else can see the story, and whether you can read and delete it. Then read every story before your child hears it.",
  },
  mosaic: {
    id: "mosaic-h2",
    q: "How does Mosaic handle privacy, ads and who sees the story?",
    a: "Mosaic accounts are for adults 18 and over, and you enter your child's details yourself. Stories are private to your account by default. Mosaic sends what you enter to AI services that write, draw and narrate the story. The privacy policy lists them.",
  },
  review: {
    id: "review-h2",
    q: "Does anyone check a Mosaic story before my child hears it?",
    a: "You can, and we recommend it. Mosaic's instructions to the AI ask for age-appropriate language, an uplifting ending and no religious, political or sensitive topics, but they also allow some danger or conflict. There is no separate human review of each story, so the parent is the check.",
  },
  steps: {
    id: "steps-h2",
    q: "How do I make a bedtime story with my child's name in Mosaic?",
    a: "Open Mosaic, enter your child's name, pick an age group and hobbies, then type a story idea that mentions your child by name, such as Mia and a shy dragon. Choose a style and a voice and generate it. You can use a nickname. Read the story first, then play the narration.",
  },
  chatbot: {
    id: "chatbot-h2",
    q: "Is a chatbot like ChatGPT a good way to make bedtime stories?",
    a: "A parent can use one, but your child should not use it directly. Common Sense Media notes that most generative AI tools require users to be 13 or older and lack specific parental controls. If you use one, you write the prompt, you read the result and you decide what to share.",
  },
} satisfies Record<string, QAWithId>;

export const GENERATOR_FAQ_ITEMS: QA[] = Object.values(GENERATOR_FAQ).map(({ q, a }) => ({ q, a }));

export const GENERATOR_CHECKLIST: { lead: string; detail: string }[] = [
  {
    lead: "Who the account is for.",
    detail:
      "Children's apps should be set up by a parent. Common Sense Media notes that most general AI tools require users to be 13 or older and lack specific parental controls.",
  },
  {
    lead: "What you have to type about your child.",
    detail: "A first name or nickname is enough for a story. You do not need a surname, school, address or photo.",
  },
  {
    lead: "Where it goes.",
    detail:
      "The app sends your details to AI companies. A good privacy policy names them, says whether they may train on your data and says how long it keeps yours.",
  },
  {
    lead: "Ads.",
    detail: "Ads in a kids' app are a reason to look elsewhere. So is a policy that lets the company share your child's details with advertisers.",
  },
  {
    lead: "Who else can see the story.",
    detail: "Stories should be private to you unless you choose to share one. Look for any public feed or library and what goes into it.",
  },
  {
    lead: "Reading and deleting.",
    detail:
      "You should be able to read the story before your child hears it, and delete a story or the whole account. In the US, the FTC says parents have the right to review and delete information collected about children under 13.",
  },
];

export const GENERATOR_MOSAIC_FACTS: { lead: string; detail: string }[] = [
  {
    lead: "Adults only accounts.",
    detail:
      "Accounts are for adults 18 and over, and the app asks you to confirm your age. Children do not create accounts, and Mosaic does not collect information directly from them.",
  },
  {
    lead: "What it asks for.",
    detail:
      "Your child's name or nickname, an optional gender, an age group, hobbies and a short description of the main character. Use a nickname if you prefer.",
  },
  {
    lead: "Where it goes.",
    detail:
      "Story details go to OpenAI and Groq to write the story and pictures, and the text goes to OpenAI or ElevenLabs for narration. Google Gemini is used for text if configured. Mosaic stores stories, pictures and audio with Cloudinary and MongoDB Atlas. The policy says these providers may not use the data for advertising, that Mosaic uses no-training API settings where a provider offers them, and that Mosaic does not use children's data to train its own models.",
  },
  {
    lead: "Ads and selling.",
    detail:
      "Mosaic does not sell your information or your child's, and does not share it with advertisers or data brokers. Server logs record account and story IDs, not your child's name or interests.",
  },
  {
    lead: "Who sees a story.",
    detail:
      "Only your account, by default. Stories made by users are not published to anyone else. The Explore library holds only stories the Mosaic team chose to publish. A story leaves your account only if you choose to share it.",
  },
  {
    lead: "Reading and deleting.",
    detail:
      "You can read every story before your child hears it. You can delete one story, which also deletes its pictures and audio, or your whole account in the app. Accounts with no activity for 24 months are deleted automatically unless they have an active subscription.",
  },
  {
    lead: "What the AI is told.",
    detail:
      "The instructions ask for age-appropriate vocabulary, an uplifting resolution and no religious, political or sensitive topics. If the idea you type in looks inappropriate for children, they tell the AI to write about a different, appropriate character and situation. They also say not to be overprotective, so a story can have some danger or conflict. Choose the Bed Time style for a calmer one.",
  },
];

export const GENERATOR_STEPS: { lead: string; detail: string }[] = [
  {
    lead: "Install Mosaic and sign in.",
    detail: "It runs on iPhone and iPad (iOS 15.1 or later) and on Android. Sign in with Google or Apple and confirm you are an adult.",
  },
  {
    lead: "Start a new story and enter your child's name.",
    detail: "The app asks for a profile name. A nickname works.",
  },
  {
    lead: "Pick a gender, or skip it.",
    detail: "The choices are Girl or Boy, and the step is marked optional.",
  },
  {
    lead: "Choose an age group.",
    detail:
      "0-3, 4-6, 7-9, 10-12 or 12+. It sets the reading level and how long the story is: the 0-3 group gets one chapter and the 4-6 group gets two.",
  },
  {
    lead: "Pick hobbies.",
    detail: "Choose from the list on screen. They are worked into the story.",
  },
  {
    lead: "Type the story idea.",
    detail: "Say what the story should be about in your own words, and mention your child by name, for example \"Mia and a shy dragon who is afraid of the dark\". The story is written around the idea you type. The app's own example is \"An elephant with big ears\".",
  },
  {
    lead: "Choose a style and a voice.",
    detail:
      "Styles include Fantasy, Adventures, Funny, Friendship, Educational, Fairy Tales, Bed Time and Inspirational. Pick Bed Time for a calmer story, then a female or male voice.",
  },
  {
    lead: "Generate, read it first, then press play.",
    detail:
      "Each story uses one of your free generations, then Premium adds 30 a month. Read it yourself before your child hears it. Narration can keep playing with the phone locked.",
  },
];

export const GENERATOR_SOURCES: Source[] = [
  {
    href: "https://consumer.ftc.gov/articles/protecting-your-childs-privacy-online",
    label: "FTC Consumer Advice, Protecting Your Child's Privacy Online (May 2026)",
    supports:
      "the COPPA Rule covers apps directed to children under 13, requires notice and parental approval before collecting a child's personal information, and lets parents review and delete it",
  },
  {
    href: "https://www.commonsensemedia.org/articles/parents-ultimate-guide-to-generative-ai",
    label: "Common Sense Media, Parents' Ultimate Guide to Generative AI (updated Sept 2026)",
    supports:
      "most generative AI tools require users to be 13 or older and lack specific parental controls; tools can still produce inappropriate content; avoid entering personal information such as names",
  },
  {
    href: "https://institute.commonsensemedia.org/sites/default/files/ra-import/csm-ai-risk-assessment-generative-ai-chatbots-12132024.pdf",
    label: "Common Sense Media, AI Risk Assessment: Generative AI Chatbots (Oct 2024)",
    supports: "there is no foolproof way to prevent harmful content; these tools predict words and can get things wrong; they work best for fiction, not facts",
  },
  {
    href: "https://www.healthychildren.org/English/family-life/Media/Pages/how-to-make-a-family-media-use-plan.aspx",
    label: "HealthyChildren.org (AAP), How to make a family media plan",
    supports: "suggests screen-free zones, including before bed",
  },
  {
    href: "https://apps.apple.com/us/app/mosaic-create-bedtime-stories/id6751470484",
    label: "Mosaic on the App Store",
    supports: "iOS 15.1 requirement and English-only listing",
  },
];

export const GENERATOR_PRICE_NOTE = PRICE_LINE;
