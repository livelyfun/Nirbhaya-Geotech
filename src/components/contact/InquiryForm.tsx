"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import type {
  InquiryPayload,
  ProjectSector,
  ServiceOption,
} from "@/types/cms";

interface InquiryFormProps {
  services: ServiceOption[];
}

const SECTORS: Array<ProjectSector | "Other"> = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Infrastructure",
  "Other",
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
    sector: "Residential",
    siteLocation: "",
    projectScale: "Residential House / Villa",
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
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
      };

      if (!res.ok || !payload.referenceCode) {
        setError(
          payload.error ||
            "Unable to submit your proposal request. Please verify your details and try again."
        );
        return;
      }

      setSubmittedRef(payload.referenceCode);
    } catch {
      setError("Network error while submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
            Your project brief for{" "}
            <strong className="font-semibold text-[#0A0A0A]">
              {form.siteLocation}
            </strong>{" "}
            has been recorded for our engineering desk under reference{" "}
            <span className="font-mono font-semibold text-[#0A0A0A]">
              {submittedRef}
            </span>
            . We respond with a proposed scope, programme and fee within one
            business day.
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
            <dt className="text-[#666666]">Project Sector</dt>
            <dd className="mt-1 font-semibold text-[#0A0A0A]">{form.sector}</dd>
          </div>
          <div>
            <dt className="text-[#666666]">Project Scale</dt>
            <dd className="mt-1 font-semibold text-[#0A0A0A]">
              {form.projectScale}
            </dd>
          </div>
          <div>
            <dt className="text-[#666666]">Preferred Start</dt>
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
          Submit Another Project Request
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
          Project Brief &amp; Fee Request
        </p>
        <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[0.02em] text-[#0A0A0A]">
          Request a Project Consultation
        </h2>
        <p className="mt-1.5 text-sm text-[#383838]">
          Share your site location, building type or testing requirement for a
          written scope, programme and fee proposal.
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
                sector: e.target.value as ProjectSector | "Other",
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
            placeholder="e.g., Birtamode-5, Jhapa / Damak-8, Jhapa"
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="projectScale"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Project Scale
          </label>
          <select
            id="projectScale"
            name="projectScale"
            value={form.projectScale}
            onChange={(e) =>
              setForm({ ...form, projectScale: e.target.value })
            }
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          >
            <option>Residential House / Villa</option>
            <option>Multi-Storey Building</option>
            <option>Commercial / Hospitality</option>
            <option>Institutional / Campus</option>
            <option>Infrastructure / Road / Bridge</option>
            <option>Soil or Material Testing Only</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
          >
            Preferred Start
          </label>
          <select
            id="timeline"
            name="timeline"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
          >
            <option>Immediately</option>
            <option>Within 2 Weeks</option>
            <option>Within 1 Month</option>
            <option>1 – 3 Months</option>
            <option>Planning / Budgeting Stage</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="scopeNotes"
          className="block text-xs font-semibold text-[#0A0A0A] mb-1.5"
        >
          Project Notes
        </label>
        <textarea
          id="scopeNotes"
          name="scopeNotes"
          rows={4}
          value={form.scopeNotes}
          onChange={(e) => setForm({ ...form, scopeNotes: e.target.value })}
          placeholder="Tell us about the plot size, number of storeys, existing drawings, soil testing needs, approval deadline or any site constraints..."
          className="w-full border border-[#C8C8C8] bg-[#F3F3F3]/60 px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:bg-white focus:border-[#0A0A0A] focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#666666]">
          Confidential review · Direct engineering response within one business
          day.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#E10600] hover:bg-[#B80400] disabled:opacity-60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Submitting Brief...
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
