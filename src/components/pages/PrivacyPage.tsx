import * as React from "react"

import { SiteShell } from "@/components/redesign/SiteChrome"
import { CONTACT } from "@/data/content"

export function PrivacyPage() {
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteShell>
      <div className="mx-auto max-w-[960px] px-4 pb-24 pt-6 md:pt-10">
        {/* Page Header */}
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-[0.08em] text-[#B83300]">LEGAL AND PRIVACY</p>
          <h1 className="j mt-3.5 text-[clamp(36px,4.4vw,56px)] leading-[1.06] tracking-[-0.045em]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#665F5C]">
            Protecting your personal information with clarity, transparency, and care.
          </p>
          <p className="mt-3 text-[13px] font-medium text-[#8A817D]">
            Last Updated: 6 December 2026
          </p>
        </div>

        {/* Policy Content */}
        <div className="mt-12 grid gap-4 text-[15.5px] leading-[1.7] text-[#3D3836]">
          {/* Section 1: Introduction */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              1. Introduction
            </h2>
            <p className="mt-3">
              Commuttr is a product of Payb4 (Pty) Ltd (registration number 2025/858120/07), Cape Town, South Africa, which is the responsible party for your personal information. Commuttr (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your personal information and respecting your privacy. This Privacy Policy outlines how we collect, use, store, and safeguard information provided by visitors to the Commuttr website and by people using the Commuttr app, on Android and in a browser at app.commuttr.co.za.
            </p>
          </section>

          {/* Section 2: Information We Collect */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              2. Information We Collect
            </h2>
            <p className="mt-3">
              We collect personal information that you voluntarily submit to us when interacting with our website, specifically when you join our Waitlist or submit an enquiry through our Contact Us page.
            </p>
            <p className="mt-3 font-medium text-[#161414]">
              This information may include:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-[#FF4A0A]">
              <li>Full name</li>
              <li>Email address</li>
              <li>Organisation or institution (optional)</li>
              <li>City or location</li>
              <li>Primary or preferred mode of transport (optional)</li>
              <li>Messages, questions, or feedback submitted via contact forms</li>
            </ul>
          </section>

          {/* Section 3: Why We Collect Your Information */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              3. Why We Collect Your Information
            </h2>
            <p className="mt-3">
              The information we collect is used strictly for legitimate business and operational purposes to support our commuters and partners:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-[#FF4A0A]">
              <li>Responding to user enquiries, feedback, and support requests</li>
              <li>Managing and administering the Commuttr early-access waitlist</li>
              <li>Sharing product updates, feature announcements, and news</li>
              <li>Sending beta testing invitations and release insights</li>
              <li>Improving Commuttr&rsquo;s journey planning tools and platform features</li>
              <li>Communicating with users regarding their expressed interest in Commuttr</li>
            </ul>
          </section>

          {/* Section 4: How We Store Information */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              4. How We Store Information
            </h2>
            <p className="mt-3">
              Information submitted through our website is stored and managed using trusted service providers that support the operation of the Commuttr platform. Access to personal information is limited to authorised members of the Commuttr team who require it for legitimate business and operational purposes. We take reasonable technical and organisational measures to help protect the information we collect from unauthorised access, disclosure, misuse or loss.
            </p>
          </section>

          {/* Section 5: Sharing Information */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              5. Sharing Information
            </h2>
            <p className="mt-3">
              Commuttr does not sell, rent, trade, or monetize your personal information to any third parties. We will only share information where necessary to operate our services (such as verified cloud platform providers, and the providers named in sections 6 to 8) or where explicitly required by law, regulation, or legal process.
            </p>
            <p className="mt-3">
              We do publish and sell <span className="font-medium text-[#161414]">aggregate counts and patterns</span> drawn from journey searches in the app: which trips, places and routes are searched, at what times, and where people look for a service that does not exist. These go to transport operators, the City of Cape Town and researchers, so that planning reflects what commuters actually look for. What is sold is always counts, never you: it carries no name, number, email, account or IP address, and it is grouped before it leaves us so that no row describes one person or one phone.
            </p>
          </section>

          {/* Section 5b: The app */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              6. The Commuttr App
            </h2>
            <p className="mt-3">
              The app has no accounts and asks for no name, email or phone number. It processes only what it needs to answer a journey:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-[#FF4A0A]">
              <li>The stops or map points you plan between, and the travel date and time</li>
              <li>The text you type to find a place by name</li>
              <li>Server logs of the requests our API receives, including your IP address</li>
              <li>An identifier the app creates on first launch, so that ten searches from one phone are not counted as ten people. It is a random value, not a device identifier, and it is not linked to you</li>
            </ul>
            <p className="mt-3">
              Your location is used only when you tap &ldquo;Use my location&rdquo; or &ldquo;Nearby stops&rdquo;, and only with your permission. A point sent to plan a trip is stored only <span className="font-medium text-[#161414]">rounded to about 500 metres</span>, never exactly. Your profile details, planner, favourites, recent searches, settings and saved timetables stay on your device and are never uploaded.
            </p>
            <p className="mt-3">
              All of this can be switched off in the app under <span className="font-medium text-[#161414]">Profile &rarr; Preferences &rarr; Privacy</span>, which also forgets the identifier. That switch governs everything described in sections 6 and 7.
            </p>
          </section>

          {/* Section 5c: Analytics */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              7. Analytics
            </h2>
            <p className="mt-3">
              To understand how the app is used, meaning how many people open it, whether they return, which screens they use and where they give up, we use <span className="font-medium text-[#161414]">Google Analytics for Firebase</span>. This website uses <span className="font-medium text-[#161414]">Google Analytics</span> for the same reason.
            </p>
            <p className="mt-3">
              It measures the app, not your journeys. Google is not sent where you are travelling, what you searched for, or your location. It creates an identifier for the installation, and processes this for us as our operator, on servers outside South Africa. We have turned off the setting that would allow this data to be used to target advertising.
            </p>
          </section>

          {/* Section 5d: Advertising */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              8. Advertising
            </h2>
            <p className="mt-3">
              Commuttr is free to use, and the Android app is supported by advertising supplied by <span className="font-medium text-[#161414]">Google AdMob</span>. To serve and measure those ads, Google receives your device&rsquo;s advertising identifier and technical information such as device type, operating system and approximate location derived from your IP address.
            </p>
            <p className="mt-3">
              Ads are not targeted using your journeys. What you search for, where you travel and the places you look up are not shared with Google or with any advertiser.
            </p>
            <p className="mt-3">
              You can reset or delete your advertising identifier, and limit ad personalisation, in your device settings, on Android under Settings &rarr; Google &rarr; Ads. How Google uses information from sites and apps that use its services is described at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#B83300] underline-offset-4 hover:underline"
              >
                policies.google.com/technologies/partner-sites
              </a>
              .
            </p>
          </section>

          {/* Section 6: Marketing Communications */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              9. Marketing &amp; Product Communications
            </h2>
            <p className="mt-3">
              By joining the Commuttr waitlist, you agree to receive product updates, beta invitations, launch announcements, and essential service communications. You retain full control over your preferences and may unsubscribe from future communications at any time by contacting us directly.
            </p>
          </section>

          {/* Section 7: Data Security */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              10. Data Security
            </h2>
            <p className="mt-3">
              We implement reasonable technical and organizational measures to safeguard personal information against unauthorized access, loss, alteration, or disclosure. However, please be aware that no method of transmission over the Internet or electronic storage system can be guaranteed to be 100% secure.
            </p>
          </section>

          {/* Section 8: Your Rights */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              11. Your Data Rights
            </h2>
            <p className="mt-3">
              You have the right to request access to the personal information we hold about you, request corrections to inaccurate data, request deletion of your information, or withdraw consent for future communications.
            </p>
            <p className="mt-3">
              To exercise any of these rights, please contact our team at:{" "}
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-medium text-[#B83300] underline-offset-4 hover:underline"
              >
                {CONTACT.email}
              </a>
            </p>
          </section>

          {/* Section 9: POPIA Compliance */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              12. POPIA Compliance (South Africa)
            </h2>
            <p className="mt-3">
              Commuttr aims to process all personal information in accordance with the Protection of Personal Information Act (POPIA) of South Africa. We collect only necessary information, handle data lawfully and transparently, and protect user privacy in line with South African data protection principles.
            </p>
          </section>

          {/* Section 13: API customers */}
          <section id="api" className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              13. Commuttr API Customers
            </h2>
            <p className="mt-3">
              If you sign up for the Commuttr API, we keep: your name, email address and company; the webhook URLs, sites and per-area worker head-counts you give us; your keys in hashed form only; how many credits you use each day; the version of the{" "}
              <a href="/api/terms" className="text-[#B83300] underline">API terms</a>{" "}
              you accepted and when; and, for paid plans, your Paystack customer and subscription references. We never see or keep your card details.
            </p>
            <p className="mt-3">
              To enforce the API terms, we keep a one-way hashed record of the network prefix (not your full IP address) each key is used from, for 30 days. Sign-up network addresses are kept for two days to stop abuse of the free plan.
            </p>
            <p className="mt-3">
              If you ask about Enterprise through the form on commuttr.co.za/api, we keep the name, company, email, phone, site and staff numbers and message you send, to reply to you and plan a pilot, and the network it came from for two days to stop abuse of the form.
            </p>
            <p className="mt-3">
              Paystack processes payments and Resend sends our emails, each under their own privacy terms. We use this information only to run, bill and protect the API, and delete your account details when you ask us to close your account, except what the law requires us to keep, such as payment records.
            </p>
          </section>

          {/* Section 10: Changes to this Policy */}
          <section className="rounded-3xl bg-white p-7 md:p-9">
            <h2 className="j text-[22px] tracking-[-0.025em]">
              14. Changes to This Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time as Commuttr grows and introduces new features. Any updates will be published directly on this page with a revised &ldquo;Last Updated&rdquo; date at the top of the policy.
            </p>
          </section>
        </div>
      </div>
    </SiteShell>
  )
}
