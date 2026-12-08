"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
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

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.siteLocation.trim()
    ) {
      setError(
        "Please complete all required fields: Full Name, Email, Phone, and Site Location."
      );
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
      <div className="border border-[#E0E0E0] bg-white p-8 sm:p-10 space-y-6">
        <div className="inline-flex items-center gap-2 text-emerald-700">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-mono text-xs uppercase tracking-[0.14em]">
            Proposal Request Logged · {submittedRef}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
            Thank you, {form.fullName}
          </h3>
          <p className="mt-2.5 text-sm text-[#383838] leading-relaxed">
            Your geotechnical investigation brief for{" "}
            <strong className="font-semibold text-[#0A0A0A]">
              {form.siteLocation}
            </strong>{" "}
            has been prepared for our Senior Engineering Desk. Our proposal team
            responds with mobilization availability and BOQ rates within 24
            business hours.
          </p>
        </div>

        <dl className="bg-[#F3F3F3] border border-[#E0E0E0] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <dt className="text-[#666666]">Primary Service</dt>
            <dd className="mt-1 font-semibold text-[#0A0A0A]">
              {selectedService?.title ?? form.serviceSlug}
            </dd>
          </div>
          <div>
            <dt className="text-[#666666]">Infrastructure Sector</dt>
            <dd className="mt-1 font-semibold text-[#0A0A0A]">{form.sector}</dd>
          </div>
          <div>
            <dt className="text-[#666666]">Estimated Drilling Scope</dt>
            <dd className="mt-1 font-semibold text-[#0A0A0A]">
              {form.estimatedBoreholes} · {form.targetDepth}
            </dd>
          </div>
          <div>
            <dt className="text-[#666666]">Mobilization Target</dt>
            <dd className="mt-1 font-semibold text-[#0A0A0A]">
              {form.timeline}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setForm((prev) => ({ ...prev, scopeNotes: "" }));
          }}
          className="inline-flex items-center gap-2 border border-[#0A0A0A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
        >
          Submit Another Investigation Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E0E0E0] bg-white p-7 sm:p-10 space-y-6"
      noValidate
    >
      <div className="border-b border-[#E0E0E0] pb-5">
        <p className="border-l-2 border-[#E10600] pl-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
          Technical Scope &amp; BOQ Request
        </p>
        <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
          Initiate Site Investigation
        </h2>
        <p className="mt-1.5 text-sm text-[#383838]">
          Share your site location, borehole count, or laboratory testing
          requirements for a formal engineering quotation.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="border border-[#E10600]/40 bg-red-50 px-4 py-3 text-sm text-[#B80400]"
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Full Name <span className="text-[#CC0000]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Er. Ramesh Adhikari"
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="organization"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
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
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Work Email <span className="text-[#CC0000]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com.np"
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Phone / Mobile <span className="text-[#CC0000]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+977-98XXXXXXXX"
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="serviceSlug"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Primary Service Required
          </label>
          <select
            id="serviceSlug"
            name="serviceSlug"
            value={form.serviceSlug}
            onChange={(e) => setForm({ ...form, serviceSlug: e.target.value })}
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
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
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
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
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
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
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Project Site Location &amp; District{" "}
            <span className="text-[#CC0000]">*</span>
          </label>
          <input
            id="siteLocation"
            name="siteLocation"
            type="text"
            required
            value={form.siteLocation}
            onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
            placeholder="e.g., Jhamsikhel, Lalitpur / Mugling Corridor Km 14"
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="estimatedBoreholes"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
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
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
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
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Target Exploration Depth
          </label>
          <select
            id="targetDepth"
            name="targetDepth"
            value={form.targetDepth}
            onChange={(e) => setForm({ ...form, targetDepth: e.target.value })}
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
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
          className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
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
          className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#666666]">
          Confidential technical review · Direct engineering response within 24
          hours.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#B80400] disabled:opacity-60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Preparing Brief...
            </>
          ) : (
            <>
              Submit Proposal Request
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
