export const metadata = {
  title: "Services | MediCare Hospital",
};

const services = [
  {
    title: "Emergency Care",
    description: "Immediate treatment for critical injuries and acute medical conditions.",
    icon: "🚨",
  },
  {
    title: "Diagnostic Imaging",
    description: "MRI, CT scan, X-ray, and ultrasound with rapid result reporting.",
    icon: "🔬",
  },
  {
    title: "Laboratory Services",
    description: "Full-range blood tests, pathology, and microbiology analysis.",
    icon: "🧪",
  },
  {
    title: "Surgery Center",
    description: "Advanced operating theaters for elective and emergency procedures.",
    icon: "⚕️",
  },
  {
    title: "Maternity Ward",
    description: "Prenatal care, delivery suites, and postnatal support for mothers.",
    icon: "👶",
  },
  {
    title: "Pharmacy",
    description: "In-house pharmacy with prescription fulfillment and counseling.",
    icon: "💊",
  },
  {
    title: "Physiotherapy",
    description: "Rehabilitation programs for recovery and mobility improvement.",
    icon: "🏃",
  },
  {
    title: "Outpatient Clinics",
    description: "Scheduled consultations across all major medical departments.",
    icon: "📋",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-slate-900">Hospital Services</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Comprehensive healthcare services designed to meet the needs of patients
        at every stage of life.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <span className="text-3xl">{service.icon}</span>
            <h2 className="mt-4 font-semibold text-slate-900">{service.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
