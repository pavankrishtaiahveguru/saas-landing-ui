import { FaRocket, FaShieldAlt, FaCloud } from "react-icons/fa"

export function Features({ children }) {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">{children}</div>
    </section>
  )
}

Features.Header = function Header() {
  return (
    <h3 className="text-3xl font-bold text-center mb-16">
      Powerful Features
    </h3>
  )
}

Features.Grid = function Grid() {
  const items = [
    { icon: <FaRocket />, title: "Fast Performance" },
    { icon: <FaShieldAlt />, title: "Secure Platform" },
    { icon: <FaCloud />, title: "Cloud Based" },
  ]

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
      {items.map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow p-8 hover:-translate-y-1 transition"
        >
          <div className="text-blue-600 text-2xl mb-4">{item.icon}</div>
          <h4 className="font-semibold text-lg">{item.title}</h4>
          <p className="text-slate-600 text-sm mt-2">
            Built for modern SaaS scalability.
          </p>
        </div>
      ))}
    </div>
  )
}
