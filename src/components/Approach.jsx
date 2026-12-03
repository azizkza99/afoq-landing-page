import SectionHeading from './SectionHeading'

export default function Approach({ copy }) {
  return (
    <section id="approach" aria-labelledby="approach-title" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="approach-title"
          eyebrow={copy.approach.eyebrow}
          title={copy.approach.title}
          description={copy.approach.description}
        />

        {/* The three stages are a real sequence, laid out as points along one line. */}
        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <span className="absolute inset-x-0 top-[0.4rem] hidden h-px bg-horizon md:block" aria-hidden="true" />
          {copy.approach.steps.map((step, index) => (
            <li key={step.number} className="relative ps-7 md:ps-0">
              <span
                className={`absolute start-0 top-0 h-3.5 w-3.5 rounded-full border-2 md:relative md:block ${
                  index === copy.approach.steps.length - 1 ? 'border-ember bg-ember' : 'border-ember bg-dusk'
                }`}
                aria-hidden="true"
              />
              <p className="text-sm tabular-nums text-sand-dim md:mt-6">{step.number}</p>
              <h3 className="mt-2 text-xl font-semibold text-sand">{step.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-sand-dim">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
