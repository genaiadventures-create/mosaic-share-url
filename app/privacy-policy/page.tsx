import React from 'react'
import { marketingMetadata, pageJsonLdString } from '../marketing-seo'

export const metadata = marketingMetadata(
  '/privacy-policy',
  'Privacy Policy | Mosaic: AI Bedtime Stories for Kids',
  'Learn what information Mosaic collects, how it is used to personalize stories, and how to manage or delete your data.',
)

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageJsonLdString('/privacy-policy', 'Privacy Policy') }} />
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm">
        <nav aria-label="Site" className="text-sm text-gray-700 mb-6 flex gap-4">
          <a href="https://mosaicai.in/" className="underline">Mosaic home</a>
          <a href="https://mosaicai.in/books" className="underline">Mosaic books</a>
          <a href="https://mosaicai.in/best-personalized-bedtime-story-app" className="underline">How Mosaic works</a>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy for Mosaic AI Story Maker</h1>
        <p className="text-sm text-gray-600 mb-8">Last updated: December 20, 2026</p>
        
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Introduction</h2>
          <p className="mb-6 text-black leading-relaxed">
            Mosaic AI Story Maker ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application (the "App") and the Mosaic app inside ChatGPT (the "ChatGPT app", described in its own section below).
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Information We Collect</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Personal Information</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Name and Email</strong>: When you create an account or sign in using Google/Apple</li>
            <li className="mb-1"><strong>Child Information</strong>: Your child&apos;s name or nickname, gender, age group, interests, and a short description of the story&apos;s main character, entered by you to personalize stories</li>
            <li className="mb-1"><strong>Profile Data</strong>: User preferences and settings, your device&apos;s time zone, and the campaign channel (for example Instagram or YouTube) and any referral code you arrived or signed up with</li>
            <li className="mb-1"><strong>Purchase Information</strong>: Subscriptions are bought through the Apple App Store or Google Play and managed through RevenueCat. We receive your subscription status, not your card details</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Usage Information</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Story Content</strong>: AI-generated stories, their illustrations and narration audio, and which chapters you have played and when (your listening history)</li>
            <li className="mb-1"><strong>App Usage</strong>: Features used, time spent, and interaction patterns</li>
            <li className="mb-1"><strong>Device Information</strong>: Device type, operating system, and app version</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Automatically Collected Information</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Log Data</strong>: Our servers keep request and error logs: the request address, response status and timing and, for errors, your IP address, device or browser type and the error text</li>
            <li className="mb-1"><strong>Analytics</strong>: The app uses Firebase Analytics, a Google service, to record app opens, the screens you view and key actions (such as opening or creating a story, playing narration, seeing the subscription screen and purchase results, including story IDs), together with your device type, operating system, app version, whether you subscribe and, if you came from a campaign link, which channel. Firebase also assigns the app installation an identifier. While you are signed in, these events are linked to an analytics ID that is a one-way hash of your email address; it is not anonymous. We turn off Google&apos;s advertising and ad personalization options for this data, and we do not put your child&apos;s name, story text or your email address in analytics events. In the current app version, analytics starts when the app opens, before the adult confirmation screen</li>
            <li className="mb-1"><strong>Cookies and Similar Technologies</strong>: Our share website (share.mosaicai.in) sets one first-party cookie, <code>mosaic_ref</code>, only when you arrive from a campaign link (for example <code>?ref=ig</code> or <code>?ref=yt</code>). It holds the name of the channel that sent you, lasts 30 days, and is used only to count which channels lead to app installs and sign-ups. It is not used for advertising and is not shared with advertisers. We add the same channel name to the App Store, Google Play and app links so the app can record it if you sign up. Visiting the site without a campaign link sets no cookie. Older referral-code links are kept only in your browser&apos;s session storage for that tab. We do not use advertising or third-party tracking cookies on our websites</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">How We Use Your Information</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Primary Uses</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Story Generation</strong>: Create personalized AI-generated stories for children</li>
            <li className="mb-1"><strong>Account Management</strong>: Maintain your user account and preferences</li>
            <li className="mb-1"><strong>App Functionality</strong>: Provide core features like story creation, sharing, and audio playback</li>
            <li className="mb-1"><strong>Subscriptions</strong>: Check your subscription status through RevenueCat, the Apple App Store, or Google Play</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Secondary Uses</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Improvement</strong>: Enhance app features and user experience</li>
            <li className="mb-1"><strong>Support</strong>: Provide customer service and technical support</li>
            <li className="mb-1"><strong>Communication</strong>: Send important updates and notifications</li>
            <li className="mb-1"><strong>Analytics</strong>: Understand app usage patterns and optimize performance</li>
          </ul>

          <h2 id="chatgpt-app" className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Mosaic in ChatGPT (the ChatGPT app)</h2>

          <p className="mb-4 text-black leading-relaxed">
            Mosaic is also available as an app inside ChatGPT, which we run at chatgpt.mosaicai.in. It is for parents and guardians (adults) who want a bedtime story for their child. This section describes what the ChatGPT app handles. It is separate from the mobile App: a ChatGPT sign-in does not create or open a mobile App account, and the ChatGPT app does not see your mobile App stories or purchases. The one thing it checks is whether the Google account you sign in with belongs to a Mosaic mobile App account that has an active subscription; if it does, the ChatGPT app gives you the larger story allowance that comes with it. That check is a single yes-or-no answer from the mobile App&apos;s servers. We do not receive anything else about your mobile App account, and we keep only the resulting allowance and the time of the last check.
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Without signing in</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">You can read sample stories that we wrote in advance. We do not create an account, and nothing you say in ChatGPT is stored by us</li>
            <li className="mb-1">To limit abuse, our server briefly counts requests per network address in memory. The count is not written to disk or to our logs and is discarded within an hour</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">When you sign in with Google</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">Signing in happens on a Mosaic page, not in the chat, using Google Sign-In. We receive your Google account ID and email address. We never receive your Google password</li>
            <li className="mb-1">We store that ID and email, your remaining story allowance (and when it refills), and the date the account was created. We also store whether Google reported your email address as verified, and the result of the most recent mobile App subscription check (which allowance applies) with the time it was made. We use the email only to recognize your account and to answer support or deletion requests</li>
            <li className="mb-1"><strong>Subscription check</strong>: when you sign in, and again at most every six hours while you use the ChatGPT app, our server sends your Google account ID (and your email address, if Google reports it as verified) to the mobile App&apos;s servers, run by us on the same infrastructure, over an authenticated connection, and receives only &quot;active&quot; or &quot;not active&quot;. If the check cannot be completed, your previous allowance stays in place</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">When you create a story</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>What we receive from ChatGPT</strong>: only the details ChatGPT passes to the tool: your child&apos;s first name (or a character name), a theme, and an optional style. We do not ask for or accept a child&apos;s age, birthday, school, address, photo, or any other child information. We do not receive the rest of your conversation</li>
            <li className="mb-1"><strong>Story providers</strong>: the first name and theme are sent to Groq to write the story, and the narration audio is generated on our own server, so the finished story text is not sent to a narration provider. Cover illustrations, if offered, are requested from an image provider using only the theme, never the name. These providers are bound by the policies linked under &quot;Service Providers We Use&quot;</li>
            <li className="mb-1"><strong>What we store</strong>: the story text and title, its narration audio, and any cover, linked to your account. Only your account can reopen your stories. We do not share them, sell them, use them for advertising, or use them to train our own AI models</li>
            <li className="mb-1">Our server logs record errors and counts. They are not designed to contain story text or names</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">ChatGPT and OpenAI</h3>
          <p className="mb-4 text-black leading-relaxed">
            ChatGPT is operated by OpenAI. Your conversation, and what ChatGPT sends to and receives from our app, are handled under OpenAI&apos;s own terms and privacy policy. You can disconnect Mosaic at any time in ChatGPT&apos;s app settings, which revokes the access we were given. Disconnecting does not by itself erase what we have stored; to erase it, use the deletion request below.
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Where we keep it, for how long, and how to delete it</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">ChatGPT app data is kept in a database on a server we run at Oracle Cloud in the United States (Phoenix), separate from the mobile App&apos;s database. Connections to it use HTTPS</li>
            <li className="mb-1">We keep it until you ask us to delete it. To delete it, email <a href="mailto:support@mosaicai.in?subject=Delete%20my%20Mosaic%20ChatGPT%20app%20data" className="text-blue-600 hover:text-blue-800 underline">support@mosaicai.in</a> from the address you signed in with. We erase your account record, your email, all your stories, and their audio and images within 30 days and confirm by email</li>
            <li className="mb-1">The sign-in page sets a short-lived cookie that is needed only to finish signing in. We do not use analytics or advertising cookies in the ChatGPT app</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Children</h3>
          <p className="mb-4 text-black leading-relaxed">
            The ChatGPT app is for adults. ChatGPT accounts are subject to OpenAI&apos;s age requirements, and we do not separately verify age in the ChatGPT app. Children do not use the connector or sign in; a parent enters only a first name or character name. We do not knowingly collect personal information from children. If you believe a child has given us information, contact us and we will delete it. This section does not claim any certification or approval of the ChatGPT app under children&apos;s privacy laws.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Information Sharing and Disclosure</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">We Do NOT Share Personal Information With:</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">Third-party advertisers</li>
            <li className="mb-1">Data brokers</li>
            <li className="mb-1">Marketing companies</li>
            <li className="mb-1">Social media platforms (except when you explicitly choose to share)</li>
          </ul>
          <p className="mb-4 text-black leading-relaxed">
            We do not sell your information or your child&apos;s information, we do not share it for cross-context behavioral advertising, and we do not use it for advertising.
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">We May Share Information With:</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Service Providers</strong>: The companies listed under &quot;Service Providers We Use&quot; below, which help us run the app</li>
            <li className="mb-1"><strong>Legal Requirements</strong>: When required by law or to protect our rights</li>
            <li className="mb-1"><strong>Business Transfers</strong>: In case of merger, acquisition, or sale of assets</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Data Security</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Information Security</h3>
          <p className="mb-4 text-black leading-relaxed">
            Our servers and databases run with hosting providers that limit access to authorized accounts. Data sent between the app, our website, and our servers travels over encrypted (HTTPS) connections. The credentials our systems use to reach each service give access only to what that system needs.
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Payment Security</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">Purchases are processed by the Apple App Store or Google Play</li>
            <li className="mb-1">We do not receive or store credit card information</li>
          </ul>

