const tools = [
  { name: "Background Remover", desc: "Erase backgrounds in one click." },
  { name: "Color Palette", desc: "Generate harmonious palettes." },
  { name: "Image Resizer", desc: "Resize images without quality loss." },
  { name: "Brand Kit", desc: "Keep your brand assets organized." },
  { name: "Typography Scale", desc: "Set type scales that look great." },
  { name: "Icon Set", desc: "Consistent and crisp icons." },
]

export default function Tools() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-6">
        <h2 className="text-pretty text-2xl font-bold text-gray-900">Tools</h2>
        <p className="mt-1 text-sm text-gray-600">Handy tools to speed up your workflow.</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {tools.map((t) => (
          <article key={t.name} className="rounded-xl border border-gray-200 p-5">
            <div className="mb-3 h-10 w-10 rounded-md bg-cyan-400" aria-hidden="true"></div>
            <h3 className="text-base font-semibold text-gray-900">{t.name}</h3>
            <p className="mt-1 text-sm text-gray-600">{t.desc}</p>
            <button className="mt-3 inline-flex items-center rounded-md border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50">
              Open tool
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
