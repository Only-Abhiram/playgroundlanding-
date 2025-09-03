
const ITEMS = [
  { label: "Landing Page", color: "bg-blue-600" },
  { label: "Portfolio", color: "bg-cyan-400" },
  { label: "Dashboard", color: "bg-gray-900" },
  { label: "Blog", color: "bg-blue-600" },
  { label: "Pricing", color: "bg-cyan-400" },
  { label: "Auth UI", color: "bg-gray-900" },
  { label: "Forms", color: "bg-blue-600" },
  { label: "Hero Sections", color: "bg-cyan-400" },
]

function Row({ items, ariaHidden }) {
  return (
    <div className="flex items-center gap-4 md:gap-6 shrink-0 pr-4 md:pr-6" aria-hidden={ariaHidden ? "true" : "false"}>
      {items.map((item, idx) => (
        <div key={(ariaHidden ? "ghost-" : "item-") + idx + "-" + item.label} className="group relative">
          <div
            className={`h-20 w-20 md:h-28 md:w-28 rounded-xl ${item.color} shadow-sm transition-transform duration-300 group-hover:-translate-y-1`}
            role="img"
            aria-label={item.label}
            title={item.label}
          />
          <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs md:text-sm text-gray-700 whitespace-nowrap">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function CarouselMarquee() {
  // Duplicate items to produce an infinite scroll effect
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="p-4 md:p-6">
          <div className="mask-gradient relative">
            <div className="marquee flex w-max">
              <Row items={doubled} />
              <Row items={doubled} ariaHidden />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* Fade edges reveal, works like a mask via gradient background overlay */
        .mask-gradient::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          
        }

        /* Respect reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .marquee {
            animation: none;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  )
}