<h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Children&apos;s Privacy</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Information About Children</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">Mosaic is designed for parents. Accounts are for adults 18+; children use Mosaic with a parent</li>
            <li className="mb-1">The app asks you to confirm that you are an adult (18 or older) before you set up a profile. That confirmation is stored on your device only; we do not keep a record of it on our servers</li>
            <li className="mb-1">Information about your child is provided by you, the parent. We do not collect information directly from children, and children do not create accounts</li>
            <li className="mb-1">Child information is used only to create and play your stories</li>
            <li className="mb-1">Stories you create are private to your account by default</li>
            <li className="mb-1">You can review, change, or delete your child&apos;s information at any time</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Age range from your device&apos;s app store</h3>
          <p className="mb-4 text-black leading-relaxed">
            When you first open Mosaic, when you sign in or create an account, after a significant update, and otherwise at most once every 12 months, Mosaic asks your device&apos;s operating system or app store (Apple&apos;s Declared Age Range on iPhone and iPad, or Google Play Age Signals on Android) for the age range of the device&apos;s main user, where the law requires app stores to provide it. You or your device&apos;s settings decide whether a range is shared. Mosaic uses this information only to apply its rule that accounts are for parents and guardians 18 and older, and to comply with the law. If the age range shows that the device&apos;s main user is under 18, Mosaic does not allow sign-up, sign-in, purchases or story creation on that device, turns off app analytics on that device, and signs out of any account on that device without deleting the account. The age range is processed only on your device. Mosaic keeps only a short on-device note of the result (adult, under 18, or no age range available) and the date it should ask again, and deletes the age range itself. We never send the age range or that note to our servers, to analytics or advertising providers, or to any other third party, and we do not use it for advertising, marketing, personalization or analytics.
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Special Protections</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">We do not sell children&apos;s data or use it for advertising or marketing</li>
            <li className="mb-1">We do not use children&apos;s data to train our own AI models</li>
            <li className="mb-1">Our server logs record request addresses, account and story IDs, status codes, timing and counts and, for errors, the IP address, device or browser type and error text. They are not designed to contain your child&apos;s name, gender, age group, interests, or character description</li>
          </ul>

