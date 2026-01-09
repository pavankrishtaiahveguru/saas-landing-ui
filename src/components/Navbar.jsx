export function Navbar({ children }) {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {children}
      </div>
    </nav>
  )
}

Navbar.Logo = function Logo() {
  return <h1 className="text-xl font-bold text-blue-600">SaaSify</h1>
}

Navbar.Links = function Links() {
  return (
    <div className="hidden md:flex gap-8 text-sm text-slate-600">
      <a href="#">Features</a>
      <a href="#">Pricing</a>
      <a href="#">Testimonials</a>
      <a href="#">Contact</a>
    </div>
  )
}

Navbar.CTA = function CTA() {
  return (
    <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
      Get Started
    </button>
  )
}
