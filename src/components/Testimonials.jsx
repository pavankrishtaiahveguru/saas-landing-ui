import { FaStar } from "react-icons/fa"

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50 py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">What Customers Say</h2>

        <div className="bg-white rounded-xl shadow p-10">
          <div className="flex justify-center gap-1 text-yellow-400 mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
          <p className="text-slate-600 text-lg">
            “SaaSify helped us launch faster and scale without headaches.
            Clean UI, solid performance, and great UX.”
          </p>
          <h4 className="mt-4 font-semibold">
            John Doe — Startup Founder
          </h4>
        </div>
      </div>
    </section>
  )
}
