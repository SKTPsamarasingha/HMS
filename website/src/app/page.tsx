import Link from "next/link";

const features = [
  {
    title: "Expert Doctors",
    description: "Board-certified specialists across cardiology, pediatrics, and more.",
    icon: "👨‍⚕️",
  },
  {
    title: "24/7 Emergency",
    description: "Round-the-clock emergency care with advanced life support systems.",
    icon: "🚑",
  },
  {
    title: "Modern Facilities",
    description: "State-of-the-art diagnostic labs, imaging, and surgical units.",
    icon: "🏥",
  },
  {
    title: "Patient Care",
    description: "Compassionate nursing and personalized treatment plans.",
    icon: "❤️",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-teal-100">
            Welcome to MediCare Hospital
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Your Health, Our Priority — Quality Care You Can Trust
          </h1>
          <p className="mt-6 max-w-xl text-lg text-teal-50">
            We provide comprehensive medical services with experienced doctors,
            modern technology, and a patient-first approach.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-50"
            >
              Book Appointment
            </Link>
            <Link
              href="/services"
              className="rounded-lg border-2 border-white/80 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-slate-900">
          Why Choose MediCare?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Trusted healthcare with a commitment to excellence and community wellness.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <span className="text-3xl">{f.icon}</span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-teal-50 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-slate-900">Need Medical Assistance?</h2>
          <p className="mt-3 text-slate-600">
            Contact us today or visit our emergency department for urgent care.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-teal-600 px-8 py-3 font-semibold text-white hover:bg-teal-700"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
