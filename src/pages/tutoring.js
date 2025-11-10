import React from "react";
import Head from "next/head";

const CALENDLY_LINK = "https://calendly.com/your-calendly/mooloo-tutoring";
const CONTACT_EMAIL = "payments@moolootutoringhub.com";
const BUSINESS_NAME = "Mooloo Tutoring";
const TAGLINE = "Confidence Through Practice";
const HOURLY_RATE = 35;

function Logo({ className = "w-full" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex flex-col items-center text-blue-900 select-none">
        <div className="text-2xl leading-none">π</div>
        <div className="text-3xl leading-none">∫</div>
        <div className="flex items-end gap-1 leading-none">
          <span className="text-xl">√x</span>
          <span className="text-sm">dx</span>
        </div>
      </div>
      <div>
        <div className="text-2xl font-bold text-blue-900">{BUSINESS_NAME.split(" ")[0]} <span className="">{BUSINESS_NAME.split(" ")[1]}</span></div>
        <div className="text-sm text-blue-900/80">{TAGLINE}</div>
      </div>
      <svg viewBox="0 0 100 100" className="h-12 w-12 text-yellow-600" aria-hidden>
        <path d="M50 10 L90 90 L10 90 Z" fill="none" stroke="currentColor" strokeWidth="6"/>
        <path d="M50 10 L50 90" fill="none" stroke="currentColor" strokeWidth="6"/>
        <path d="M10 90 L90 90" fill="none" stroke="currentColor" strokeWidth="6"/>
      </svg>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl bg-white/70 p-4 shadow-sm ring-1 ring-black/5">
      <div className="text-3xl font-bold text-blue-900">{value}</div>
      <div className="text-sm text-blue-900/70">{label}</div>
    </div>
  );
}

