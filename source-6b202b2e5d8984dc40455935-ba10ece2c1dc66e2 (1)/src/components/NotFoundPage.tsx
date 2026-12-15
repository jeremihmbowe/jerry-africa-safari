import { Link } from '@tanstack/react-router'
import { CompassRose } from './Graphics'

export function NotFoundPage() {
  return (
    <section className="topo relative grid min-h-[80vh] place-items-center bg-acacia px-5 pt-28 pb-20 text-center text-sand">
      <div>
        <CompassRose className="spin-slow mx-auto h-28 w-28 text-amber" />
        <p className="font-brush mt-6 text-2xl text-amber-300">Off the map…</p>
        <h1 className="font-display mt-2 text-5xl font-extrabold uppercase">This track doesn’t exist</h1>
        <p className="mx-auto mt-4 max-w-md text-sand/70">Even our best guides take a wrong turn sometimes. Let’s get you back to camp.</p>
        <Link to="/" className="btn-amber mt-8">
          Back to Jerry Africa
        </Link>
      </div>
    </section>
  )
}
