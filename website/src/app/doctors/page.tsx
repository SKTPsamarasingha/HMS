export const metadata = {
  title: "Our Doctors | MediCare Hospital",
};

const doctors = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Cardiology",
    experience: "18 years",
    description: "Specialist in heart disease prevention and interventional cardiology.",
  },
  {
    name: "Dr. James Chen",
    specialty: "Neurology",
    experience: "15 years",
    description: "Expert in stroke treatment, epilepsy, and neurodegenerative disorders.",
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrics",
    experience: "12 years",
    description: "Dedicated to child health, vaccinations, and developmental care.",
  },
  {
    name: "Dr. Michael Thompson",
    specialty: "Orthopedics",
    experience: "20 years",
    description: "Focuses on joint replacement, sports injuries, and spine surgery.",
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Gynecology",
    experience: "14 years",
    description: "Women's health specialist with expertise in maternity care.",
  },
  {
    name: "Dr. David Okonkwo",
    specialty: "General Surgery",
    experience: "16 years",
    description: "Performs minimally invasive and emergency surgical procedures.",
  },
];

export default function DoctorsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-slate-900">Our Medical Team</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Meet our experienced doctors committed to providing the highest standard
        of medical care across multiple specialties.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc) => (
          <article
            key={doc.name}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-2xl font-bold text-teal-700">
              {doc.name.split(" ")[1]?.[0]}
              {doc.name.split(" ")[2]?.[0] || doc.name.split(" ")[1]?.[1]}
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{doc.name}</h2>
            <p className="text-sm font-medium text-teal-600">{doc.specialty}</p>
            <p className="mt-1 text-xs text-slate-500">{doc.experience} experience</p>
            <p className="mt-3 text-sm text-slate-600">{doc.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
