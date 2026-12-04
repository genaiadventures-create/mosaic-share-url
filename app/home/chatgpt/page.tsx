import Link from "next/link";
import GeoPageLayout from "../../components/GeoPageLayout";
import { Block } from "../../components/Geo";
import { PAGE_DATES, entityNodes, faqPageNode, innerPageNodes, marketingMetadata } from "../../marketing-seo";
import { PAGE_META } from "../../page-meta";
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
  CHATGPT_PATH as PATH,
  CHATGPT_PRIMARY_CTA,
  CHATGPT_PROMPTS,
  CHATGPT_SAFETY,
  CHATGPT_STEPS,
  CHATGPT_TIPS,
} from "../chatgpt-content";
import { NAME_PATH } from "../name-story-content";
import "./chatgpt.css";

const DATE_MODIFIED = PAGE_DATES[PATH];
export const metadata = marketingMetadata(PATH, PAGE_META[PATH].title, PAGE_META[PATH].description);
const { webPage, breadcrumb } = innerPageNodes(PATH, CHATGPT_H1, {
  datePublished: "2026-12-01",
  dateModified: DATE_MODIFIED,
});
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [...entityNodes(), webPage, breadcrumb, faqPageNode(PATH, CHATGPT_FAQ)],
};

export default function ChatGPTPage() {
  return (
    <GeoPageLayout jsonLd={jsonLd} dateModified={DATE_MODIFIED}>
      <section className="section wrap chatgpt-hero" aria-labelledby="hero-h1">
        <div className="chatgpt-hero__text">
          <h1 id="hero-h1" className="h1">{CHATGPT_H1}</h1>
          <p className="lead">{CHATGPT_LEAD}</p>
          <p className="body">{CHATGPT_INTRO}</p>
          <a href={CHATGPT_APP_URL} className="btn-primary">{CHATGPT_PRIMARY_CTA}</a>
          <p className="small chatgpt-hero__note">{CHATGPT_FORMAT}</p>
        </div>
        <figure className="chatgpt-demo">
          <video
            controls
            preload="metadata"
            playsInline
            width={1920}
            height={1310}
            aria-label="Mosaic Bedtime Stories in ChatGPT demo"
          >
            <source src={CHATGPT_DEMO_URL} type="video/mp4" />
            <a href={CHATGPT_DEMO_URL}>Watch the Mosaic in ChatGPT demo</a>
          </video>
          <figcaption className="small">See Mosaic Bedtime Stories inside ChatGPT.</figcaption>
          <p className="small chatgpt-demo__link"><a href={CHATGPT_DEMO_URL}>Watch or download the demo video</a></p>
        </figure>
      </section>

      <Block id="name-h2" title={CHATGPT_NAME_Q}>
        <p className="geo__answer">{CHATGPT_NAME_A}</p>
        <ul>{CHATGPT_TIPS.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        <p><Link href={NAME_PATH}>{CHATGPT_NAME_PAGE_LINK}</Link></p>
      </Block>

      <Block id="how-h2" title="How to make a bedtime story in ChatGPT with Mosaic">
        <ol>{CHATGPT_STEPS.map((step) => <li key={step}>{step}</li>)}</ol>
      </Block>

      <Block id="prompts-h2" title="Start with one of these prompts">
        <p>Copy a prompt into ChatGPT with Mosaic selected.</p>
        <ul className="chatgpt-prompts">
          {CHATGPT_PROMPTS.map((prompt) => <li key={prompt}><q>{prompt}</q></li>)}
        </ul>
      </Block>

      <Block id="compare-h2" title="Mosaic in ChatGPT or the Mosaic mobile app?">
        <div className="geo__table chatgpt-compare" role="region" aria-label="Mosaic in ChatGPT compared with the Mosaic mobile app">
          <table>
            <caption>The two apps are separate and use separate accounts.</caption>
            <thead>
              <tr>
                {CHATGPT_COMPARE_HEAD.map((cell, i) => (
                  <th key={i} scope="col">{cell || <span className="visually-hidden">Feature</span>}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CHATGPT_COMPARE_ROWS.map(([label, inChatGPT, inApp]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td data-label={CHATGPT_COMPARE_HEAD[1]}>{inChatGPT}</td>
                  <td data-label={CHATGPT_COMPARE_HEAD[2]}>{inApp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block id="parents-h2" title="A note for parents">
        <p>{CHATGPT_SAFETY}</p>
        <p>
          Read our <Link href="/privacy-policy#chatgpt-app">ChatGPT app privacy details</Link> or visit{" "}
          <Link href="/support#chatgpt">Mosaic support</Link> for help.
        </p>
      </Block>

      <Block id="faq-h2" title="Questions parents ask">
        <div className="faq">
          {CHATGPT_FAQ.map(({ q, a }) => (
            <details key={q} className="faq__item">
              <summary className="faq__q">{q}</summary>
              <p className="body faq__a">{a}</p>
            </details>
          ))}
        </div>
        <p className="small chatgpt-support">
          <a href="mailto:support@mosaicai.in">Email Mosaic support</a> for data deletion or other questions.
        </p>
      </Block>

      <section className="section wrap geo chatgpt-mobile" aria-labelledby="mobile-h2">
        <div className="geo__col">
          <h2 id="mobile-h2" className="h2">For bedtime on your phone</h2>
          <a href={CHATGPT_MOBILE_URL} className="btn-ghost chatgpt-mobile__cta">{CHATGPT_MOBILE_CTA}</a>
          <p className="small">The Mosaic mobile app is separate from Mosaic in ChatGPT.</p>
        </div>
      </section>
    </GeoPageLayout>
  );
}
