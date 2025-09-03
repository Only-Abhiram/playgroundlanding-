

import { useEffect, useMemo, useState } from "react"

function getPathFromHash() {
  const h = window.location.hash || "#/"
  const p = h.startsWith("#") ? h.slice(1) : h
  return p || "/"
}

export default function Router({ routes, fallback = null }) {
  const [path, setPath] = useState(getPathFromHash())

  useEffect(() => {
    const onHash = () => setPath(getPathFromHash())
    window.addEventListener("hashchange", onHash)
    window.addEventListener("popstate", onHash)
    return () => {
      window.removeEventListener("hashchange", onHash)
      window.removeEventListener("popstate", onHash)
    }
  }, [])

  const Page = useMemo(() => routes[path] ?? fallback, [routes, path, fallback])
  return <>{Page}</>
}

export function Link({ to = "/", className = "", children, ...rest }) {
  return (
    <a href={`#${to}`} className={className} {...rest}>
      {children}
    </a>
  )
}
