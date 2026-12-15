import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { climbRoutes, dayTrips, formatUSD, tours, zanzibarPackages, type TourStyle } from '../data/tours'
import { img, srcSet } from '../lib/img'
import { planTrip } from '../lib/plan'
import { AcaciaTree, Arrow, Check, CompassRose, Stamp } from './Graphics'

export function SectionHeading({ eyebrow, title, intro, dark = false, id }: { eyebrow: string; title: React.ReactNode; intro?: string; dark?: boolean; id: string }) {
  return (
    <div className="reveal grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
      <div>
        <p className={`eyebrow ${dark ? 'text-amber-300' : 'text-terracotta'}`}>
          <span className="h-px w-8 bg-amber" /> {eyebrow}
        </p>
        <h2 id={id} className={`font-display mt-4 text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.95] font-extrabold uppercase ${dark ? 'text-sand' : 'text-acacia'}`}>
          {title}
        </h2>
      </div>
      {intro && <p className={`max-w-md text-[0.95rem] leading-relaxed lg:justify-self-end ${dark ? 'text-sand/70' : 'text-charcoal/70'}`}>{intro}</p>}
    </div>
  )
}

/* ───────────────────────── Trust strip ───────────────────────── */

const trustItems = ['Arusha Based & Locally Owned', 'Certified Kilimanjaro Guides', 'Custom 4x4 Land Cruisers', 'TATO Licensed Operator', 'Private Vehicle on Every Safari', 'Flying Doctors Cover Included', '24/7 Support in Tanzania']

