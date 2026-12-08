"use client";

import { ArrowRight, CheckCircle2, FileCheck2, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { InquiryPayload, ProjectSector, Service } from "@/types/cms";

interface InquiryFormProps {
  services: Service[];
}

const SECTORS: Array<ProjectSector | "Other Infrastructure"> = [
  "Bridge & Highway",
  "Hydropower",
  "High-Rise & Commercial",
  "Slope & Landslide",
  "Other Infrastructure",
];

export function InquiryForm({ services }: InquiryFormProps) {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";
  const validInitialService = services.some((s) => s.slug === initialService)
    ? initialService
    : services[0]?.slug ?? "";

  const [form, setForm] = useState<InquiryPayload>({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    serviceSlug: validInitialService,
    sector: "High-Rise & Commercial",
    siteLocation: "",
    estimatedBoreholes: "4 – 8 Boreholes",
    targetDepth: "20m – 35m",
    timeline: "Within 2 Weeks",
    scopeNotes: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.siteLocation.trim()) {
      setError("Please complete all required fields: Full Name, Email, Phone, and Site Location.");
      return;
    }

    setSubmitting(true);
    // Phase 1 simulation — Phase 2 will POST `form` to /api/inquiries backed by Neon Postgres
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);

    const refCode = `NGE-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refCode);
  };

  if (submittedRef) {
    const selectedService = services.find((s) => s.slug === form.serviceSlug);
    return (
      <div className="rounded-sm border border-[#E2DFD7] bg-white p-8 sm:p-10 space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
            Proposal Request Logged • {submittedRef}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#111418]">
            Thank you, {form.fullName}
          </h3>
          <p className="mt-2 text-sm text-[#5A6472] leading-relaxed">
            Your geotechnical investigation brief for{" "}
            <strong className="text-[#111418]">{form.siteLocation}</strong> has been prepared for our Senior Engineering Desk. Our proposal team responds with mobilization availability and BOQ rates within 24 business hours.
          </p>
        </div>

        <div className="rounded-sm bg-[#F8F7F4] border border-[#E2DFD7] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="block font-mono uppercase text-[#87919E]">
              Primary Service
            </span>
            <span className="mt-1 block font-semibold text-[#111418]">
              {selectedService?.title ?? form.serviceSlug}
            </span>
          </div>
          <div>
            <span className="block font-mono uppercase text-[#87919E]">
              Infrastructure Sector
            </span>
            <span className="mt-1 block font-semibold text-[#111418]">
              {form.sector}
            </span>
          </div>
          <div>
            <span className="block font-mono uppercase text-[#87919E]">
              Estimated Drilling Scope
            </span>
            <span className="mt-1 block font-semibold text-[#111418]">
              {form.estimatedBoreholes} • {form.targetDepth}
            </span>
          </div>
          <div>
            <span className="block font-mono uppercase text-[#87919E]">
              Mobilization Target
            </span>
            <span className="mt-1 block font-semibold text-[#111418]">
              {form.timeline}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setForm((prev) => ({ ...prev, scopeNotes: "" }));
          }}
          className="inline-flex items-center gap-2 rounded-sm border border-[#0B0D10] px-4 py-2.5 text-sm font-semibold text-[#111418] hover:bg-[#0B0D10] hover:text-white transition-colors"
        >
          Submit Another Investigation Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-[#E2DFD7] bg-white p-6 sm:p-10 space-y-6 shadow-sm"
      noValidate
    >
      <div className="border-b border-[#F0EEE9] pb-5">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
          <FileCheck2 className="h-4 w-4" />
          <span>Technical Scope &amp; BOQ Request</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
          Request a Geotechnical Proposal
        </h2>
        <p className="mt-1 text-sm text-[#5A6472]">
          Share your site location, borehole count, or laboratory testing requirements for a formal engineering quotation.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-sm border border-[#D91E1E]/40 bg-red-50 px-4 py-3 text-sm text-[#B81818]"
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Full Name <span className="text-[#D91E1E]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Er. Ramesh Adhikari"
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="organization"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Organization / Firm
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            placeholder="Consulting Engineers / Developer Pvt. Ltd."
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Work Email <span className="text-[#D91E1E]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com.np"
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Phone / Mobile <span className="text-[#D91E1E]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+977-98XXXXXXXX"
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="serviceSlug"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Primary Service Required
          </label>
          <select
            id="serviceSlug"
            name="serviceSlug"
            value={form.serviceSlug}
            onChange={(e) => setForm({ ...form, serviceSlug: e.target.value })}
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          >
            {services.map((service) => (
              <option key={service.id} value={service.slug}>
                {service.index} — {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="sector"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Project Sector
          </label>
          <select
            id="sector"
            name="sector"
            value={form.sector}
            onChange={(e) =>
              setForm({
                ...form,
                sector: e.target.value as ProjectSector | "Other Infrastructure",
              })
            }
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          >
            {SECTORS.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="siteLocation"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Project Site Location &amp; District <span className="text-[#D91E1E]">*</span>
          </label>
          <input
            id="siteLocation"
            name="siteLocation"
            type="text"
            required
            value={form.siteLocation}
            onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
            placeholder="e.g., Jhamsikhel, Lalitpur / Mugling Corridor Km 14"
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="estimatedBoreholes"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Estimated Boreholes / Samples
          </label>
          <select
            id="estimatedBoreholes"
            name="estimatedBoreholes"
            value={form.estimatedBoreholes}
            onChange={(e) =>
              setForm({ ...form, estimatedBoreholes: e.target.value })
            }
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          >
            <option>1 – 3 Boreholes</option>
            <option>4 – 8 Boreholes</option>
            <option>9 – 20 Boreholes</option>
            <option>20+ Boreholes / Corridor</option>
            <option>Lab Samples Only</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="targetDepth"
            className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
          >
            Target Exploration Depth
          </label>
          <select
            id="targetDepth"
            name="targetDepth"
            value={form.targetDepth}
            onChange={(e) => setForm({ ...form, targetDepth: e.target.value })}
            className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
          >
            <option>Up to 15m</option>
            <option>20m – 35m</option>
            <option>35m – 60m</option>
            <option>60m+ Deep Core</option>
            <option>Not Yet Determined</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="scopeNotes"
          className="block text-xs font-mono uppercase tracking-wider text-[#2C3440] mb-1.5"
        >
          Structural &amp; Terrain Notes
        </label>
        <textarea
          id="scopeNotes"
          name="scopeNotes"
          rows={4}
          value={form.scopeNotes}
          onChange={(e) => setForm({ ...form, scopeNotes: e.target.value })}
          placeholder="Specify building storeys/basements, bridge spans, rock coring needs, accessibility constraints, or target submission deadline..."
          className="w-full rounded-sm border border-[#CFCAC0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#111418] focus:bg-white focus:border-[#0B0D10] focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#5A6472]">
          Confidential technical review • Direct engineering response within 24 hours.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D91E1E] hover:bg-[#B81818] disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Preparing Brief...
            </>
          ) : (
            <>
              Submit Proposal Request
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
