import { useEffect, useRef, useState, type FormEvent } from 'react'
import { forms, site, whatsappLink } from '../data/site'
import { formatUSD } from '../data/tours'
import { destinations, estimate, onPlanTrip, tourTypes, type Destination, type PlanPreset, type TourType } from '../lib/plan'
import { submitNetlifyForm } from '../lib/submitForm'
import { Arrow, Check, WhatsAppIcon } from './Graphics'

type Status = 'idle' | 'pending' | 'error' | 'success'

const typeIcons: Record<TourType, string> = {
  'Private Safari': 'M3 16v-5l3-4h12l3 4v5zM7 7V5h10v2M6.5 17.5a1.5 1.5 0 1 0 0 .01M17.5 17.5a1.5 1.5 0 1 0 0 .01',
  'Luxury Lodge': 'M3 20 12 5l9 15zM12 5v15M8 20l4-6 4 6',
  'Budget Camping': 'M2 20h20M5 20 12 6l7 14M12 6l-2-3M12 6l2-3M10 20l2-5 2 5',
  'Kilimanjaro Climb': 'M2 20 9 8l3 4 3-6 7 14zM7.5 11l1.5-3 1.5 2',
}

function Stepper({ label, name, value, min, max, onChange, disabled }: { label: string; name: string; value: number; min: number; max: number; onChange: (n: number) => void; disabled?: boolean }) {
  return (
    <div>
      <span className="field-label text-sand/60" id={`${name}-label`}>
        {label}
      </span>
      <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/8 p-1" role="group" aria-labelledby={`${name}-label`}>
        <button type="button" disabled={disabled || value <= min} onClick={() => onChange(value - 1)} className="grid h-9 w-9 place-items-center rounded-lg text-lg text-sand transition hover:bg-white/10 disabled:opacity-30" aria-label={`Fewer ${label.toLowerCase()}`}>
          −
        </button>
        <output className="font-display text-lg font-bold text-sand" aria-live="polite">
          {value}
        </output>
        <input type="hidden" name={name} value={value} />
        <button type="button" disabled={disabled || value >= max} onClick={() => onChange(value + 1)} className="grid h-9 w-9 place-items-center rounded-lg text-lg text-sand transition hover:bg-white/10 disabled:opacity-30" aria-label={`More ${label.toLowerCase()}`}>
          +
        </button>
      </div>
    </div>
  )
}

