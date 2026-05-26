import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <h3 className="text-lg font-bold text-white">MediCare Hospital</h3>
          <p className="mt-2 text-sm leading-relaxed">
            Providing quality healthcare with compassion and modern medical
            facilities for our community.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-teal-400">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/doctors" className="hover:text-teal-400">
                Our Doctors
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-teal-400">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-teal-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact Info</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>123 Health Avenue, Medical City</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Email: info@medicare-hospital.com</li>
            <li>Emergency: 24/7 Available</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MediCare Hospital Management System. Learning
        Project.
      </div>
    </footer>
  );
}
