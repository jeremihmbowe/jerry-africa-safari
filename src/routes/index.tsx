import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../components/Hero'
import { DayTrips, Kilimanjaro, Safaris, TrustStrip, Zanzibar } from '../components/SafariSections'
import { AboutArusha, Contact, Fleet, Journal, Testimonials } from '../components/MoreSections'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Safaris />
      <Kilimanjaro />
      <DayTrips />
      <Zanzibar />
      <Fleet />
      <AboutArusha />
      <Testimonials />
      <Journal />
      <Contact />
    </>
  )
}