<h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Data Retention</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">How Long We Keep Data</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Account and Child Information</strong>: Until you delete your account, or until the account has been inactive for 24 months</li>
            <li className="mb-1"><strong>Stories, Illustrations, and Narration Audio</strong>: Until you delete the story or your account, or until the account has been inactive for 24 months</li>
            <li className="mb-1"><strong>Support Messages</strong>: Kept in our database and in our support mailbox so we can answer and follow up on your request. We have not set an automatic deletion date for them</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Deletion After 24 Months of Inactivity</h3>
          <p className="mb-4 text-black leading-relaxed">
            We check accounts every day. If an account has had no activity for 24 months, we delete it automatically. This removes the account, your child&apos;s information, all of your stories, and their illustrations and narration audio from our media storage, the same as when you delete your account yourself (see &quot;Data Deletion&quot; below for what this does and does not cover). An account counts as active from the most recent of: the last time you used the app while signed in, the last time you played a story, when you created the account, and your newest story. Accounts with an active paid subscription are not deleted for inactivity.
          </p>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Data Deletion</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">You can delete your account in the app. This deletes your account, your child&apos;s information, all of your stories, and their illustrations and narration audio</li>
            <li className="mb-1">Deleting a single story also deletes its illustrations and narration audio</li>
            <li className="mb-1">Your account record, your child&apos;s information and your stories are removed from our database at the time of deletion. In the same step we ask Cloudinary to delete their illustrations and narration audio. If that request fails, the files can remain in Cloudinary, because we do not yet retry it automatically. If you think something remains, email <a href="mailto:support@mosaicai.in" className="text-blue-600 hover:text-blue-800 underline">support@mosaicai.in</a></li>
            <li className="mb-1">Deleting your account does not remove support messages you sent us, our server logs, analytics data held by Google through Firebase, purchase records held by Apple, Google Play and RevenueCat, or data held by the other providers listed below, which is governed by their own policies</li>
            <li className="mb-1">Some data may be retained for legal compliance purposes</li>
          </ul>

