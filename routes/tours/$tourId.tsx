import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { formatUSD, tours } from '../../data/tours'
import { img, srcSet } from '../../lib/img'
import { Arrow, Check, Stamp } from '../../components/Graphics'
import { PlannerForm } from '../../components/PlannerForm'
import type { Destination } from '../../lib/plan'

export const Route = createFileRoute('/tours/$tourId')({
  loader: ({ params }) => {
    const tour = tours.find((t) => t.id === params.tourId)
    if (!tour) throw notFound()
    return { tour }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.tour.name} · ${loaderData.tour.days}-day safari · Jerry Africa` },
          { name: 'description', content: loaderData.tour.summary },
          { property: 'og:title', content: `${loaderData.tour.name} · Jerry Africa` },
          { property: 'og:description', content: loaderData.tour.summary },
        ]
      : [],
  }),
  component: TourPage,
})

function TourPage() {
  const { tour } = Route.useLoaderData()
  const destination: Destination = tour.parks.some((p) => p.includes('Serengeti')) ? 'Serengeti' : 'Ngorongoro'
  const others = tours.filter((t) => t.id !== tour.id).slice(0, 3)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-acacia-900 text-sand">
        <img src={img(tour.image, 1600)} srcSet={srcSet(tour.image, [800, 1200, 1600])} sizes="100vw" alt="" className="slowzoom absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-acacia-900 via-charcoal/50 to-charcoal/30" />
        <div className="mx-auto max-w-[92rem] px-5 pt-36 pb-20 sm:px-8 lg:pt-44">
          <Link to="/" hash="safaris" className="rise inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-sand/70 uppercase hover:text-amber-300">
            <Arrow className="h-4 w-4 rotate-180" /> All safari tours
          </Link>
          <p className="font-brush rise mt-6 text-2xl text-amber-300" style={{ ['--d' as string]: '100ms' }}>
            {tour.kicker}
          </p>
          <h1 className="font-display rise max-w-4xl text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[0.9] font-extrabold uppercase" style={{ ['--d' as string]: '200ms' }}>
            {tour.name}
          </h1>
          <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-sand/85" style={{ ['--d' as string]: '320ms' }}>
            {tour.summary}
          </p>
          <dl className="rise mt-10 flex flex-wrap gap-x-10 gap-y-4" style={{ ['--d' as string]: '440ms' }}>
            {[
              ['Duration', `${tour.days} days`],
              ['Style', tour.style],
              ['From, per person', formatUSD(tour.priceFrom)],
              ['Parks', tour.parks.length.toString()],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.65rem] tracking-[0.2em] text-sand/55 uppercase">{k}</dt>
                <dd className="font-display mt-1 text-2xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="topo-light bg-sand py-20 sm:py-24">
        <div className="mx-auto grid max-w-[92rem] gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display reveal text-4xl font-extrabold text-acacia uppercase">Day by day</h2>
            <ol className="relative mt-10 space-y-8 border-l-2 border-dashed border-amber/50 pl-8">
              {tour.itinerary.map((d, i) => (
                <li key={d.day} className="reveal relative" style={{ ['--d' as string]: `${i * 60}ms` }}>
                  <span className="absolute top-1 -left-[2.6rem] grid h-5 w-5 place-items-center rounded-full border-4 border-sand bg-amber" />
                  <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">{d.day}</p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-acacia">{d.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-charcoal/70">{d.detail}</p>
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              <div className="reveal rounded-[1.5rem] bg-acacia p-6 text-sand">
                <h3 className="font-display text-xl font-bold">Highlights</h3>
                <ul className="mt-4 space-y-3 text-sm text-sand/80">
                  {tour.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal rounded-[1.5rem] border border-acacia/15 bg-white/60 p-6">
                <h3 className="font-display text-xl font-bold text-acacia">Included</h3>
                <ul className="mt-4 space-y-3 text-sm text-charcoal/75">
                  {tour.includes.map((h) => (
                    <li key={h} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative">
              <Stamp id="st-tour" text="PRIVATE 4X4 • YOUR OWN GUIDE •" center="cruiser" className="absolute -top-12 -right-2 z-10 h-24 w-24 rotate-12" />
              <PlannerForm compact preset={{ destination, tourType: tour.style, days: tour.days, tour: tour.name }} />
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-sand-200 py-20">
        <div className="mx-auto max-w-[92rem] px-5 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold text-acacia uppercase">More safaris from Arusha</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((t) => (
              <Link key={t.id} to="/tours/$tourId" params={{ tourId: t.id }} className="group overflow-hidden rounded-[1.5rem] bg-sand">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={img(t.image, 640, 400)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold tracking-wider text-terracotta uppercase">
                    {t.days} days · {t.style}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-acacia">{t.name}</h3>
                  <p className="mt-2 text-sm text-charcoal/60">From {formatUSD(t.priceFrom)} pp</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
