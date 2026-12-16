import { useEffect, useRef, useState } from 'react'
import { img, srcSet } from '../lib/img'
import { site, whatsappLink } from '../data/site'
import { PlannerForm } from './PlannerForm'
import { Stamp, WhatsAppIcon } from './Graphics'

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-acacia-900 text-sand" aria-labelledby="hero-heading">
      {/* Layered background: photo, gradients, contour lines */}
      <div className="absolute inset-0 -z-10">
        <img
          src={img('hero.jpg', 1920)}
          srcSet={srcSet('hero.jpg', [800, 1280, 1920, 2560])}
          sizes="100vw"
          alt="A pop-roof Land Cruiser on golden plains with elephants walking beneath acacia trees and Mount Kilimanjaro on the horizon"
          className="slowzoom h-full w-full object-cover object-[70%_center]"
          fetchPriority="high"
        />
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-acacia-900 via-transparent to-charcoal/40" />
        <div className="topo absolute inset-0 opacity-60 mix-blend-screen" />
      </div>

      <div className="mx-auto grid max-w-[92rem] items-center gap-10 px-5 pt-32 pb-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-36 lg:pb-32">
        <div className="max-w-3xl">
          <p className="eyebrow rise text-amber-300" style={{ ['--d' as string]: '100ms' }}>
            <span className="h-px w-10 bg-amber" /> Based in Arusha • The Safari Capital of East Africa
          </p>
          <h1 id="hero-heading" className="font-display rise mt-6 text-[clamp(2.9rem,7.4vw,6.6rem)] leading-[0.88] font-extrabold uppercase" style={{ ['--d' as string]: '220ms' }}>
            Explore the <span className="text-amber">wild heart</span>
            <br />
            of <span className="brush-underline">Tanzania</span>
          </h1>
          <p className="rise mt-7 max-w-xl text-base leading-relaxed text-sand/85 sm:text-lg" style={{ ['--d' as string]: '380ms' }}>
            Custom Big Five safaris, Kilimanjaro summits, and Zanzibar escapes curated by local Arusha experts who call the wild home.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ ['--d' as string]: '520ms' }}>
            <a href="#safaris" className="btn-amber !px-7 !py-3.5">
              Explore Safari Tours
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sand">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Chat on WhatsApp
            </a>
          </div>

          <dl className="rise mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6" style={{ ['--d' as string]: '660ms' }}>
            {[
              ['3,812', 'guests guided since 2012'],
              ['95.2%', 'Lemosho summit success'],
              ['4.97', 'average guest rating'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-bold text-sand">{n}</dd>
                <dd className="mt-1 text-[0.7rem] leading-snug text-sand/60 uppercase">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise relative" style={{ ['--d' as string]: '420ms' }}>
          <Stamp id="stamp-hero" text="ARUSHA BASED • LOCALLY OWNED • SINCE 2012 •" center="acacia" className="absolute -top-14 -right-3 z-10 hidden h-28 w-28 rotate-12 drop-shadow-lg sm:block" />
          <PlannerForm />
        </div>
      </div>

      <a href="#trust" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-bold tracking-[0.3em] text-sand/60 uppercase md:flex" aria-label="Scroll to learn more">
        Scroll
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-amber to-transparent" />
      </a>
      <span className="sr-only">{site.tagline}</span>
    </section>
  )
}

/**
 * Externally hosted, royalty-free Mixkit clip ("Herd of African elephants walking on the savanna"),
 * served from Mixkit's CDN so it never counts against Netlify deploy size or bandwidth.
 * Phones get the ~2 MB 360p file; larger screens get the 720p file, which streams progressively.
 */
const HERO_VIDEO = {
  small: 'https://assets.mixkit.co/videos/11062/11062-360.mp4',
  large: 'https://assets.mixkit.co/videos/11062/11062-720.mp4',
}

type NetworkInfo = { saveData?: boolean; effectiveType?: string }

/**
 * Full-bleed looping background video layered over the hero photo, which stays as the poster/fallback.
 * The video only mounts in the browser, and is skipped for reduced-motion, Data Saver, or 2G connections.
 * It fades in only once it is actually playing, so when autoplay is blocked (e.g. iOS Low Power Mode)
 * the photo simply remains.
 */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection
    const slow = !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType ?? ''))
    if (reduceMotion || slow) return
    setSrc(window.matchMedia('(min-width: 1024px)').matches ? HERO_VIDEO.large : HERO_VIDEO.small)
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!src || !video) return
    video.muted = true
    const tryPlay = () => video.play().catch(() => undefined)
    tryPlay()
    // Pause while the hero is scrolled out of view to save battery and CPU.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) tryPlay()
      else video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  if (!src) return null

  return (
    <div aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ${playing ? 'opacity-100' : 'opacity-0'}`}>
      <video
        ref={ref}
        src={src}
        poster={img('hero.jpg', 1280)}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className="h-full w-full object-cover object-[60%_center]"
      />
      {/* Extra dark tint so the hero copy keeps strong contrast over moving footage */}
      <div className="absolute inset-0 bg-charcoal/35" />
    </div>
  )
}
