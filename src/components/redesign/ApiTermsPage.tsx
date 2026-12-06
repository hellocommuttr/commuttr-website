// commuttr.co.za/api/terms: the terms every API customer agrees to before getting a key.
// The version below is the one the backend records with each sign-up and checkout
// (BillingService.TERMS_VERSION). Change both together.
import * as React from "react"
import { SiteShell } from "./SiteChrome"

export const TERMS_VERSION = "2026-12-06"

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={`t${n}`} className="scroll-mt-28 rounded-3xl bg-white p-7 md:p-9">
      <h2 className="j text-[22px] tracking-[-0.025em]">
        {n}. {title}
      </h2>
      <div className="mt-3 grid gap-3">{children}</div>
    </section>
  )
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

const mail = (
  <a href="mailto:hello@commuttr.co.za?subject=Commuttr%20API%20terms" className="text-[#B83300] underline">
    hello@commuttr.co.za
  </a>
)

export function ApiTermsPage() {
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteShell>
      <div className="mx-auto max-w-[960px] px-4 pb-24 pt-6 md:pt-10">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-[0.08em] text-[#B83300]">COMMUTTR API</p>
          <h1 className="j mt-3.5 text-[clamp(36px,4.4vw,56px)] leading-[1.06] tracking-[-0.045em]">API Terms</h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#665F5C]">
            What you can do with a Commuttr API key, what you pay, how to cancel, and what happens if the terms are
            broken. Written to be read.
          </p>
          <p className="mt-3 text-[13px] font-medium text-[#8A817D]">
            Version {TERMS_VERSION}. Last updated 6 December 2026.
          </p>
        </div>

        <div className="mt-12 grid gap-4 text-[15.5px] leading-[1.7] text-[#3D3836]">
          <Section n={1} title="Who these terms are with">
            <p>
              The Commuttr API is run by Payb4 (Pty) Ltd (registration 2025/858120/07), trading as Commuttr, Cape
              Town, South Africa (&ldquo;we&rdquo;, &ldquo;us&rdquo;). &ldquo;You&rdquo; are the person or business
              that signs up for a key. If you sign up for a business, you confirm you may bind it to these terms.
            </p>
            <p>
              You accept these terms by ticking the box when you get a key, or by using a key. We record the version
              you accepted and when. Our{" "}
              <a href="/privacy" className="text-[#B83300] underline">
                Privacy Policy
              </a>{" "}
              covers the personal information we keep about you.
            </p>
          </Section>

          <Section n={2} title="What you get">
            <p>
              Access to the Commuttr Disruptions API at <code>https://api.commuttr.co.za/v1</code>: public transport
              disruptions in Cape Town, delivered by webhook and REST, with the daily credits, sites and features of
              your package as shown on{" "}
              <a href="/api#pricing" className="text-[#B83300] underline">
                commuttr.co.za/api
              </a>{" "}
              and described in the{" "}
              <a href="/docs" className="text-[#B83300] underline">
                documentation
              </a>
              . Credits reset at 00:00 SAST. When they run out, metered calls are refused until the reset; they are
              never billed as extra.
            </p>
          </Section>

          <Section n={3} title="Your keys">
            <List
              items={[
                "Keys are secret, like a password. Keep them on your servers, not in apps, web pages or public code that other people can read.",
                "A key is for your account only. Do not share, sell, lend or publish it.",
                "If a key leaks, tell us and we will replace it. Use of your key is your responsibility until you tell us.",
                "Test keys (ck_test_) return sample data and are for building and testing only.",
              ]}
            />
          </Section>

          <Section n={4} title="What each package allows">
            <List
              items={[
                <>
                  <strong>Developer (free):</strong> personal and non-commercial projects. One free account per person.
                </>,
                <>
                  <strong>Professional and Business:</strong> use inside your organisation, such as staff alerts, HR
                  and operations dashboards and planning tools, within the package&rsquo;s limits (Business: up to
                  10 sites and 100 workers). Internal use needs no approval. Showing Commuttr data to people outside
                  your organisation is not included.
                </>,
                <>
                  <strong>Enterprise:</strong> for an organisation that needs more than Business allows, or wants us
                  to set it up, on terms agreed in writing (sites, fair-use credits, set-up and support). Internal use
                  needs no approval. Showing Commuttr data to people outside your organisation, such as customers or
                  a public app, or reselling it, needs our written approval as part of an Enterprise agreement.
                </>,
              ]}
            />
            <p>If you are unsure whether your use fits your package, ask us first at {mail}.</p>
          </Section>

          <Section n={5} title="What you may not do">
            <List
              items={[
                "Resell, sublicense, republish or redistribute Commuttr data, or build a competing disruptions feed from it, unless an Enterprise agreement says you may.",
                "Get around your limits: by opening several accounts, rotating keys, splitting one organisation across free accounts, or any other means.",
                "Share a key with another organisation, or build it into software that other people run.",
                "Scrape the Commuttr app or website instead of using the API.",
                "Attack, overload, probe or reverse engineer the service, or try to reach data that is not yours.",
                "Present rider reports as official operator notices. Rider reports are unconfirmed until the API says otherwise, and you must not change that meaning.",
                "Use the API for anything illegal, or to track, profile or monitor an individual.",
              ]}
            />
          </Section>

          <Section n={6} title="Worker data and POPIA">
            <p>
              Sites and worker profiles (Business and Enterprise) take head-counts per area only: how many workers
              commute from an area. Do not send names, ID numbers, phone numbers, home addresses or anything else that
              identifies a person. You are responsible for having the right under the Protection of Personal
              Information Act to use your workers&rsquo; information the way you do.
            </p>
          </Section>

          <Section n={7} title="How accurate the data is">
            <p>
              Disruption data comes from operators, public notices and rider reports. It can be late, incomplete or
              wrong, and operators can change plans without notice. Use it to inform decisions, not as the only basis
              for anything where safety or large sums depend on it. We provide the data &ldquo;as is&rdquo;, without
              a promise that it is complete or error-free.
            </p>
          </Section>

          <Section n={8} title="Availability and changes to the API">
            <p>
              We work to keep the API running, but do not promise uninterrupted service unless an Enterprise agreement
              includes a service level. We may add to the API at any time. We will give at least 30 days&rsquo; email
              notice before a change that breaks working <code>/v1</code> integrations, unless a change is needed
              sooner for security or by law.
            </p>
          </Section>

          <Section n={9} title="Payment">
            <List
              items={[
                "Prices are in South African rand and billed monthly in advance through Paystack, from the day you subscribe.",
                "Payb4 (Pty) Ltd is not registered for VAT, so no VAT is added. If that changes, we will give you 30 days' notice before VAT appears on your bill.",
                "Your plan renews each month until you cancel. We will give 30 days' email notice before a price change, and you can cancel before it applies.",
                "If a renewal payment fails, your account returns to the free Developer package at the end of the period you paid for.",
              ]}
            />
          </Section>

          <Section n={10} title="Cancelling">
            <List
              items={[
                <>
                  Cancel any time at{" "}
                  <a href="/api/manage" className="text-[#B83300] underline">
                    commuttr.co.za/api/manage
                  </a>
                  , with the link in Paystack&rsquo;s emails, or by emailing {mail}. No notice period and no
                  cancellation fee.
                </>,
                "After cancelling, your package keeps working until the end of the month you paid for, then becomes the free Developer package. Nothing more is charged.",
                "We do not refund part-months, except where the law requires it (for example under the Consumer Protection Act or the Electronic Communications and Transactions Act), or where we charged you in error.",
                "You can close your account completely by emailing us. We then revoke your keys and delete your account details, except what we must keep by law.",
              ]}
            />
          </Section>

          <Section n={11} title="How we enforce these terms">
            <p>
              The terms are only fair to customers who keep them if they are enforced on those who do not. So:
            </p>
            <List
              items={[
                "Limits are enforced by the service itself: daily credits, requests per minute, sites and workers per package. Calls over a limit are refused, not billed.",
                "We monitor use for signs of a breach: how many networks a key is used from, accounts that hit their limits often, and patterns in sign-ups such as several free accounts from one company. We keep a short-lived, one-way hashed record of the network prefix each key is used from for this, for 30 days.",
                "Usually we contact you first, say what we saw, and give you 7 days to fix it or move to the package your use needs.",
                "For serious breaches (reselling, attacks, a key published or shared on purpose, fraud, illegal use) we may suspend straight away.",
                "A suspension stops every key on the account at once, and every refused call says why. We may also cancel your subscription. A breach is not a reason for a refund.",
                "We may close an account that breaches these terms, and refuse new sign-ups from the same person or organisation.",
                "Where use was bigger than the package paid for (for example one key shared across several companies), we may charge the price of the package that use needed, for each month it went on.",
                "We may also claim damages, or ask a court to stop the use, where the law allows.",
              ]}
            />
            <p>If you think we got it wrong, email {mail}. A person will look at it and reply.</p>
          </Section>

          <Section n={12} title="Limit of liability">
            <p>
              As far as the law allows, we are not liable for indirect or consequential loss, lost profit, or loss
              caused by data that was late, incomplete or wrong. Our total liability to you for any claim is limited to
              the fees you paid us in the 12 months before the claim. Nothing in these terms limits a right you have
              that the law does not allow to be limited, including under the Consumer Protection Act.
            </p>
          </Section>

          <Section n={13} title="Indemnity">
            <p>
              You will cover our losses and reasonable legal costs from a claim by someone else that arises from your
              breach of these terms or your use of the API against them.
            </p>
          </Section>

          <Section n={14} title="Ownership">
            <p>
              Commuttr and its data, software and brand belong to Payb4 (Pty) Ltd and its licensors. Your package
              gives you a limited, non-exclusive, non-transferable right to use the API as these terms allow, for as
              long as your account is in good standing. Your own data, such as your site names and worker counts,
              stays yours; we use it only to run the service for you.
            </p>
          </Section>

          <Section n={15} title="Changes to these terms">
            <p>
              We may update these terms. For a change that affects you, we will email you at least 30 days before it
              applies. If you do not agree, you can cancel before then. The version and date at the top of this page
              show which terms are current.
            </p>
          </Section>

          <Section n={16} title="Law">
            <p>
              These terms are governed by the law of the Republic of South Africa, and South African courts may hear
              any dispute about them.
            </p>
          </Section>

          <Section n={17} title="Contact">
            <p>
              Payb4 (Pty) Ltd, trading as Commuttr, Cape Town. Email {mail}.
            </p>
          </Section>
        </div>
      </div>
    </SiteShell>
  )
}
