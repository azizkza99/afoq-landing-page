import { media } from '../content'
import OptimizedVideo from './OptimizedVideo'
import SectionHeading from './SectionHeading'

export default function Showcase({ copy }) {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="work-title"
          eyebrow={copy.showcase.eyebrow}
          title={copy.showcase.title}
          description={copy.showcase.description}
        />
        <figure className="mt-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md sm:aspect-[21/9]">
            <div className="media-fallback absolute inset-0" aria-hidden="true" />
            <OptimizedVideo
              src={media.featured.video}
              poster={media.featured.poster}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-4 flex items-center gap-3 text-sm text-sand-dim">
            <span className="h-px w-8 bg-ember" aria-hidden="true" />
            {copy.showcase.badge}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
