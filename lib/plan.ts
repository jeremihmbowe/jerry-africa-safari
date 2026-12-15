export const destinations = ['Serengeti', 'Ngorongoro', 'Tarangire', 'Kilimanjaro', 'Zanzibar', 'Day Trips'] as const
export const tourTypes = ['Private Safari', 'Luxury Lodge', 'Budget Camping', 'Kilimanjaro Climb'] as const

export type Destination = (typeof destinations)[number]
export type TourType = (typeof tourTypes)[number]

export type PlanPreset = {
  destination?: Destination
  tourType?: TourType
  days?: number
  tour?: string
}

const PLAN_EVENT = 'jerry:plan'

/** Prefill the hero planner from anywhere on the page and scroll to it. */
export function planTrip(preset: PlanPreset) {
  window.dispatchEvent(new CustomEvent<PlanPreset>(PLAN_EVENT, { detail: preset }))
  document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

export function onPlanTrip(handler: (preset: PlanPreset) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<PlanPreset>).detail)
  window.addEventListener(PLAN_EVENT, listener)
  return () => window.removeEventListener(PLAN_EVENT, listener)
}

const dailyRate: Record<TourType, number> = {
  'Budget Camping': 251,
  'Private Safari': 382,
  'Luxury Lodge': 788,
  'Kilimanjaro Climb': 372,
}

const destinationFactor: Record<Destination, number> = {
  Serengeti: 1.08,
  Ngorongoro: 1.04,
  Tarangire: 0.93,
  Kilimanjaro: 1,
  Zanzibar: 0.62,
  'Day Trips': 0.78,
}

/** Indicative per-person estimate in USD. Final pricing is confirmed by a planner. */
export function estimate(destination: Destination, tourType: TourType, days: number, adults: number, children: number) {
  const base = dailyRate[tourType] * destinationFactor[destination] * days
  const groupDiscount = adults + children >= 4 ? 0.88 : adults + children === 1 ? 1.18 : 1
  const perAdult = Math.round((base * groupDiscount) / 5) * 5
  const total = perAdult * adults + Math.round(perAdult * 0.7) * children
  return { perAdult, total }
}
