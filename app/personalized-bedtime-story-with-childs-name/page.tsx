import { notFound } from "next/navigation";

// Marketing-host requests are rewritten to /home/personalized-bedtime-story-with-childs-name before this route resolves.
// Other hosts, including share.mosaicai.in, must not serve this page.
export default function PersonalizedBedtimeStoryWithChildsNameOnOtherHosts() {
  notFound();
}
