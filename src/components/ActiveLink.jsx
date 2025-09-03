export default function ActiveLink({ to, children }) {
  const isActive =
    typeof window !== "undefined" && (window.location.hash === `#${to}` || (window.location.hash === "" && to === "/"))
  return (
    <a
      href={`#${to}`}
      className={`rounded px-2 py-1 text-sm ${isActive ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:text-gray-900"}`}
    >
      {children}
    </a>
  )
}
