export default function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <div className="grid gap-5 border-t border-horizon pt-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <p className="text-sm text-ember">{eyebrow}</p>
      <div>
        <h2 id={id} className="text-balance text-3xl font-semibold leading-[1.35] text-sand sm:text-[2.6rem] sm:leading-[1.3]">
          {title}
        </h2>
        {description ? <p className="mt-5 max-w-2xl text-base leading-8 text-sand-dim">{description}</p> : null}
      </div>
    </div>
  )
}
