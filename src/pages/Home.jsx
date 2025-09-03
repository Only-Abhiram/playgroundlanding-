import Hero from "../components/Hero.jsx"

export default function Home() {
  return (
    <div>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <Feature
            title="Ready-made templates"
            desc="Pick from a variety of templates and start customizing instantly."
          />
          <Feature title="Fast & responsive" desc="Built with performance and mobile-first design in mind." />
          <Feature title="No extra bloat" desc="Pure React + Tailwind with zero heavy dependencies." />
        </div>
      </section>
    </div>
  )
}

function Feature({ title, desc }) {
  return (
    <div className="rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  )
}
