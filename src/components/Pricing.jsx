import { FaCheck } from "react-icons/fa"

export function Pricing({ children }) {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">{children}</div>
    </section>
  )
}

Pricing.Header = function Header() {
  return (
    <h3 className="text-3xl font-bold text-center mb-16">
      Pricing Plans
    </h3>
  )
}

Pricing.Cards = function Cards() {
  const plans = [
    { name: "Starter", price: "$19" },
    { name: "Pro", price: "$49", popular: true },
    { name: "Enterprise", price: "$99" },
  ]

  return (
    <div className="grid md:grid-cols-3 gap-10">
      {plans.map((plan, i) => (
        <div
          key={i}
          className={`p-8 rounded-xl shadow ${
            plan.popular ? "border-2 border-blue-600" : "border"
          }`}
        >
          <h4 className="text-xl font-semibold">{plan.name}</h4>
          <p className="text-4xl font-bold my-6">{plan.price}</p>
          <ul className="space-y-3 text-sm mb-8">
            <li className="flex gap-2 items-center">
              <FaCheck className="text-blue-600" /> Unlimited Projects
            </li>
            <li className="flex gap-2 items-center">
              <FaCheck className="text-blue-600" /> Analytics
            </li>
          </ul>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
            Choose Plan
          </button>
        </div>
      ))}
    </div>
  )
}
