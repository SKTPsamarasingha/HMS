import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | MediCare Hospital",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Contact Us</h1>
          <p className="mt-4 text-lg text-slate-600">
            Have a question or need to schedule an appointment? Fill out the form
            and our team will get back to you shortly.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-900">Address</h3>
              <p className="mt-1 text-slate-600">123 Health Avenue, Medical City, MC 10001</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-900">Phone</h3>
              <p className="mt-1 text-slate-600">+1 (555) 123-4567</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-900">Email</h3>
              <p className="mt-1 text-slate-600">info@medicare-hospital.com</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-900">Hours</h3>
              <p className="mt-1 text-slate-600">Mon–Fri: 8:00 AM – 8:00 PM</p>
              <p className="text-slate-600">Emergency: 24/7</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900">Send a Message</h2>
          <p className="mt-2 text-sm text-slate-500">
            All fields marked with * are required.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
