export function Hero({ children }) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        {children}
      </div>
    </section>
  )
}

Hero.Content = function Content({ title, subtitle }) {
  return (
    <div>
      <h2 className="text-4xl md:text-5xl font-bold leading-tight">
        {title}
      </h2>
      <p className="mt-6 text-slate-600 text-lg">{subtitle}</p>
      <div className="mt-8 flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700">
          Start Free Trial
        </button>
        <button className="border px-6 py-3 rounded-lg hover:bg-white">
          View Demo
        </button>
      </div>
    </div>
  )
}

import Dashboard from "../assets/Dashboard.png"
Hero.Image = function Image() {
  return (
    <div className="bg-white rounded-2xl shadow p-10 h-80 flex items-center justify-center text-slate-400">
      <img src={Dashboard} alt="DashboardImage" />
    </div>
  )
}
