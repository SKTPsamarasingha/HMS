"use client";

import { useState } from "react";

export interface ContactRecord {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function ContactsTable({
  initialContacts,
}: {
  initialContacts: ContactRecord[];
}) {
  const [contacts, setContacts] = useState(initialContacts);
  const [selected, setSelected] = useState<ContactRecord | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this message?")) return;

    setDeleting(id);
    setMessage("");

    try {
      const res = await fetch(`/api/contacts/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to delete");
        return;
      }

      setContacts((prev) => prev.filter((c) => c._id !== id));
      if (selected?._id === id) setSelected(null);
      setMessage("Message deleted successfully.");
    } catch {
      setMessage("Failed to delete message.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        {message && (
          <div className="mb-4 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
            {message}
          </div>
        )}

        {contacts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-500">
            No contact messages found.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-medium">Full Name</th>
                    <th className="px-4 py-3 font-medium">Email</th>
                    <th className="px-4 py-3 font-medium">Phone</th>
                    <th className="px-4 py-3 font-medium">Subject</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {contacts.map((contact) => (
                    <tr
                      key={contact._id}
                      className={`cursor-pointer transition hover:bg-slate-50 ${
                        selected?._id === contact._id ? "bg-teal-50" : ""
                      }`}
                      onClick={() => setSelected(contact)}
                    >
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {contact.fullName}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{contact.email}</td>
                      <td className="px-4 py-3 text-slate-600">{contact.phone}</td>
                      <td className="px-4 py-3 text-slate-600">{contact.subject}</td>
                      <td className="px-4 py-3 text-slate-500">
                        {new Date(contact.createdAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(contact._id);
                          }}
                          disabled={deleting === contact._id}
                          className="rounded bg-red-100 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-200 disabled:opacity-50"
                        >
                          {deleting === contact._id ? "..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="font-semibold text-slate-900">Message Details</h3>
        {selected ? (
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-medium text-slate-500">Full Name</dt>
              <dd className="mt-1 text-slate-900">{selected.fullName}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Email</dt>
              <dd className="mt-1 text-slate-900">{selected.email}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Phone</dt>
              <dd className="mt-1 text-slate-900">{selected.phone}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Subject</dt>
              <dd className="mt-1 text-slate-900">{selected.subject}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Message</dt>
              <dd className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-slate-800">
                {selected.message}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Submitted</dt>
              <dd className="mt-1 text-slate-900">
                {new Date(selected.createdAt).toLocaleString()}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 text-slate-500">
            Select a row from the table to view full message details.
          </p>
        )}
      </div>
    </div>
  );
}
