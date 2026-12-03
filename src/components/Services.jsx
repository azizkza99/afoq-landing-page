import { media } from '../content'
import OptimizedVideo from './OptimizedVideo'
import SectionHeading from './SectionHeading'

export default function Services({ copy }) {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="services-title"
          eyebrow={copy.services.eyebrow}
          title={copy.services.title}
          description={copy.services.description}
        />
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-8">
          {copy.services.items.map((item, index) => {
            const itemMedia = media[item.mediaKey]
            return (
              <article key={item.title} className={`group ${index === 1 ? 'md:mt-24' : ''}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <div className="media-fallback absolute inset-0" aria-hidden="true" />
                  <OptimizedVideo
                    src={itemMedia.video}
                    poster={itemMedia.poster}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-6 text-sm text-ember">{item.tag}</p>
                <h3 className="mt-2 text-2xl font-semibold text-sand">{item.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-sand-dim">{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
