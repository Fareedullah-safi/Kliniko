"use client";

import Spinner from "@/app/Components/Admin/Spinner";
import {
  AlertCircle,
  Calendar,
  CalendarCheck,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Stethoscope,
  Trash2,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const API = "/api/admin/kliniko-appointments";

export default function AppointmentsAdmin() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState("");

  // Load appointments with AbortController
  async function load(signal) {
    setError("");
    try {
      const response = await fetch(API, {
        cache: "no-store",
        signal,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not load requests.");
      }

      setRows(result.data || []);
    } catch (err) {
      if (!signal?.aborted) {
        setError(err.message);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, []);

  // Delete appointment
  async function remove(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment request?",
    );
    if (!confirmed) return;

    setDeleting(id);

    try {
      const response = await fetch(API + "?id=" + encodeURIComponent(id), {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed.");
      }

      setRows((current) => current.filter((row) => row._id !== id));
      toast.success("Appointment request deleted.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting("");
    }
  }

  // Filter rows across all fields
  const filteredRows = rows.filter((row) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;

    const patientName =
      `${row.name || ""} ${row.firstName || ""} ${row.lastName || ""}`.toLowerCase();
    const email = (row.email || "").toLowerCase();
    const phone = (row.phone || "").toLowerCase();
    const department = (row.department || row.service || "").toLowerCase();
    const doctor = (row.doctorName || "").toLowerCase();
    const message = (row.message || "").toLowerCase();

    return (
      patientName.includes(q) ||
      email.includes(q) ||
      phone.includes(q) ||
      department.includes(q) ||
      doctor.includes(q) ||
      message.includes(q)
    );
  });

  if (loading) {
    return (
      <div className="flex min-h-[450px] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 text-[#0c1e40] sm:p-6 lg:p-8">
      {/* --- Top Header Card (Matches Screenshot) --- */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0c1e40] text-teal-400 shadow-md">
            <CalendarCheck className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0c1e40] sm:text-3xl">
              Appointment Requests
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              View and manage incoming patient appointment requests
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            load();
          }}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 sm:self-auto"
        >
          <RefreshCw className="h-4 w-4 text-[#0d9990]" />
          <span>Refresh List</span>
        </button>
      </div>

      {/* --- Search Bar & Counter Row --- */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by patient, doctor, department, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-slate-200/80 bg-white py-3 pr-4 pl-11 text-sm text-[#0c1e40] placeholder-slate-400 shadow-xs focus:border-[#4b57ee] focus:ring-2 focus:ring-[#0c1e40]/10 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="self-start rounded-xl border border-[#d9ebe9] bg-[#eef7f6] px-3.5 py-1.5 text-xs font-bold text-[#0d9990] sm:self-auto">
            Total Requests: {rows.length}
          </span>
        </div>
      </div>

      {/* --- Error Banner --- */}
      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-500" />
          <p>{error}</p>
        </div>
      )}

      {/* --- Empty State --- */}
      {!error && filteredRows.length === 0 && (
        <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-white p-16 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">
            No requests found
          </h3>
          <p className="mx-auto max-w-sm text-xs text-slate-400">
            {search
              ? "No appointment records match your search criteria."
              : "No appointment requests have been submitted yet."}
          </p>
        </div>
      )}

      {/* --- Appointments Cards Grid --- */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredRows.map((row) => {
          const patientName =
            row.name ||
            `${row.firstName || ""} ${row.lastName || ""}`.trim() ||
            "Unnamed Patient";
          const department =
            row.department || row.service || "General Consultation";
          const isDeleting = deleting === row._id;

          return (
            <article
              key={row._id}
              className="flex flex-col justify-between space-y-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-md sm:p-7"
            >
              <div className="space-y-4">
                {/* Top Row: Department Badge + Date */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d9ebe9] bg-[#eef7f6] px-3 py-1 text-xs font-semibold text-[#0d9990]">
                    <Stethoscope className="h-3.5 w-3.5" />
                    <span>{department}</span>
                  </span>

                  {(row.date || row.createdAt) && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                      <Clock className="h-3 w-3" />
                      {row.date ||
                        new Date(row.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                    </span>
                  )}
                </div>

                {/* Patient Name */}
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0c1e40]">
                  <User className="h-4 w-4 text-slate-400" />
                  <span>{patientName}</span>
                </h2>

                {/* Patient Contacts & Assigned Doctor */}
                <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  {row.email && (
                    <a
                      href={`mailto:${row.email}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#0d9990] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{row.email}</span>
                    </a>
                  )}

                  {row.phone && (
                    <a
                      href={`tel:${row.phone}`}
                      className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#0c1e40]"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{row.phone}</span>
                    </a>
                  )}

                  {row.doctorName && (
                    <div className="inline-flex items-center gap-1.5 pt-1 font-medium text-slate-600 sm:col-span-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>
                        Doctor:{" "}
                        <strong className="text-[#0c1e40]">
                          {row.doctorName}
                        </strong>
                      </span>
                    </div>
                  )}
                </div>

                {/* Patient Message */}
                {row.message && (
                  <div className="rounded-2xl border border-slate-100 bg-[#f8fbfa] p-4 text-sm text-slate-700">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      <MessageSquare className="h-3.5 w-3.5 text-[#0d9990]" />
                      <span>Patient Note:</span>
                    </div>
                    <p className="text-xs leading-relaxed whitespace-pre-wrap sm:text-sm">
                      {row.message}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Row: Delete Action */}
              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="button"
                  disabled={Boolean(deleting)}
                  onClick={() => remove(row._id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{isDeleting ? "Deleting…" : "Delete request"}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
