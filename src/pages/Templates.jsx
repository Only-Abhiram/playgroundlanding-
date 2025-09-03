const templates = [
  { name: "Logo Kit", hint: "Branding" },
  { name: "Pitch Deck", hint: "Slides" },
  { name: "Resume Pro", hint: "Career" },
  { name: "Poster XL", hint: "Promo" },
  { name: "Portfolio Grid", hint: "Showcase" },
  { name: "Social Pack", hint: "Marketing" },
  { name: "Invoice Simple", hint: "Finance" },
  { name: "Flyer Bold", hint: "Events" },
  { name: "Brochure Fold", hint: "Print" },
  { name: "YT Thumbnail", hint: "Video" },
]

export default function Templates() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-6">
        <h2 className="text-pretty text-2xl font-bold text-gray-900">Templates</h2>
        <p className="mt-1 text-sm text-gray-600">Choose a template and start customizing.</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {templates.map((t) => (
          <article
            key={t.name}
            className="group rounded-xl border border-gray-200 p-4 transition-colors hover:border-blue-600"
          >
            <div className="mb-3 aspect-video w-full rounded-lg bg-gray-100" aria-hidden="true"></div>
            <h3 className="text-base font-semibold text-gray-900">{t.name}</h3>
            <p className="text-sm text-gray-600">{t.hint}</p>
            <button className="mt-3 inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700">
              Use template
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
