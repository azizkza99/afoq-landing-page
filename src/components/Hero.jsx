import { media } from '../content'
import OptimizedVideo from './OptimizedVideo'

export default function Hero({ copy }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <div className="media-fallback absolute inset-0 -z-10" aria-hidden="true" />
      <OptimizedVideo
        src={media.hero.video}
        poster={media.hero.poster}
        priority
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,22,35,.55)_0%,rgba(15,22,35,.15)_38%,rgba(15,22,35,.72)_72%,#0F1623_100%)]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-36 sm:px-8">
        <div className="max-w-4xl">
          <p className="rise-after-horizon text-sm text-ember-soft">{copy.hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="rise-after-horizon mt-5 text-balance text-[2.6rem] font-semibold leading-[1.2] text-sand sm:text-6xl lg:text-[5.25rem] lg:leading-[1.12]"
          >
            {copy.hero.lead} {copy.hero.accent}
          </h1>
          <p className="rise-after-horizon-late mt-6 max-w-2xl text-base leading-8 text-sand/80 sm:text-lg">
            {copy.hero.description}
          </p>
          <div className="rise-after-horizon-late mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#work"
              className="rounded-md bg-ember px-7 py-3.5 text-center text-sm font-semibold text-dusk transition-colors hover:bg-ember-soft"
            >
              {copy.hero.primary}
            </a>
            <a
              href="#brief"
              className="rounded-md border border-sand/30 px-7 py-3.5 text-center text-sm font-medium text-sand backdrop-blur-sm transition-colors hover:border-sand hover:bg-sand/5"
            >
              {copy.hero.secondary}
            </a>
          </div>
          <ul className="rise-after-horizon-late mt-6 flex flex-wrap gap-x-5 gap-y-1 text-xs text-sand/65">
            {copy.hero.trust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* The horizon: a line across the full width, with the concept's facts resting on it. */}
      <div className="relative">
        <div className="horizon-draw absolute inset-x-0 top-0 h-px bg-gradient-to-r from-ember/0 via-ember to-ember/0" aria-hidden="true" />
        <dl className="rise-after-horizon-late mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-5 px-5 py-7 sm:px-8 lg:grid-cols-4">
          {copy.stats.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-sand-dim">{item.label}</dt>
              <dd className="mt-1 text-sm font-medium text-sand">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
