import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServices, getSiteSettings } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "Contact & Request Geotechnical Proposal",
  description:
    "Request a borehole drilling quotation, laboratory test schedule, or geotechnical investigation proposal from Nirbhaya Geotech Engineering Company Pvt. Ltd.",
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServices(),
  ]);

  return (
    <>
      <section className="bg-[#0B0D10] text-white py-14 lg:py-18 border-b border-white/10 bg-engineering-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Proposal & Rig Dispatch Desk"
            title="Initiate Your Site Investigation"
            description="Submit your project coordinates, borehole counts, or laboratory testing scope for an itemized engineering quotation within 24 hours."
            theme="dark"
          />
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Engineering Contact Panel */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-sm bg-[#0B0D10] text-white p-7 border border-white/10 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D91E1E]">
                  Direct Engineering Desk
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-white">
                  {settings.shortName} Headquarters &amp; Central Lab
                </h2>
              </div>

              <ul className="space-y-4 text-sm text-stone-300">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#D91E1E] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Head Office &amp; Lab</p>
                    <p className="text-stone-400">
                      {settings.address.line1}, {settings.address.city},{" "}
                      {settings.address.country}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#D91E1E] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Telephone &amp; Rig Dispatch</p>
                    <p className="text-stone-400">{settings.contact.phonePrimary}</p>
                    <p className="text-stone-400">{settings.contact.phoneSecondary}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#D91E1E] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Tender &amp; BOQ Email</p>
                    <p className="text-stone-400 break-all">
                      {settings.contact.email}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#D91E1E] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Operating Hours</p>
                    <p className="text-stone-400">{settings.contact.officeHours}</p>
                  </div>
                </li>
              </ul>

              <div className="pt-5 border-t border-white/10 flex items-start gap-2.5 text-xs text-stone-400">
                <ShieldCheck className="h-4 w-4 text-[#D91E1E] shrink-0 mt-0.5" />
                <span>
                  Sample drop-offs for Soil &amp; Rock Laboratory testing are accepted Sunday through Friday without prior appointment.
                </span>
              </div>
            </div>
          </aside>

          {/* Right Form */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-sm border border-[#E2DFD7] bg-white p-10 text-sm font-mono text-[#5A6472]">
                  Loading proposal form...
                </div>
              }
            >
              <InquiryForm services={services} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