export function TrustStrip() {
  return (
    <section id="trust" aria-label="Why travellers choose Jerry Africa" className="relative overflow-hidden bg-acacia-900 pb-14 text-sand">
      <div className="relative flex overflow-hidden border-y border-white/10 bg-amber py-3.5 text-charcoal" aria-hidden="true">
        <div className="marquee flex shrink-0 gap-10 pr-10 whitespace-nowrap">
          {[...trustItems, ...trustItems].map((t, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-sm font-bold uppercase">
              {t}
              <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 fill-charcoal">
                <path d="M5 0l1.4 3.6L10 5 6.4 6.4 5 10 3.6 6.4 0 5l3.6-1.4z" />
              </svg>
            </span>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {trustItems.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="mx-auto mt-14 grid max-w-[92rem] items-center gap-10 px-5 sm:px-8 md:grid-cols-[auto_1fr]">
        <div className="flex justify-center gap-4 sm:gap-6">
          <Stamp id="st-1" text="ARUSHA BASED • LOCALLY OWNED •" center="acacia" className="reveal h-28 w-28 -rotate-6 sm:h-32 sm:w-32" />
          <Stamp id="st-2" text="CERTIFIED KILIMANJARO GUIDES •" center="peak" color="#F2B45A" className="reveal h-28 w-28 rotate-3 sm:h-32 sm:w-32" />
          <Stamp id="st-3" text="CUSTOM 4X4 LAND CRUISERS • " center="cruiser" color="#B45309" className="reveal h-28 w-28 -rotate-2 sm:h-32 sm:w-32" />
        </div>
        <p className="reveal font-display max-w-2xl text-xl leading-snug font-semibold text-sand/90 sm:text-2xl md:justify-self-end">
          We aren’t a booking desk in another country. Our guides, cooks, mechanics and planners live in Arusha — <span className="text-amber-300">the wild is our backyard</span>, and every shilling stays in Tanzania.
        </p>
      </div>
    </section>
  )
}

/* ───────────────────────── Safari tours ───────────────────────── */

const filters: ('All' | TourStyle)[] = ['All', 'Private Safari', 'Luxury Lodge', 'Budget Camping']

export function Safaris() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = tours.filter((t) => filter === 'All' || t.style === filter)

  return (
    <section id="safaris" aria-labelledby="safaris-heading" className="topo-light edge-top relative bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <SectionHeading
          id="safaris-heading"
          eyebrow="Safari Tours"
          title={
            <>
              Big Five safaris,
              <br />
              <span className="text-terracotta">your way</span>
            </>
          }
          intro="Every safari is private, every itinerary is a starting point. Pick a style, then tell us what you dream of seeing — we’ll re-route the Land Cruiser around it."
        />

        <div className="reveal mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter safaris by style">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-xs font-bold tracking-wide transition ${filter === f ? 'border-acacia bg-acacia text-sand' : 'border-acacia/25 text-acacia hover:border-acacia'}`}
            >
              {f}
              <span className="ml-2 opacity-60">{f === 'All' ? tours.length : tours.filter((t) => t.style === f).length}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-12" role="tabpanel">
          {list.map((t, i) => {
            const feature = i === 0 && list.length > 1
            return (
              <article
                key={t.id}
                className={`reveal group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-charcoal text-sand shadow-[0_30px_60px_-35px_rgba(28,25,23,0.8)] ${
                  feature ? 'md:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-[40rem]' : list.length === 1 ? 'lg:col-span-12' : 'lg:col-span-5'
                }`}
                style={{ ['--d' as string]: `${i * 90}ms` }}
              >
                <img
                  src={img(t.image, feature ? 1200 : 800)}
                  srcSet={srcSet(t.image, [600, 900, 1200])}
                  sizes={feature ? '(min-width:1024px) 58vw, 100vw' : '(min-width:1024px) 40vw, 100vw'}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-[1.4s] group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
                <div className="absolute top-5 left-5 flex gap-2">
                  <span className="rounded-full bg-sand/90 px-3 py-1 text-[0.65rem] font-bold tracking-wider text-acacia uppercase">{t.style}</span>
                  <span className="rounded-full bg-amber px-3 py-1 text-[0.65rem] font-bold tracking-wider text-charcoal uppercase">{t.days} days</span>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="font-brush text-xl text-amber-300">{t.kicker}</p>
                  <h3 className={`font-display font-bold uppercase ${feature ? 'text-4xl sm:text-5xl' : 'text-3xl'} leading-none`}>{t.name}</h3>
                  {feature && <p className="mt-3 max-w-lg text-sm leading-relaxed text-sand/80">{t.summary}</p>}
                  <p className="mt-3 text-xs text-sand/70">{t.parks.join(' → ')}</p>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5">
                    <p>
                      <span className="block text-[0.65rem] tracking-[0.2em] text-sand/55 uppercase">From, per person</span>
                      <span className="font-display text-2xl font-bold">{formatUSD(t.priceFrom)}</span>
                    </p>
                    <div className="flex gap-2">
                      <Link to="/tours/$tourId" params={{ tourId: t.id }} className="btn-ghost !px-4 !py-2.5 text-sand">
                        Itinerary
                      </Link>
                      <button type="button" className="btn-amber !px-4 !py-2.5" onClick={() => planTrip({ destination: 'Serengeti', tourType: t.style, days: t.days, tour: t.name })}>
                        Plan this <Arrow className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Kilimanjaro ───────────────────────── */

function ElevationProfile({ profile }: { profile: number[] }) {
  const W = 560
  const H = 220
  const pad = { l: 44, r: 16, t: 24, b: 30 }
  const max = 6000
  const min = 1000
  const x = (i: number) => pad.l + (i / (profile.length - 1)) * (W - pad.l - pad.r)
  const y = (m: number) => pad.t + (1 - (m - min) / (max - min)) * (H - pad.t - pad.b)
  const line = profile.map((m, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(m).toFixed(1)}`).join(' ')
  const area = `${line} L${x(profile.length - 1)} ${H - pad.b} L${x(0)} ${H - pad.b} Z`
  const peak = profile.indexOf(Math.max(...profile))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Elevation profile: starts at ${profile[0]} m, summits Uhuru Peak at 5,895 m on day ${peak + 1}, finishes at ${profile[profile.length - 1]} m`}>
      <defs>
        <linearGradient id="elev" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#D97706" stopOpacity="0.55" />
          <stop offset="1" stopColor="#D97706" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[2000, 3000, 4000, 5000, 6000].map((m) => (
        <g key={m}>
          <line x1={pad.l} x2={W - pad.r} y1={y(m)} y2={y(m)} stroke="#F7F2E8" strokeOpacity="0.1" />
          <text x={pad.l - 8} y={y(m) + 3} textAnchor="end" fontSize="10" fill="#F7F2E8" fillOpacity="0.5">
            {m / 1000}k
          </text>
        </g>
      ))}
      <path d={area} fill="url(#elev)" />
      <path d={line} fill="none" stroke="#F2B45A" strokeWidth="2.5" strokeLinejoin="round" />
      {profile.map((m, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(m)} r={i === peak ? 5.5 : 3.5} fill={i === peak ? '#D97706' : '#1E3524'} stroke="#F2B45A" strokeWidth="2" />
          <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="10" fill="#F7F2E8" fillOpacity="0.55">
            D{i + 1}
          </text>
        </g>
      ))}
      <text x={x(peak)} y={y(profile[peak]) - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill="#F7F2E8">
        Uhuru 5,895 m
      </text>
    </svg>
  )
}

function Dots({ n, label }: { n: number; label: string }) {
  return (
    <span className="flex gap-1" aria-label={`${label}: ${n} of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`h-2 w-5 rounded-full ${i < n ? 'bg-amber' : 'bg-white/15'}`} />
      ))}
    </span>
  )
}

