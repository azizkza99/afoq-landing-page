import BrandMark from './BrandMark'

export default function Footer({ copy }) {
  return (
    <footer className="border-t border-horizon bg-dusk-deep px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5 rounded-md text-lg font-semibold text-sand">
            <BrandMark />
            {copy.brand}
          </a>
          <p className="mt-3 max-w-sm text-sm leading-7 text-sand-dim">{copy.footer.description}</p>
        </div>
        <div className="md:text-end">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-sand/80 md:justify-end">
            {copy.footer.trust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-sand-dim" dir="ltr">{copy.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
