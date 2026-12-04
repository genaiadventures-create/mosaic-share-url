import Link from "next/link";
import GeoPageLayout from "../../components/GeoPageLayout";
import { QA } from "../../components/Geo";
import { PAGE_DATES, entityNodes, faqPageNode, innerPageNodes, marketingMetadata } from "../../marketing-seo";
import { PAGE_META } from "../../page-meta";
import { CHATGPT_APP_URL, CHATGPT_PATH, CHATGPT_PROMPTS } from "../chatgpt-content";
import {
  NAME_CTA,
  NAME_CTA_NOTE,
  NAME_FAQ as FAQ,
  NAME_FAQ_ITEMS,
  NAME_GET_URL,
  NAME_H1,
  NAME_LEAD,
  NAME_PATH as PATH,
  NAME_STEPS,
} from "../name-story-content";

const DATE_MODIFIED = PAGE_DATES[PATH];

export const metadata = marketingMetadata(PATH, PAGE_META[PATH].title, PAGE_META[PATH].description);

const { webPage, breadcrumb } = innerPageNodes(PATH, "Personalized bedtime story with your child's name", {
  datePublished: "2026-12-03",
  dateModified: DATE_MODIFIED,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [...entityNodes(), webPage, breadcrumb, faqPageNode(PATH, NAME_FAQ_ITEMS)],
};

export default function PersonalizedBedtimeStoryWithChildsNamePage() {
  return (
    <GeoPageLayout jsonLd={jsonLd} dateModified={DATE_MODIFIED}>
      <section className="section wrap geo" aria-labelledby="hero-h1">
        <div className="geo__col">
          <h1 id="hero-h1" className="h1">{NAME_H1}</h1>
          <p className="lead">{NAME_LEAD}</p>
          <a href={NAME_GET_URL} className="btn-primary">{NAME_CTA}</a>
          <p className="small geo__note">{NAME_CTA_NOTE}</p>
        </div>
      </section>

      <QA {...FAQ.how}>
        <ol>
          {NAME_STEPS.map(({ lead, detail }) => (
            <li key={lead}><strong>{lead}</strong> {detail}</li>
          ))}
        </ol>
      </QA>

      <QA {...FAQ.appears} />

      <QA {...FAQ.chatgpt}>
        <p>Try a prompt like this once Mosaic is selected:</p>
        <ul>
          <li><q>{CHATGPT_PROMPTS[2]}</q></li>
        </ul>
        <p>
          <a href={CHATGPT_APP_URL}>Open Mosaic in ChatGPT</a>, or read the <Link href={CHATGPT_PATH}>full guide to Mosaic in ChatGPT</Link>.
        </p>
      </QA>

      <QA {...FAQ.privacy}>
        <p>
          See the <Link href="/privacy-policy">privacy policy</Link> for what Mosaic stores and which AI services write,
          illustrate and narrate stories.
        </p>
      </QA>

      <QA {...FAQ.aloud} />
      <QA {...FAQ.length} />
      <QA {...FAQ.ages} />
      <QA {...FAQ.print} />
      <QA {...FAQ.review} />
      <QA {...FAQ.cost} />

      <section className="section wrap cta" aria-labelledby="cta-h2">
        <h2 id="cta-h2" className="visually-hidden">Get the Mosaic app</h2>
        <a href={NAME_GET_URL} className="btn-primary">{NAME_CTA}</a>
        <p className="cta__note">
          {NAME_CTA_NOTE} Compare more options in the{" "}
          <Link href="/best-personalized-bedtime-story-app">personalized bedtime story app guide</Link>, or read whether{" "}
          <Link href="/ai-bedtime-story-generator">AI story generators are safe</Link>.
        </p>
      </section>
    </GeoPageLayout>
  );
}
