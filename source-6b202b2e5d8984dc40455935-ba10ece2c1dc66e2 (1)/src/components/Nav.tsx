import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { navLinks, site, whatsappLink } from '../data/site'
import { Logo, WhatsAppIcon } from './Graphics'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-white/10 bg-acacia-900/75 py-2.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150'
          : 'bg-gradient-to-b from-charcoal/60 to-transparent py-4'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-[92rem] items-center gap-6 px-5 sm:px-8">
        <Link to="/" aria-label={`${site.brand} home`} className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <ul className="ml-auto hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={`/${l.href}`}
                className="group relative rounded-full px-3 py-2 text-[0.8rem] font-semibold text-sand/85 transition hover:text-sand"
              >
                {l.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded bg-amber transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 xl:ml-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/5 py-2 pr-3.5 pl-2 text-xs font-bold text-sand transition hover:border-[#25D366] hover:bg-[#25D366]/15 sm:inline-flex"
            aria-label={`WhatsApp ${site.whatsappDisplay}`}
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-charcoal">
              <WhatsAppIcon className="h-4 w-4" />
            </span>
            <span className="hidden 2xl:inline">{site.whatsappDisplay}</span>
            <span className="2xl:hidden">WhatsApp</span>
          </a>
          <a href="/#plan" className="btn-amber hidden !px-5 !py-2.5 md:inline-flex">
            Book Your Adventure
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-sand xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute top-1.5 left-0 h-0.5 w-5 bg-current transition ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="topo h-[calc(100dvh-4rem)] overflow-y-auto px-5 pt-6 pb-10 xl:hidden"
      >
        <ul className="space-y-1">
          {navLinks.map((l, i) => (
            <li key={l.href} className="rise" style={{ ['--d' as string]: `${i * 40}ms` }}>
              <a
                href={`/${l.href}`}
                onClick={() => setOpen(false)}
                className="font-display flex items-center justify-between border-b border-white/10 py-4 text-2xl font-bold text-sand"
              >
                {l.label}
                <span className="text-sm text-amber">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <a href="/#plan" onClick={() => setOpen(false)} className="btn-amber">
            Book Your Adventure
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sand">
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> {site.whatsappDisplay}
          </a>
        </div>
      </div>
    </header>
  )
}
