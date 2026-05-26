export const dynamic = "force-dynamic";

import { connectDB } from "@/lib/mongodb";
import { Contact } from "@/models/Contact";
import ContactsTable, { ContactRecord } from "@/components/ContactsTable";

export default async function ContactsPage() {
  await connectDB();
  const contacts = await Contact.find().sort({ createdAt: -1 }).lean();

  const formatted: ContactRecord[] = contacts.map((c) => ({
    _id: String(c._id),
    fullName: c.fullName,
    email: c.email,
    phone: c.phone,
    subject: c.subject,
    message: c.message,
    createdAt: c.createdAt.toISOString(),
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Contact Messages</h1>
      <p className="mt-1 text-slate-600">
        View and manage all contact form submissions from the hospital website.
      </p>
      <div className="mt-8">
        <ContactsTable initialContacts={formatted} />
      </div>
    </div>
  );
}
