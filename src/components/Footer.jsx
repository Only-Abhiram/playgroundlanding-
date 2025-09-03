export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center md:flex-row">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} DesignTools. All rights reserved.</p>
        <div className="flex items-center gap-4 text-sm">
          <a className="text-gray-600 hover:text-gray-900" href="#/tools">
            Tools
          </a>
          <a className="text-gray-600 hover:text-gray-900" href="#/templates">
            Templates
          </a>
          <a className="text-gray-600 hover:text-gray-900" href="#/">
            Home
          </a>
        </div>
      </div>
    </footer>
  )
}
