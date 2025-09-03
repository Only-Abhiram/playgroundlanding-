import Router, { Link } from "./router.jsx"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./pages/Home.jsx"
import Templates from "./pages/Templates.jsx"
import Tools from "./pages/Tools.jsx"

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      <Navbar>
        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Home
          </Link>
          <Link to="/templates" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Templates
          </Link>
          <Link to="/tools" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Tools
          </Link>
        </nav>
      </Navbar>

      <main id="main" className="flex-1">
        <Router
          routes={{
            "/": <Home />,
            "/templates": <Templates />,
            "/tools": <Tools />,
          }}
          fallback={<Home />}
        />
      </main>

      <Footer />
    </div>
  )
}