export function PlannerForm({ preset, compact = false }: { preset?: PlanPreset; compact?: boolean }) {
  const [destination, setDestination] = useState<Destination>(preset?.destination ?? 'Serengeti')
  const [tourType, setTourType] = useState<TourType>(preset?.tourType ?? 'Private Safari')
  const [days, setDays] = useState(preset?.days ?? 6)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [tour, setTour] = useState(preset?.tour ?? '')
  const [step, setStep] = useState<1 | 2>(1)
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')
  const submitting = useRef(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(
    () =>
      onPlanTrip((p) => {
        if (submitting.current) return
        if (p.destination) setDestination(p.destination)
        if (p.tourType) setTourType(p.tourType)
        if (p.days) setDays(p.days)
        setTour(p.tour ?? '')
        setStep(1)
        setStatus('idle')
      }),
    [],
  )

  useEffect(() => {
    if (destination === 'Kilimanjaro') {
      setTourType('Kilimanjaro Climb')
      setDays((d) => Math.max(d, 6))
    } else if (tourType === 'Kilimanjaro Climb') {
      setTourType('Private Safari')
    }
    if (destination === 'Day Trips') setDays((d) => Math.min(d, 3))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination])

  const est = estimate(destination, tourType, days, adults, children)
  const busy = status === 'pending' || status === 'success'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || status === 'success') return
    const form = event.currentTarget
    const name = String(new FormData(form).get('name') ?? '').trim()
    submitting.current = true
    const request = submitNetlifyForm(forms.planner.endpoint, form)
    setStatus('pending')
    try {
      await request
      setFirstName(name.split(' ')[0] ?? '')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  const summary = `${tour ? `${tour} · ` : ''}${destination} · ${tourType} · ${days} day${days > 1 ? 's' : ''} · ${adults} adult${adults > 1 ? 's' : ''}${children ? ` + ${children} child${children > 1 ? 'ren' : ''}` : ''}`

  if (status === 'success') {
    return (
      <div className="rise relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-acacia-900/80 p-7 text-sand shadow-2xl backdrop-blur-xl sm:p-9" role="status">
        <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-amber text-charcoal">
          <Check className="h-7 w-7" />
        </div>
        <p className="font-brush text-2xl text-amber-300">Asante sana{firstName ? `, ${firstName}` : ''}!</p>
        <h3 className="font-display mt-1 text-3xl font-bold">Your trip request is with our Arusha team.</h3>
        <p className="mt-3 text-sm leading-relaxed text-sand/75">
          A Jerry Africa planner will send a tailored itinerary and final price, usually within 4 working hours. No payment has been taken.
        </p>
        <p className="mt-4 rounded-xl bg-white/8 px-4 py-3 text-xs text-sand/80">{summary}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappLink(`Jambo! I just sent a trip request: ${summary}`)} target="_blank" rel="noopener noreferrer" className="btn-amber">
            <WhatsAppIcon className="h-4 w-4" /> Fast-track on WhatsApp
          </a>
          <button type="button" className="btn-ghost text-sand" onClick={() => { setStatus('idle'); setStep(1) }}>
            Plan another trip
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      id={compact ? undefined : 'plan'}
      name={forms.planner.name}
      method="POST"
      action={forms.planner.endpoint}
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      aria-busy={status === 'pending'}
      aria-label="Safari booking planner"
      className="relative rounded-[1.75rem] border border-white/15 bg-acacia-900/70 p-5 text-sand shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-7"
    >
      <input type="hidden" name="form-name" value={forms.planner.name} />
      <input type="hidden" name="subject" value={`Trip request: ${summary}`} />
      <input type="hidden" name="tour" value={tour} />
      <input type="hidden" name="estimate" value={`${formatUSD(est.perAdult)} per adult / ${formatUSD(est.total)} total (indicative)`} />
      <p hidden>
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow text-amber-300">
            <span className="h-px w-6 bg-amber" /> Booking planner
          </p>
          <h2 className="font-display mt-1.5 text-2xl leading-tight font-bold">{step === 1 ? 'Design your adventure' : 'Where should we send it?'}</h2>
        </div>
        <ol className="flex items-center gap-1.5 text-[0.65rem] font-bold" aria-label={`Step ${step} of 2`}>
          {[1, 2].map((n) => (
            <li key={n} className={`grid h-7 w-7 place-items-center rounded-full border transition ${step >= n ? 'border-amber bg-amber text-charcoal' : 'border-white/25 text-sand/50'}`}>
              {n}
            </li>
          ))}
        </ol>
      </div>

      {tour && (
        <p className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-amber/40 bg-amber/10 px-3.5 py-2.5 text-xs">
          <span>
            Selected: <strong className="text-amber-300">{tour}</strong>
          </span>
          <button type="button" onClick={() => setTour('')} className="text-sand/60 underline hover:text-sand" disabled={busy}>
            clear
          </button>
        </p>
      )}

      <fieldset disabled={busy} className="space-y-4" hidden={step !== 1}>
        <legend className="sr-only">Trip details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${compact ? 'c' : 'h'}-destination`} className="field-label text-sand/60">
              Destination
            </label>
            <select id={`${compact ? 'c' : 'h'}-destination`} name="destination" value={destination} onChange={(e) => setDestination(e.target.value as Destination)} className="field field-dark">
              {destinations.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${compact ? 'c' : 'h'}-date`} className="field-label text-sand/60">
              Travel month
            </label>
            <input id={`${compact ? 'c' : 'h'}-date`} type="month" name="travel-date" className="field field-dark [color-scheme:dark]" />
          </div>
        </div>

        <div role="radiogroup" aria-label="Tour type">
          <span className="field-label text-sand/60">Tour type</span>
          <input type="hidden" name="tour-type" value={tourType} />
          <div className="grid grid-cols-2 gap-2">
            {tourTypes.map((t) => {
              const active = t === tourType
              const blocked = (t === 'Kilimanjaro Climb') !== (destination === 'Kilimanjaro')
              return (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={blocked}
                  onClick={() => setTourType(t)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-30 ${
                    active ? 'border-amber bg-amber/15 text-sand shadow-[inset_0_0_0_1px_var(--color-amber)]' : 'border-white/12 bg-white/5 text-sand/80 hover:border-white/30'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 ${active ? 'text-amber' : 'text-sand/50'}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={typeIcons[t]} />
                  </svg>
                  {t}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor={`${compact ? 'c' : 'h'}-days`} className="field-label text-sand/60">
              Duration
            </label>
            <span className="font-display text-sm font-bold text-amber-300">
              {days} day{days > 1 ? 's' : ''}
            </span>
          </div>
          <input
            id={`${compact ? 'c' : 'h'}-days`}
            type="range"
            name="duration-days"
            min={destination === 'Kilimanjaro' ? 5 : 1}
            max={destination === 'Day Trips' ? 3 : 21}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-amber"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Stepper label="Adults" name="adults" value={adults} min={1} max={16} onChange={setAdults} disabled={busy} />
          <Stepper label="Children" name="children" value={children} min={0} max={10} onChange={setChildren} disabled={busy} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-amber/40 bg-charcoal/30 px-4 py-3">
          <div>
            <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-sand/55 uppercase">Indicative from</p>
            <p className="font-display text-2xl font-bold text-amber-300">
              {formatUSD(est.perAdult)} <span className="text-xs font-medium text-sand/60">per adult</span>
            </p>
          </div>
          <p className="text-right text-xs text-sand/60">
            Group total ≈ <strong className="text-sand">{formatUSD(est.total)}</strong>
            <br />
            Final price confirmed by your planner
          </p>
        </div>

        <button
          type="button"
          className="btn-amber w-full !py-3.5 text-base"
          onClick={() => {
            setStep(2)
            requestAnimationFrame(() => nameRef.current?.focus())
          }}
        >
          Get My Free Itinerary <Arrow className="h-4 w-4" />
        </button>
      </fieldset>

      <fieldset disabled={busy} className="space-y-4" hidden={step !== 2}>
        <legend className="sr-only">Your contact details</legend>
        <p className="rounded-xl bg-white/8 px-4 py-3 text-xs leading-relaxed text-sand/80">{summary}</p>
        <div>
          <label htmlFor={`${compact ? 'c' : 'h'}-name`} className="field-label text-sand/60">
            Full name
          </label>
          <input ref={nameRef} id={`${compact ? 'c' : 'h'}-name`} name="name" autoComplete="name" required maxLength={100} className="field field-dark" placeholder="e.g. Amara Okafor" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${compact ? 'c' : 'h'}-email`} className="field-label text-sand/60">
              Email
            </label>
            <input id={`${compact ? 'c' : 'h'}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className="field field-dark" placeholder="you@email.com" />
          </div>
          <div>
            <label htmlFor={`${compact ? 'c' : 'h'}-wa`} className="field-label text-sand/60">
              WhatsApp <span className="normal-case tracking-normal text-sand/40">(optional)</span>
            </label>
            <input id={`${compact ? 'c' : 'h'}-wa`} name="whatsapp" type="tel" autoComplete="tel" maxLength={30} className="field field-dark" placeholder="+44 7700 900123" />
          </div>
        </div>
        <div>
          <label htmlFor={`${compact ? 'c' : 'h'}-notes`} className="field-label text-sand/60">
            Anything we should know? <span className="normal-case tracking-normal text-sand/40">(optional)</span>
          </label>
          <textarea id={`${compact ? 'c' : 'h'}-notes`} name="notes" rows={3} maxLength={2000} className="field field-dark" placeholder="Honeymoon, photography focus, dietary needs, must-see animals…" />
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setStep(1)} className="btn-ghost text-sand">
            Back
          </button>
          <button type="submit" className="btn-amber flex-1 !py-3.5 text-base">
            {status === 'pending' ? 'Sending…' : 'Send My Trip Request'}
          </button>
        </div>
        <p className="text-center text-[0.7rem] text-sand/50">Free, no-obligation quote · reply within 4 working hours · {site.hours}</p>
      </fieldset>

      <p role="status" className="sr-only">
        {status === 'pending' ? 'Sending your trip request…' : ''}
      </p>
      {status === 'error' && (
        <p role="alert" className="mt-4 rounded-xl border border-terracotta/60 bg-terracotta/20 px-4 py-3 text-xs text-sand">
          We couldn’t confirm your request — your details are still here, so please try again, or message us on{' '}
          <a className="font-bold underline" href={whatsappLink(`Jambo! I'd like a quote: ${summary}`)} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  )
}