export default function MoolooTutoringSite() {
  return (
    <>
      <Head>
        <title>{BUSINESS_NAME} — {TAGLINE}</title>
        <meta name="description" content="Online math tutoring for high school and college: Algebra, Pre‑Calculus, Calculus, Linear Algebra, and Statistics with clear, patient guidance. $35 CAD/hour via e‑transfer." />
        <meta property="og:title" content={`${BUSINESS_NAME} — ${TAGLINE}`} />
        <meta property="og:description" content="1‑on‑1 online math tutoring. Simple pricing: $35 CAD/hour. Pay by e‑transfer." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/favicon.svg" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: BUSINESS_NAME,
          slogan: TAGLINE,
          url: "https://moolootutoring.netlify.app",
          email: CONTACT_EMAIL,
          priceRange: "$",
          areaServed: "CA",
          sameAs: [],
          makesOffer: [{
            "@type": "Offer",
            price: HOURLY_RATE,
            priceCurrency: "CAD",
            description: "Online 1‑on‑1 math tutoring via Zoom/Meet",
            availability: "https://schema.org/InStock"
          }]
        })}} />
      </Head>
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-slate-800">
        <section className="mx-auto max-w-6xl px-6 pt-12">
          <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center">
            <div className="w-full md:w-7/12">
              <Logo />
              <h1 className="mt-6 text-3xl font-bold text-blue-900 md:text-5xl">
                Master Math with 1‑on‑1 Online Tutoring
              </h1>
              <p className="mt-4 text-lg text-blue-900/80">
                Over 25 years teaching mathematics and statistics. Personalized lessons for high school and college students. Build confidence through practice — and results.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={CALENDLY_LINK} className="rounded-2xl bg-blue-900 px-5 py-3 text-white shadow hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400">
                  Book a Free Consultation
                </a>
                <a href="#pricing" className="rounded-2xl px-5 py-3 ring-1 ring-blue-900/20 text-blue-900 hover:bg-white">
                  See Pricing
                </a>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 sm:max-w-md">
                <Stat value="25+" label="Years Teaching" />
                <Stat value="1,000+" label="Students Supported" />
                <Stat value="95%" label="Grade Improvement" />
              </div>
            </div>
            <div className="w-full md:w-5/12">
              <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5">
                <h3 className="text-lg font-semibold text-blue-900">Subjects I Teach</h3>
                <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-blue-900/90">
                  <li>Algebra</li>
                  <li>Functions</li>
                  <li>Geometry</li>
                  <li>Pre‑Calculus</li>
                  <li>Calculus I–III</li>
                  <li>Linear Algebra</li>
                  <li>Statistics</li>
                  <li>Differential Equations (intro)</li>
                </ul>
                <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-900/80">
                  Flexible scheduling • Zoom or Google Meet • Notes & practice sets included
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[`"Clear explanations and patient guidance. I aced my college stats midterm." – First‑Year Student`,
              `"Professor Mooloo helped me finally understand derivatives. From 62% to 88% in 6 weeks." – Grade 12 Student`,
              `"Our son regained confidence and now enjoys math. Highly recommend." – Parent`].map((t, i) => (
              <blockquote key={i} className="rounded-2xl bg-white p-5 shadow ring-1 ring-black/5">
                <p className="text-blue-900/90">{t}</p>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto mt-20 max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-blue-900">Simple Pricing</h2>
          <p className="mt-2 text-blue-900/80">One affordable rate for all levels of study.</p>
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-black/5">
            <div className="text-4xl font-bold text-blue-900">${HOURLY_RATE} <span className="text-base font-medium text-blue-900/70">CAD / hour</span></div>
            <p className="mt-2 text-blue-900/80">Personalized 1‑on‑1 online sessions for high school and college students.</p>
            <ul className="mt-4 list-disc list-inside text-blue-900/80">
              <li>Customized study plans and weekly feedback</li>
              <li>Homework, quizzes, and test preparation</li>
              <li>Interactive practice materials included</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CALENDLY_LINK} className="inline-flex items-center justify-center rounded-2xl bg-blue-900 px-4 py-2 text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400">Book a Session</a>
              <a href="#payments" className="inline-flex items-center justify-center rounded-2xl px-4 py-2 ring-1 ring-blue-900/20 text-blue-900 hover:bg-white">How to Pay (e‑transfer)</a>
            </div>
          </div>
        </section>

        <section id="payments" className="mx-auto mt-20 max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-blue-900">Payments (e‑Transfer)</h2>
          <div className="mt-4 rounded-2xl bg-white p-6 shadow ring-1 ring-black/5 text-blue-900/90">
            <ol className="list-decimal list-inside space-y-2">
              <li>Send an Interac e‑Transfer for <strong>${HOURLY_RATE} CAD</strong> per hour to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</li>
              <li>In the message, include your <em>name</em>, <em>course</em>, and preferred <em>session date/time</em>.</li>
              <li>Book the slot via <a className="underline" href={CALENDLY_LINK}>Calendly</a>. You'll receive a confirmation email with the Zoom/Meet link.</li>
            </ol>
            <p className="mt-3 text-sm">Need receipts for reimbursement? I can email a PDF after each session.</p>
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-blue-900 to-blue-700 p-8 text-white md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-semibold">Ready to build confidence through practice?</h3>
              <p className="mt-1 text-white/90">Schedule a free 15‑minute consultation to talk goals and a plan.</p>
            </div>
            <a href={CALENDLY_LINK} className="rounded-2xl bg-white px-5 py-3 text-blue-900 shadow hover:bg-blue-50">Book Now</a>
          </div>
        </section>

        <section id="contact" className="mx-auto mt-20 max-w-6xl px-6 pb-24">
          <h2 className="text-3xl font-bold text-blue-900">Contact</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <form onSubmit={(e) => e.preventDefault()} className="rounded-2xl bg-white p-6 shadow ring-1 ring-black/5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm text-blue-900/80">First name</label>
                  <input className="mt-1 w-full rounded-xl border border-blue-900/20 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Jane" />
                </div>
                <div>
                  <label className="text-sm text-blue-900/80">Last name</label>
                  <input className="mt-1 w-full rounded-xl border border-blue-900/20 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Doe" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm text-blue-900/80">Email</label>
                  <input type="email" className="mt-1 w-full rounded-xl border border-blue-900/20 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="you@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm text-blue-900/80">Message</label>
                  <textarea className="mt-1 w-full rounded-xl border border-blue-900/20 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400" rows={4} placeholder="How can I help?" />
                </div>
              </div>
              <button className="mt-4 rounded-2xl bg-blue-900 px-5 py-3 text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400">Send (disabled in demo)</button>
              <p className="mt-3 text-sm text-blue-900/70">Or email: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            </form>
            <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-black/5">
              <h3 className="text-lg font-semibold text-blue-900">Why learn with Mooloo</h3>
              <ul className="mt-3 space-y-2 text-blue-900/90 list-disc list-inside">
                <li>Clear, patient explanations with real‑world intuition</li>
                <li>Structured weekly plans and progress tracking</li>
                <li>Exam strategies and practice materials included</li>
                <li>Flexible scheduling for busy students</li>
              </ul>
              <div className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-900/80">
                Based in Ontario, Canada. Sessions available evenings & weekends.
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-blue-900/10 bg-white/60">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
            <Logo />
            <div className="text-sm text-blue-900/70">© {new Date().getFullYear()} {BUSINESS_NAME} • All rights reserved.</div>
          </div>
        </footer>
      </main>
    </>
  );
}
