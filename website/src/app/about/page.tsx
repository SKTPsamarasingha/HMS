export const metadata = {
  title: "About Us | MediCare Hospital",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900">About MediCare Hospital</h1>
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          MediCare Hospital has been serving our community for over 25 years with
          a mission to deliver accessible, high-quality healthcare. Our team of
          dedicated professionals works around the clock to ensure every patient
          receives personalized attention and evidence-based treatment.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-teal-700">Our Mission</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            To improve lives through compassionate care, medical innovation, and
            community health programs that promote wellness and prevention.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-teal-700">Our Vision</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            To be the most trusted healthcare provider in the region, recognized
            for clinical excellence, patient safety, and outstanding service.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-2xl bg-slate-900 p-8 text-white sm:p-10">
        <h2 className="text-2xl font-bold">By the Numbers</h2>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: "150+", label: "Medical Staff" },
            { value: "50K+", label: "Patients Yearly" },
            { value: "25+", label: "Departments" },
            { value: "24/7", label: "Emergency Care" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-teal-400">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
