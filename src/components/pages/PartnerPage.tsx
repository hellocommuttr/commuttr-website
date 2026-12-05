import * as React from "react"
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin } from "lucide-react"

import { SiteShell } from "@/components/redesign/SiteChrome"
import { CONTACT } from "@/data/content"
import { trackEvent } from "@/lib/analytics"

const EMPTY = { name: "", email: "", org: "", message: "" }

const field =
  "w-full rounded-2xl border border-[#E8DFD6] bg-[#FAF4EE] px-4 py-3.5 text-[15px] text-[#161414] placeholder:text-[#8A817D] outline-none transition focus:border-[#FF4A0A] focus:bg-white focus:ring-4 focus:ring-[#FF4A0A]/15 disabled:opacity-60"
const label = "mb-2 block text-sm font-medium text-[#3D3836]"

const REASONS = [
  {
    title: "Transport operators",
    text: "Share service notices and schedules, and reach riders where they plan their trips.",
  },
  {
    title: "Businesses and institutions",
    text: "Know when your people's commute is disrupted, through our Disruptions API.",
  },
  {
    title: "Investors and programmes",
    text: "Help us bring connected public transport to more South African cities.",
  },
]

export function PartnerPage() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "sent" | "error">("idle")
  const [error, setError] = React.useState("")
  const [form, setForm] = React.useState(EMPTY)

  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Honeypot: bots fill hidden fields, humans don't. Pretend success.
    if (new FormData(e.currentTarget).get("_gotcha")) {
      setStatus("sent")
      return
    }

    const name = form.name.trim()
    const email = form.email.trim().toLowerCase()
    const organisation = form.org.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setError("Please fill out all required fields.")
      setStatus("error")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      setStatus("error")
      return
    }

    setStatus("submitting")
    setError("")

    try {
      const res = await fetch(CONTACT.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name, email, organisation, message }),
      })

      if (res.ok) {
        const data: { error?: string } | null = await res.json().catch(() => null)
        if (data?.error) {
          setError(data.error)
          setStatus("error")
          return
        }
        setForm(EMPTY)
        setStatus("sent")
        trackEvent("partner_form_submit", { has_organisation: Boolean(organisation) })
        return
      }

      const data: { error?: string; errors?: { message?: string }[] } | null = await res
        .json()
        .catch(() => null)
      setError(
        data?.error ||
          data?.errors?.map((x) => x.message).filter(Boolean).join(" ") ||
          "That didn't go through. Please try again.",
      )
      setStatus("error")
    } catch {
      setError(`Couldn't reach the server. Check your connection, or email us at ${CONTACT.email}.`)
      setStatus("error")
    }
  }

  const submitting = status === "submitting"

  return (
    <SiteShell>
      <section className="px-4 pb-24 pt-6 md:pt-10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-12 lg:gap-16">
          {/* Pitch */}
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="mb-3.5 text-[13px] font-medium tracking-[0.08em] text-[#B83300]">PARTNER WITH US</p>
            <h1 className="j text-[clamp(36px,4.4vw,56px)] leading-[1.06] tracking-[-0.045em]">
              Let&rsquo;s build connected public transport together
            </h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-[#665F5C]">
              Whether you run a transport service, employ people who commute, or want to back what we&rsquo;re
              building, tell us a little about yourself and we&rsquo;ll get back to you.
            </p>

            <div className="mt-10 grid gap-3">
              {REASONS.map((r) => (
                <div key={r.title} className="rounded-3xl bg-white p-6">
                  <h2 className="j text-[19px] tracking-[-0.02em]">{r.title}</h2>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#665F5C]">{r.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2.5 font-medium">
                <Mail className="size-[18px] text-[#FF4A0A]" aria-hidden="true" />
                {CONTACT.email}
              </a>
              <span className="inline-flex items-center gap-2.5 text-[#665F5C]">
                <MapPin className="size-[18px] text-[#FF4A0A]" aria-hidden="true" />
                {CONTACT.hq}
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="min-w-0 flex-[1_1_420px] rounded-[32px] bg-white p-7 md:p-10">
            {status === "sent" ? (
              <div className="flex flex-col items-center py-12 text-center">
                <CheckCircle2 className="size-10 text-[#FF4A0A]" aria-hidden="true" />
                <h2 className="j mt-5 text-[26px] tracking-[-0.03em]">Message sent</h2>
                <p className="mt-2 max-w-xs text-[15px] leading-[1.55] text-[#665F5C]">
                  Thanks for reaching out. We&rsquo;ll get back to you soon. You can also email us at{" "}
                  {CONTACT.email}.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 cursor-pointer rounded-full bg-[#161414] px-6 py-3.5 text-[15px] font-medium text-white"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <h2 className="j text-[26px] tracking-[-0.03em]">Send us a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={label}>
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      autoComplete="name"
                      disabled={submitting}
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your name"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={label}>
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      disabled={submitting}
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@company.co.za"
                      className={field}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="org" className={label}>
                    Organisation <span className="font-normal text-[#8A817D]">(optional)</span>
                  </label>
                  <input
                    id="org"
                    autoComplete="organization"
                    disabled={submitting}
                    value={form.org}
                    onChange={update("org")}
                    placeholder="Company, operator or institution"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="message" className={label}>
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    required
                    disabled={submitting}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us about your interest in Commuttr"
                    className={`${field} min-h-36 resize-y`}
                  />
                </div>
                {/* Honeypot: hidden from people, filled in by bots. */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {status === "error" && (
                  <p
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl bg-[#FFE3D6] p-4 text-[15px] leading-[1.5] text-[#3D2A22]"
                  >
                    <AlertCircle className="mt-0.5 size-[18px] shrink-0 text-[#B83300]" aria-hidden="true" />
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF4A0A] px-6 py-4 text-[16px] font-medium text-white disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      Sending <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    </>
                  ) : (
                    "Send message →"
                  )}
                </button>
                <p className="text-center text-[13px] leading-[1.55] text-[#665F5C]">
                  We&rsquo;ll only use your details to reply to you. By sending this form you agree to our{" "}
                  <a href="/privacy" className="font-medium text-[#B83300] underline-offset-4 hover:underline">
                    privacy policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
