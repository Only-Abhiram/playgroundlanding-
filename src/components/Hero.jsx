import CarouselMarquee from "./CarouselMarquee.jsx"

export default function Hero() {
  return (
    <section className="border-b border-gray-100">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 text-center md:pt-20">
        <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-transparent md:text-6xl bg-clip-text bg-gradient-to-r from-sky-400 via-blue-600 to-cyan-400">
          Design like a pro
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-gray-600 md:text-lg">
          Create stunning designs in minutes with ready-made templates and handy tools.
        </p>

        <div className="mt-8 md:mt-10">
          <CarouselMarquee />
        </div>
      </div>
    </section>
  )
}
