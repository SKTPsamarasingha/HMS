export const dynamic = "force-dynamic";

import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import { Contact } from "@/models/Contact";

export default async function DashboardPage() {
  await connectDB();
  const totalContacts = await Contact.countDocuments();
  const recentContacts = await Contact.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-600">
        Overview of hospital contact form submissions.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Messages</p>
          <p className="mt-2 text-4xl font-bold text-teal-600">{totalContacts}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Module</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">
            Contact Management
          </p>
        </div>
        <Link
          href="/dashboard/contacts"
          className="flex items-center justify-center rounded-xl border-2 border-dashed border-teal-300 bg-teal-50 p-6 text-teal-700 transition hover:bg-teal-100"
        >
          <span className="font-semibold">View All Messages →</span>
        </Link>
      </div>

      <div className="mt-10 rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="font-semibold text-slate-900">Recent Submissions</h2>
          <Link
            href="/dashboard/contacts"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            View all
          </Link>
        </div>
        {recentContacts.length === 0 ? (
          <p className="px-6 py-8 text-center text-slate-500">
            No contact messages yet. Submissions from the website will appear here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Subject</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentContacts.map((c) => (
                  <tr key={String(c._id)} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-medium text-slate-900">
                      {c.fullName}
                    </td>
                    <td className="px-6 py-3 text-slate-600">{c.email}</td>
                    <td className="px-6 py-3 text-slate-600">{c.subject}</td>
                    <td className="px-6 py-3 text-slate-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