export function Kilimanjaro() {
  const [routeId, setRouteId] = useState(climbRoutes[1].id)
  const route = climbRoutes.find((r) => r.id === routeId) ?? climbRoutes[0]

  return (
    <section id="kilimanjaro" aria-labelledby="kili-heading" className="topo relative overflow-hidden bg-acacia py-24 text-sand sm:py-32">
      <CompassRose className="pointer-events-none absolute -top-24 -right-24 h-[30rem] w-[30rem] text-sand/[0.06]" />
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <SectionHeading
          dark
          id="kili-heading"
          eyebrow="Mount Kilimanjaro • 5,895 m"
          title={
            <>
              Stand on the
              <br />
              <span className="text-amber">roof of Africa</span>
            </>
          }
          intro="Our KINAPA-certified mountain guides have led over 1,400 summit attempts. Fair-wage porters, private toilet tents, twice-daily oxygen checks and emergency oxygen on every climb."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal relative min-h-[22rem] overflow-hidden rounded-[1.75rem]">
            <img src={img('kilimanjaro.jpg', 1000)} srcSet={srcSet('kilimanjaro.jpg', [600, 1000, 1400])} sizes="(min-width:1024px) 45vw, 100vw" alt="Climbers on a high trail on Kilimanjaro at sunrise with glaciers glowing above the clouds" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-acacia-900/90 via-transparent" />
            <Stamp id="st-kili" text="CERTIFIED KILIMANJARO GUIDES • KINAPA •" center="peak" className="absolute top-5 right-5 h-24 w-24 rotate-6" />
            <div className="absolute bottom-0 p-6 sm:p-8">
              <p className="font-brush text-2xl text-amber-300">“Pole pole” — slowly, slowly.</p>
              <p className="mt-1 max-w-sm text-sm text-sand/80">The mountain’s first rule, and the reason our climbers summit.</p>
            </div>
          </div>

          <div className="reveal rounded-[1.75rem] border border-white/10 bg-acacia-900/60 p-5 backdrop-blur sm:p-8" style={{ ['--d' as string]: '120ms' }}>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Kilimanjaro routes">
              {climbRoutes.map((r) => (
                <button
                  key={r.id}
                  role="tab"
                  aria-selected={r.id === routeId}
                  onClick={() => setRouteId(r.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${r.id === routeId ? 'border-amber bg-amber text-charcoal' : 'border-white/20 text-sand/80 hover:border-white/50'}`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <div role="tabpanel" className="mt-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">Duration</p>
                  <p className="font-display text-3xl font-bold">{route.days} days</p>
                </div>
                <div>
                  <p className="text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">Our success</p>
                  <p className="font-display text-3xl font-bold text-amber-300">{route.success}%</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">Difficulty</p>
                  <Dots n={route.difficulty} label="Difficulty" />
                  <p className="text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">Scenery</p>
                  <Dots n={route.scenery} label="Scenery" />
                </div>
                <div>
                  <p className="text-[0.65rem] tracking-[0.2em] text-sand/50 uppercase">From pp</p>
                  <p className="font-display text-3xl font-bold">{formatUSD(route.priceFrom)}</p>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-charcoal/40 p-3 sm:p-4">
                <ElevationProfile key={route.id} profile={route.profile} />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-md text-sm leading-relaxed text-sand/75">{route.note}</p>
                <button type="button" className="btn-amber" onClick={() => planTrip({ destination: 'Kilimanjaro', tourType: 'Kilimanjaro Climb', days: route.days, tour: `${route.name} route` })}>
                  Plan this climb <Arrow className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Day trips ───────────────────────── */

export function DayTrips() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * (track.current.clientWidth * 0.8), behavior: 'smooth' })

  return (
    <section id="day-trips" aria-labelledby="day-heading" className="relative overflow-hidden bg-sand-200 py-24 sm:py-32">
      <AcaciaTree className="pointer-events-none absolute right-0 bottom-0 w-[34rem] text-acacia/[0.07]" />
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="day-heading"
            eyebrow="Day Trips from Arusha"
            title={
              <>
                One day,
                <br />
                <span className="text-terracotta">wild stories</span>
              </>
            }
          />
          <div className="reveal flex gap-2">
            <button type="button" onClick={() => scroll(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-acacia/30 text-acacia transition hover:bg-acacia hover:text-sand" aria-label="Previous day trips">
              <Arrow className="h-5 w-5 rotate-180" />
            </button>
            <button type="button" onClick={() => scroll(1)} className="grid h-12 w-12 place-items-center rounded-full bg-acacia text-sand transition hover:bg-acacia-700" aria-label="Next day trips">
              <Arrow className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div ref={track} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-92rem)/2+2rem))]">
        {dayTrips.map((d, i) => (
          <article key={d.name} className="reveal group w-[78vw] max-w-[22rem] shrink-0 snap-start overflow-hidden rounded-[1.5rem] bg-sand shadow-[0_20px_40px_-30px_rgba(28,25,23,0.6)]" style={{ ['--d' as string]: `${i * 70}ms` }}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={img(d.image, 700, 525)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute top-4 left-4 rounded-full bg-charcoal/75 px-3 py-1 text-[0.65rem] font-bold tracking-wider text-sand uppercase backdrop-blur">{d.time}</span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl leading-tight font-bold text-acacia">{d.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{d.blurb}</p>
              <div className="mt-5 flex items-center justify-between">
                <p className="font-display text-lg font-bold text-terracotta">
                  {formatUSD(d.price)} <span className="text-xs font-medium text-charcoal/50">pp</span>
                </p>
                <button type="button" onClick={() => planTrip({ destination: 'Day Trips', tourType: 'Private Safari', days: 1, tour: d.name })} className="inline-flex items-center gap-1.5 text-sm font-bold text-acacia underline-offset-4 hover:underline">
                  Book <Arrow className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Zanzibar ───────────────────────── */

export function Zanzibar() {
  return (
    <section id="zanzibar" aria-labelledby="zanzibar-heading" className="relative overflow-hidden bg-sand py-24 sm:py-32">
      <div className="mx-auto grid max-w-[92rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[1.75rem] sm:aspect-[5/6]">
            <img src={img('zanzibar.jpg', 1000)} srcSet={srcSet('zanzibar.jpg', [600, 1000, 1400])} sizes="(min-width:1024px) 45vw, 100vw" alt="A traditional wooden dhow sailing on turquoise water off a white-sand Zanzibar beach lined with palms" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -right-2 -bottom-6 max-w-[15rem] rotate-2 rounded-2xl bg-acacia p-5 text-sand shadow-2xl sm:-right-8">
            <p className="font-brush text-2xl text-amber-300">Bush to beach</p>
            <p className="mt-1 text-xs leading-relaxed text-sand/80">Arusha → Zanzibar is a 75-minute flight. We book it, and meet you on the other side.</p>
          </div>
        </div>

        <div>
          <SectionHeading
            id="zanzibar-heading"
            eyebrow="Zanzibar Beach Escapes"
            title={
              <>
                Dust off.
                <br />
                <span className="text-terracotta">Dive in.</span>
              </>
            }
          />
          <p className="reveal mt-6 max-w-lg leading-relaxed text-charcoal/70">
            After the dust of the Serengeti or the cold of Uhuru Peak, there is nothing better than the Indian Ocean. Spice farms, Stone Town’s carved doors, dhow sunsets and the softest sand in East Africa.
          </p>
          <div className="mt-8 space-y-4">
            {zanzibarPackages.map((p, i) => (
              <article key={p.name} className="reveal group grid gap-4 rounded-2xl border border-acacia/15 bg-white/60 p-5 transition hover:border-amber hover:bg-white sm:grid-cols-[1fr_auto] sm:items-center" style={{ ['--d' as string]: `${i * 80}ms` }}>
                <div>
                  <h3 className="font-display text-xl font-bold text-acacia">
                    {p.name} <span className="ml-1 text-sm font-semibold text-terracotta">· {p.nights} nights</span>
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-charcoal/70">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-amber" /> {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
                  <p className="font-display text-xl font-bold">{formatUSD(p.price)}</p>
                  <button type="button" onClick={() => planTrip({ destination: 'Zanzibar', tourType: p.name.includes('Safari') ? 'Private Safari' : 'Luxury Lodge', days: p.nights + 1, tour: p.name })} className="btn-amber !px-4 !py-2">
                    Plan it
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