<h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Your Rights and Choices</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Access and Control</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>View Data</strong>: Access your personal information through the app</li>
            <li className="mb-1"><strong>Update Information</strong>: Modify your profile and preferences</li>
            <li className="mb-1"><strong>Delete Account</strong>: Remove your account, your child&apos;s information and your stories (see &quot;Data Deletion&quot; for what is not removed)</li>
            <li className="mb-1"><strong>Data Portability</strong>: Request a copy of your data</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Communication Preferences</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Email</strong>: We do not currently send promotional or marketing emails. We email you only in reply to support requests you send us</li>
            <li className="mb-1"><strong>Push Notifications</strong>: Control app notifications in device settings</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Third-Party Services</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Service Providers We Use</h3>
          <p className="mb-4 text-black leading-relaxed">
            We share information only with the service providers below, and only so they can provide their service to us. None of them may use the data for advertising. Where a provider offers API settings that do not allow training on our data, we use those settings. The link next to each provider leads to its data or privacy policy.
          </p>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>OpenAI</strong>: Story text generation, cover illustrations and narration (OpenAI text-to-speech). Receives the story details you enter, the story text, and a scene description for the cover image (<a href="https://platform.openai.com/docs/guides/your-data" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">OpenAI API data policy</a>)</li>
            <li className="mb-1"><strong>Groq</strong>: Story text generation (in the Mosaic ChatGPT app, and in the mobile app if we select it) and, if selected, narration. Receives the story details you enter and, for narration, the story text (<a href="https://console.groq.com/docs/your-data" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Groq API data policy</a>)</li>
            <li className="mb-1"><strong>Google Gemini</strong>: Cover illustrations and narration in the Mosaic ChatGPT app, if configured. Receives the theme (illustrations) or the story text (narration) (<a href="https://ai.google.dev/gemini-api/terms" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Gemini API terms</a>)</li>
            <li className="mb-1"><strong>ElevenLabs</strong>: Narration in the Mosaic ChatGPT app, if configured. Receives the story text (<a href="https://elevenlabs.io/privacy-policy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">ElevenLabs privacy policy</a>)</li>
            <li className="mb-1"><strong>Cloudinary</strong>: Media storage and delivery. Stores story illustrations and narration audio, which are delivered through web links: anyone who has the link to a file can open it (<a href="https://cloudinary.com/privacy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Cloudinary privacy policy</a>)</li>
            <li className="mb-1"><strong>MongoDB Atlas</strong>: Database. Stores account and story data (<a href="https://www.mongodb.com/legal/privacy/privacy-policy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">MongoDB privacy policy</a>)</li>
            <li className="mb-1"><strong>Oracle Cloud</strong>: Hosting for our app servers (<a href="https://www.oracle.com/legal/privacy/" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Oracle privacy policy</a>)</li>
            <li className="mb-1"><strong>Vercel</strong>: Hosting for this website (<a href="https://vercel.com/legal/privacy-notice" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Vercel privacy notice</a>)</li>
            <li className="mb-1"><strong>Google Sign-In</strong>: Authentication (<a href="https://policies.google.com/privacy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Google privacy policy</a>)</li>
            <li className="mb-1"><strong>Firebase (Google)</strong>: Analytics in the app (see &quot;Analytics&quot; above), and request and error logs from our servers, which include the request address, status and timing, an account ID on some events and, for errors, IP addresses, device or browser type and error text (<a href="https://firebase.google.com/support/privacy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Firebase privacy information</a>)</li>
            <li className="mb-1"><strong>Sign in with Apple</strong>: Authentication (<a href="https://www.apple.com/legal/privacy/" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Apple privacy policy</a>)</li>
            <li className="mb-1"><strong>RevenueCat</strong>: Subscriptions and payments. Receives an account ID and purchase records, not your child&apos;s information (<a href="https://www.revenuecat.com/privacy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">RevenueCat privacy policy</a>)</li>
            <li className="mb-1"><strong>Apple App Store and Google Play</strong>: Subscriptions and payments (<a href="https://www.apple.com/legal/privacy/" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Apple privacy policy</a>, <a href="https://policies.google.com/privacy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Google privacy policy</a>)</li>
            <li className="mb-1"><strong>Email service (SMTP)</strong>: Support requests. When you send a support request from the app, we store it and forward it by email through our email service provider, which receives your message and email address</li>
            <li className="mb-1"><strong>Expo push service</strong>: Remote notifications, only if you turn on push reminders. It would receive your device&apos;s push token and the reminder text, which does not include your child&apos;s name. The bedtime reminder in the app is scheduled on your device and is not sent through Expo (<a href="https://expo.dev/privacy" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">Expo privacy policy</a>)</li>
          </ul>

<h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">International Data Transfers</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Data Processing Locations</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">Your data may be processed in the United States and other countries</li>
            <li className="mb-1">We ensure appropriate safeguards for international transfers</li>
            <li className="mb-1">Data processing complies with applicable privacy laws</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Changes to This Privacy Policy</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Updates</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">We may update this Privacy Policy periodically</li>
            <li className="mb-1">Material changes will be communicated through the app or email</li>
            <li className="mb-1">Continued use of the app constitutes acceptance of updated terms</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Notification Methods</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">In-app notifications for significant changes</li>
            <li className="mb-1">Email notifications for material updates</li>
            <li className="mb-1">Updated policy posted on our website</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Contact Information</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Privacy Questions</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Email</strong>: <a href="mailto:support@mosaicai.in" className="text-blue-600 hover:text-blue-800 underline">support@mosaicai.in</a></li>
            <li className="mb-1"><strong>Support</strong>: Available through the app's support feature</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Data Protection Officer</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Email</strong>: <a href="mailto:support@mosaicai.in" className="text-blue-600 hover:text-blue-800 underline">support@mosaicai.in</a></li>
            <li className="mb-1"><strong>Response Time</strong>: Within 30 days of inquiry</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Legal Basis for Processing (GDPR)</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Lawful Basis</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Consent</strong>: For optional features and marketing communications</li>
            <li className="mb-1"><strong>Contract Performance</strong>: For app functionality and service delivery</li>
            <li className="mb-1"><strong>Legitimate Interest</strong>: For app improvement and analytics</li>
            <li className="mb-1"><strong>Legal Obligation</strong>: For compliance with applicable laws</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">California Privacy Rights (CCPA)</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Your Rights</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1"><strong>Right to Know</strong>: What personal information we collect and how we use it</li>
            <li className="mb-1"><strong>Right to Delete</strong>: Request deletion of your personal information</li>
            <li className="mb-1"><strong>Right to Opt-Out</strong>: Opt out of the sale of personal information (we do not sell personal information)</li>
            <li className="mb-1"><strong>Right to Non-Discrimination</strong>: We will not discriminate against you for exercising your rights</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Additional State Privacy Rights</h2>
          
          <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">Other Jurisdictions</h3>
          <ul className="list-disc pl-6 mb-4 text-black">
            <li className="mb-1">We comply with applicable state privacy laws</li>
            <li className="mb-1">Additional rights may apply based on your location</li>
            <li className="mb-1">Contact us for information about your specific rights</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-b border-gray-200 pb-2">Effective Date</h2>
          <p className="mb-8 text-black leading-relaxed">
            This Privacy Policy is effective as of December 1, 2026 and will remain in effect except with respect to any changes in its provisions in the future, which will be in effect immediately after being posted on this page.
          </p>

          <div className="border-t border-gray-200 pt-6 mt-8">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Mosaic AI Story Maker</h3>
              <p className="text-sm text-gray-600 mb-2 italic">Creating magical stories for children through AI technology</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default PrivacyPolicy