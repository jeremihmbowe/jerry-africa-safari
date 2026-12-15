import { useRef, useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { fleetFeatures, posts, testimonials } from '../data/tours'
import { forms, navLinks, site, whatsappLink } from '../data/site'
import { img, srcSet } from '../lib/img'
import { submitNetlifyForm } from '../lib/submitForm'
import { AcaciaTree, Arrow, Check, CompassRose, Logo, Pin, Stamp, WhatsAppIcon } from './Graphics'
import { SectionHeading } from './SafariSections'

/* ───────────────────────── Fleet ───────────────────────── */

export function Fleet() {
  const [active, setActive] = useState(0)
  return (
    <section id="fleet" aria-labelledby="fleet-heading" className="topo relative overflow-hidden bg-charcoal py-24 text-sand sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <SectionHeading
          dark
          id="fleet-heading"
          eyebrow="Our Fleet"
          title={
            <>
              Custom 4x4
              <br />
              <span className="text-amber">Land Cruisers</span>
            </>
          }
          intro="Eleven Toyota Land Cruiser 79s, built out in our own Arusha workshop and serviced after every single safari. Tap the hotspots to look inside."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="reveal relative overflow-hidden rounded-[1.75rem]">
            <img src={img('fleet.jpg', 1400)} srcSet={srcSet('fleet.jpg', [700, 1100, 1400])} sizes="(min-width:1024px) 62vw, 100vw" alt="An olive-green Land Cruiser safari vehicle with its canvas pop-up roof raised, parked beneath an acacia on a red-earth track" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/60 via-transparent to-transparent" />
            {fleetFeatures.map((f, i) => (
              <button
                key={f.title}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-label={f.title}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
              >
                <span className={`absolute inset-0 animate-ping rounded-full bg-amber/60 ${active === i ? '' : 'opacity-0 group-hover:opacity-100'}`} />
                <span className={`relative grid h-8 w-8 place-items-center rounded-full border-2 text-xs font-bold transition ${active === i ? 'scale-110 border-sand bg-amber text-charcoal' : 'border-amber bg-charcoal/70 text-amber'}`}>
                  {i + 1}
                </span>
              </button>
            ))}
            <Stamp id="st-fleet" text="CUSTOM 4X4 LAND CRUISERS • ARUSHA BUILT •" center="cruiser" className="absolute right-4 bottom-4 hidden h-24 w-24 -rotate-6 sm:block" />
          </div>

          <ol className="space-y-2">
            {fleetFeatures.map((f, i) => (
              <li key={f.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${active === i ? 'border-amber bg-amber/10' : 'border-white/10 hover:border-white/25'}`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`font-display grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${active === i ? 'bg-amber text-charcoal' : 'bg-white/10 text-sand/70'}`}>{i + 1}</span>
                    <span className="font-display font-bold">{f.title}</span>
                  </span>
                  <span className={`grid transition-all duration-500 ${active === i ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <span className="overflow-hidden pl-10 text-sm leading-relaxed text-sand/70">{f.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── About Arusha ───────────────────────── */

const hub = [
  { name: 'Kilimanjaro Airport', time: '1 hr', angle: 90, dist: 0.55 },
  { name: 'Arusha National Park', time: '40 min', angle: 30, dist: 0.42 },
  { name: 'Tarangire', time: '2 hrs', angle: 190, dist: 0.6 },
  { name: 'Lake Manyara', time: '2 hrs', angle: 235, dist: 0.68 },
  { name: 'Ngorongoro', time: '3 hrs', angle: 262, dist: 0.82 },
  { name: 'Serengeti', time: '6 hrs', angle: 300, dist: 0.95 },
  { name: 'Mount Kilimanjaro', time: '1.5 hrs', angle: 62, dist: 0.85 },
]

export function AboutArusha() {
  return (
    <section id="about" aria-labelledby="about-heading" className="topo-light relative overflow-hidden bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About Arusha"
          title={
            <>
              Born under
              <br />
              <span className="text-terracotta">Mount Meru</span>
            </>
          }
          intro="Arusha is where every northern safari begins. It is also where we were born, went to school and learned to drive — on the red-earth roads to Tarangire."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="reveal relative overflow-hidden rounded-[1.75rem] lg:col-span-5 lg:row-span-2">
            <img src={img('director.jpg', 900)} srcSet={srcSet('director.jpg', [500, 900, 1200])} sizes="(min-width:1024px) 40vw, 100vw" alt="Jerry, founder of Jerry Africa, standing arms folded in front of the company’s green safari Land Cruisers" loading="lazy" className="h-full min-h-[26rem] w-full object-cover object-[50%_15%]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent p-6 pt-24 text-sand sm:p-8">
              <p className="font-brush text-2xl text-amber-300">Karibu sana!</p>
              <p className="mt-1 max-w-sm text-sm text-sand/85">
                “I started Jerry Africa with one Land Cruiser and a promise: show travellers Tanzania the way my family knows it.” — <strong>Jerry, founder &amp; head guide</strong>
              </p>
            </div>
          </div>

          <div className="reveal rounded-[1.75rem] bg-acacia p-6 text-sand sm:p-8 lg:col-span-7" style={{ ['--d' as string]: '100ms' }}>
            <div className="grid items-center gap-6 sm:grid-cols-[1fr_1.1fr]">
              <div>
                <h3 className="font-display text-2xl leading-tight font-bold">The hub of the northern circuit</h3>
                <p className="mt-3 text-sm leading-relaxed text-sand/75">Short drives mean more time with wildlife and less time on the road. From our Arusha base, the great parks are a morning away.</p>
                <ul className="mt-5 space-y-1.5 text-sm">
                  {hub.map((h) => (
                    <li key={h.name} className="flex justify-between gap-3 border-b border-white/10 pb-1.5">
                      <span className="text-sand/80">{h.name}</span>
                      <span className="font-bold text-amber-300">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <svg viewBox="-110 -110 220 220" className="w-full" role="img" aria-label="Diagram of drive times radiating out from Arusha to the northern parks">
                {[35, 65, 95].map((r) => (
                  <circle key={r} r={r} fill="none" stroke="#F7F2E8" strokeOpacity="0.15" strokeDasharray="2 4" />
                ))}
                {hub.map((h) => {
                  const a = (h.angle * Math.PI) / 180
                  const x = Math.cos(a) * h.dist * 95
                  const y = -Math.sin(a) * h.dist * 95
                  return (
                    <g key={h.name}>
                      <line x1="0" y1="0" x2={x} y2={y} stroke="#D97706" strokeOpacity="0.7" strokeDasharray="3 3" />
                      <circle cx={x} cy={y} r="4" fill="#F2B45A" />
                      <text x={x} y={y - 8} textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#F7F2E8">
                        {h.name.replace(' National Park', ' NP').replace('Mount ', 'Mt ').replace(' Airport', ' Apt')}
                      </text>
                    </g>
                  )
                })}
                <circle r="11" fill="#D97706" />
                <circle r="16" fill="none" stroke="#D97706" strokeOpacity="0.5" />
                <text y="3" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1C1917">
                  ARK
                </text>
                <text y="28" textAnchor="middle" fontSize="8" fontWeight="700" fill="#F7F2E8">
                  Arusha
                </text>
              </svg>
            </div>
          </div>

          <div className="reveal grid gap-5 sm:grid-cols-2 lg:col-span-7" style={{ ['--d' as string]: '180ms' }}>
            <div className="relative overflow-hidden rounded-[1.75rem]">
              <img src={img('arusha.jpg', 700, 520)} alt="Mount Meru rising above Arusha’s green hills and jacaranda trees at dusk" loading="lazy" className="h-full min-h-[14rem] w-full object-cover" />
            </div>
            <div className="flex flex-col justify-between rounded-[1.75rem] border border-acacia/15 bg-white/60 p-6">
              <CompassRose className="h-16 w-16 text-terracotta" />
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                {['100% Tanzanian-owned & staffed', 'Fair-wage member of KPAP porter partnership', '2% of every booking to Arusha school projects', 'Guides fluent in English, German, French & Swahili'].map((t) => (
                  <li key={t} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Testimonials ───────────────────────── */

export function Testimonials() {
  return (
    <section aria-labelledby="reviews-heading" className="relative overflow-hidden bg-terracotta py-24 text-sand sm:py-28">
      <AcaciaTree className="pointer-events-none absolute -bottom-2 -left-10 w-[36rem] text-charcoal/15" />
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <h2 id="reviews-heading" className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[0.95] font-extrabold uppercase">
            Told around
            <br />
            the campfire
          </h2>
          <p className="flex items-center gap-3 text-sm">
            <span className="flex text-amber-300" aria-hidden="true">
              {'★★★★★'}
            </span>
            4.97 from 612 verified reviews
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`reveal rounded-[1.5rem] bg-sand p-7 text-charcoal shadow-xl ${i === 1 ? 'md:translate-y-8' : ''}`} style={{ ['--d' as string]: `${i * 100}ms` }}>
              <svg viewBox="0 0 40 30" className="h-7 w-9 fill-amber" aria-hidden="true">
                <path d="M0 30V17C0 7 6 1 16 0v6c-5 1-8 5-8 10h8v14zm24 0V17c0-10 6-16 16-17v6c-5 1-8 5-8 10h8v14z" />
              </svg>
              <blockquote className="mt-4 text-[0.95rem] leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-6 border-t border-charcoal/10 pt-4">
                <p className="font-display font-bold text-acacia">{t.name}</p>
                <p className="text-xs text-charcoal/60">
                  {t.from} · {t.trip}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Journal ───────────────────────── */

export const formatDate = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-heading" className="bg-sand-200 py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <SectionHeading
          id="journal-heading"
          eyebrow="The Jerry Africa Journal"
          title={
            <>
              Field notes
              <br />
              <span className="text-terracotta">from Arusha</span>
            </>
          }
          intro="Honest planning advice from guides who spend 250 days a year in the bush."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {posts.map((p, i) => (
            <article key={p.slug} className="reveal group" style={{ ['--d' as string]: `${i * 90}ms` }}>
              <Link to="/journal/$slug" params={{ slug: p.slug }} className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img src={img(p.image, 720, 540)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 rounded-full bg-sand px-3 py-1 text-[0.65rem] font-bold tracking-wider text-acacia uppercase">{p.tag}</span>
                </div>
                <p className="mt-5 text-xs text-charcoal/55">
                  {formatDate(p.date)} · {p.readMins} min read
                </p>
                <h3 className="font-display mt-2 text-xl leading-snug font-bold text-acacia decoration-amber decoration-2 underline-offset-4 group-hover:underline">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{p.excerpt}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */

type Status = 'idle' | 'pending' | 'error' | 'success'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const submitting = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || status === 'success') return
    submitting.current = true
    const request = submitNetlifyForm(forms.contact.endpoint, event.currentTarget)
    setStatus('pending')
    try {
      await request
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="topo relative overflow-hidden bg-acacia py-24 text-sand sm:py-32">
      <CompassRose className="pointer-events-none absolute -bottom-32 -left-32 h-[34rem] w-[34rem] text-sand/[0.05]" />
      <div className="mx-auto grid max-w-[92rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="eyebrow text-amber-300">
            <span className="h-px w-8 bg-amber" /> Contact
          </p>
          <h2 id="contact-heading" className="font-display mt-4 text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.95] font-extrabold uppercase">
            Jambo!
            <br />
            <span className="text-amber">Let’s talk safari</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-sand/75">Questions about seasons, budgets, kids on safari or which Kilimanjaro route suits you? A real person in Arusha answers every message.</p>

          <div className="mt-10 space-y-4">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#25D366]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-charcoal">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">WhatsApp — fastest reply</span>
                <span className="font-display text-xl font-bold">{site.whatsappDisplay}</span>
              </span>
              <Arrow className="ml-auto h-5 w-5 text-sand/40 transition group-hover:translate-x-1 group-hover:text-sand" />
            </a>
            <a href={`mailto:${site.email}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-amber">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-amber text-charcoal">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <span>
                <span className="block text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">Email</span>
                <span className="font-display text-lg font-bold break-all">{site.email}</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sand text-acacia">
                <Pin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">Office · {site.hours}</span>
                <span className="font-display text-lg font-bold">{site.address}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="reveal" style={{ ['--d' as string]: '120ms' }}>
          {status === 'success' ? (
            <div role="status" className="rounded-[1.75rem] bg-sand p-8 text-charcoal sm:p-10">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-acacia text-sand">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-5 text-3xl font-bold text-acacia">Message received — asante!</h3>
              <p className="mt-3 leading-relaxed text-charcoal/70">Our Arusha team will reply within 4 working hours. For anything urgent, WhatsApp is quickest.</p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-6 text-acacia">
                Send another message
              </button>
            </div>
          ) : (
            <form
              name={forms.contact.name}
              method="POST"
              action={forms.contact.endpoint}
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={submit}
              aria-busy={status === 'pending'}
              className="rounded-[1.75rem] bg-sand p-6 text-charcoal shadow-2xl sm:p-10"
            >
              <input type="hidden" name="form-name" value={forms.contact.name} />
              <input type="hidden" name="subject" value="New contact message — Jerry Africa website" />
              <p hidden>
                <label>
                  Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <fieldset disabled={status === 'pending'} className="grid gap-5 sm:grid-cols-2">
                <legend className="font-display mb-2 text-2xl font-bold text-acacia sm:col-span-2">Send us a message</legend>
                <div>
                  <label htmlFor="ct-name" className="field-label text-acacia/70">
                    Name
                  </label>
                  <input id="ct-name" name="name" autoComplete="name" required maxLength={100} className="field field-light" />
                </div>
                <div>
                  <label htmlFor="ct-email" className="field-label text-acacia/70">
                    Email
                  </label>
                  <input id="ct-email" name="email" type="email" autoComplete="email" required maxLength={254} className="field field-light" />
                </div>
                <div>
                  <label htmlFor="ct-phone" className="field-label text-acacia/70">
                    Phone / WhatsApp <span className="tracking-normal normal-case opacity-60">(optional)</span>
                  </label>
                  <input id="ct-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className="field field-light" />
                </div>
                <div>
                  <label htmlFor="ct-interest" className="field-label text-acacia/70">
                    I’m interested in
                  </label>
                  <select id="ct-interest" name="interest" className="field field-light" defaultValue="Safari Tours">
                    {['Safari Tours', 'Mount Kilimanjaro', 'Day Trips', 'Zanzibar Beach', 'Safari + Beach combo', 'Something else'].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ct-message" className="field-label text-acacia/70">
                    Message
                  </label>
                  <textarea id="ct-message" name="message" required minLength={10} maxLength={3000} rows={5} className="field field-light" placeholder="Tell us when you’d like to travel, who’s coming and what you’re dreaming of seeing…" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                  <p className="text-xs text-charcoal/55">We reply within 4 working hours. No spam, ever.</p>
                  <button type="submit" className="btn-amber !px-8 !py-3.5">
                    {status === 'pending' ? 'Sending…' : 'Send Message'} <Arrow className="h-4 w-4" />
                  </button>
                </div>
              </fieldset>
              <p role="status" className="sr-only">
                {status === 'pending' ? 'Sending your message…' : ''}
              </p>
              {status === 'error' && (
                <p role="alert" className="mt-5 rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-sm text-terracotta">
                  We couldn’t confirm your message. Your text is still here — please try again or reach us on WhatsApp.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Footer ───────────────────────── */

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-sand">
      <div className="mx-auto max-w-[92rem] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand/60">{site.tagline}. Private safaris, Kilimanjaro climbs, day trips and Zanzibar escapes — planned and guided by a locally owned Arusha team.</p>
            <div className="mt-6 flex gap-3">
              <Stamp id="st-foot-1" text="ARUSHA BASED • LOCALLY OWNED •" center="compass" className="h-20 w-20" />
              <Stamp id="st-foot-2" text="CERTIFIED KILIMANJARO GUIDES •" center="peak" color="#F2B45A" className="h-20 w-20" />
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="eyebrow text-amber-300">Explore</p>
              <ul className="mt-4 space-y-2 text-sm text-sand/70">
                {navLinks.slice(0, 4).map((l) => (
                  <li key={l.href}>
                    <a href={`/${l.href}`} className="hover:text-amber-300">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-amber-300">Jerry Africa</p>
              <ul className="mt-4 space-y-2 text-sm text-sand/70">
                {navLinks.slice(4).map((l) => (
                  <li key={l.href}>
                    <a href={`/${l.href}`} className="hover:text-amber-300">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-amber-300">Reach us</p>
              <ul className="mt-4 space-y-2 text-sm text-sand/70">
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300">
                    WhatsApp {site.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="break-all hover:text-amber-300">
                    {site.email}
                  </a>
                </li>
                <li>{site.address}</li>
                <li>{site.hours}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-sand/45">
          <p>© {new Date().getFullYear()} Jerry Africa Safari &amp; Tours · Arusha, Tanzania</p>
          <p>Prices are per person in USD and indicative until confirmed by your planner.</p>
        </div>
      </div>
      <p aria-hidden="true" className="font-display pointer-events-none -mb-[0.18em] text-center text-[19vw] leading-none font-extrabold whitespace-nowrap text-white/[0.04] select-none">
        JERRY AFRICA
      </p>
    </footer>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Jerry Africa on WhatsApp ${site.whatsappDisplay}`}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] p-3.5 text-charcoal shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 sm:right-7 sm:bottom-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2.6s]" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden text-sm font-bold whitespace-nowrap transition-all duration-500 group-hover:max-w-48 group-hover:pr-1 sm:block">Chat with a local expert</span>
    </a>
  )
}
