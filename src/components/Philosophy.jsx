import { media } from '../content'
import OptimizedVideo from './OptimizedVideo'

export default function Philosophy({ copy }) {
  return (
    <section aria-labelledby="philosophy-title" className="bg-dusk-raised px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-sm text-ember">{copy.philosophy.eyebrow}</p>
          <h2 id="philosophy-title" className="mt-4 text-4xl font-semibold leading-tight text-sand sm:text-6xl">
            {copy.philosophy.title}
          </h2>
          <p className="mt-6 text-base leading-8 text-sand-dim">{copy.philosophy.description}</p>
          <div className="mt-10 grid gap-8 border-t border-horizon pt-8 sm:grid-cols-2">
            {copy.philosophy.blocks.map((block) => (
              <article key={block.title}>
                <h3 className="font-semibold text-sand">{block.title}</h3>
                <p className="mt-2 text-sm leading-7 text-sand-dim">{block.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-md sm:aspect-[4/3] lg:aspect-[4/5]">
          <div className="media-fallback absolute inset-0" aria-hidden="true" />
          <OptimizedVideo
            src={media.vision.video}
            poster={media.vision.poster}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
