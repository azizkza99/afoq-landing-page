import { useState } from 'react'
import { CheckCircleIcon } from './Icons'
import SectionHeading from './SectionHeading'

function labelFor(options, value) {
  return options.find((option) => option.value === value)?.label ?? value
}

export default function BriefPlanner({ copy, lang }) {
  const [form, setForm] = useState({
    goal: 'clarity',
    stage: 'idea',
    output: 'direction',
  })
  const [generated, setGenerated] = useState(false)

  const summary = generated
    ? copy.planner.result
        .replace('{goal}', labelFor(copy.planner.goals, form.goal))
        .replace('{stage}', labelFor(copy.planner.stages, form.stage))
        .replace('{output}', labelFor(copy.planner.outputs, form.output))
    : ''

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setGenerated(false)
  }

  const fields = [
    { key: 'goal', label: copy.planner.goal, options: copy.planner.goals },
    { key: 'stage', label: copy.planner.stage, options: copy.planner.stages },
    { key: 'output', label: copy.planner.output, options: copy.planner.outputs },
  ]

  return (
    <section id="brief" aria-labelledby="brief-title" className="scroll-mt-20 bg-dusk-raised px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="brief-title"
          eyebrow={copy.planner.eyebrow}
          title={copy.planner.title}
          description={copy.planner.description}
        />

        <form
          onSubmit={(event) => {
            event.preventDefault()
            setGenerated(true)
          }}
          className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
        >
          <div className="space-y-6">
            {fields.map((field) => (
              <fieldset key={field.key}>
                <legend className="mb-3 text-sm text-sand-dim">{field.label}</legend>
                <div className="flex flex-wrap gap-2">
                  {field.options.map((option) => {
                    const checked = form[field.key] === option.value
                    return (
                      <label
                        key={option.value}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ember ${
                          checked ? 'border-ember bg-ember text-dusk' : 'border-sand/25 text-sand hover:border-sand/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name={field.key}
                          value={option.value}
                          checked={checked}
                          onChange={() => updateField(field.key, option.value)}
                          className="sr-only"
                        />
                        {option.label}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            <button
              type="submit"
              className="w-full rounded-md bg-ember px-6 py-3.5 text-sm font-semibold text-dusk transition-colors hover:bg-ember-soft sm:w-auto"
            >
              {copy.planner.submit}
            </button>
          </div>

          <div aria-live="polite" className="relative min-h-[16rem] overflow-hidden rounded-md border border-horizon bg-dusk p-7 sm:p-9">
            {generated ? (
              <div className="rise-in">
                <div className="flex items-center gap-3 text-ember">
                  <CheckCircleIcon className="shrink-0" size={20} />
                  <h3 className="font-semibold text-sand">{copy.planner.resultTitle}</h3>
                </div>
                <p className="mt-5 text-lg leading-9 text-sand">{summary}</p>
                <button
                  type="button"
                  onClick={() => setGenerated(false)}
                  className="mt-6 rounded text-sm font-medium text-ember-soft underline decoration-ember/40 underline-offset-4 hover:decoration-ember"
                >
                  {copy.planner.reset}
                </button>
              </div>
            ) : (
              <p className="text-sm leading-7 text-sand-dim">
                {lang === 'ar'
                  ? 'سيظهر موجزك هنا. لا يُطلب أو يُرسل أي اسم أو بريد أو معلومة شخصية.'
                  : 'Your brief will appear here. No name, email, or personal information is requested or sent.'}
              </p>
            )}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-ember/0 via-ember/70 to-ember/0" aria-hidden="true" />
          </div>
        </form>
      </div>
    </section>
  )
}
