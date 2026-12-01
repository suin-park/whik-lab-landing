"use client";

import { useState } from "react";
import QuoteChatModal from "../components/QuoteChatModal";
import ContactConsultSection from "../components/ContactConsultSection";
import SalesPageHeader from "../components/sales/SalesPageHeader";
import SalesHero from "../components/sales/SalesHero";
import SalesAudience from "../components/sales/SalesAudience";
import StarterImpactSection from "../components/sales/StarterImpactSection";
import SalesWhyReasonableSection from "../components/sales/SalesWhyReasonableSection";
import SalesServices from "../components/sales/SalesServices";
import SalesProcess from "../components/sales/SalesProcess";
import SalesPackages from "../components/sales/SalesPackages";
import SalesFaq from "../components/sales/SalesFaq";
import { salesContact } from "../data/salesPageContent";

export default function SalesPage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatVariant, setChatVariant] = useState<"ai" | "sales">("sales");

  return (
    <main className="pt-2 md:pt-6">
      <div className="flex flex-col gap-3 md:gap-28">
        <SalesPageHeader />
        <SalesHero
          onOpenChat={() => {
            setChatVariant("ai");
            setChatOpen(true);
          }}
        />
      </div>
      <div className="mt-24 md:mt-28 space-y-24 md:space-y-28">
      <SalesAudience />
      <StarterImpactSection />
      <SalesWhyReasonableSection />
      <SalesPackages />
      <SalesServices />
      <SalesProcess />
      <ContactConsultSection
        title={salesContact.title}
        subtitle={salesContact.subtitle}
        submitLabel={salesContact.submitLabel}
      />
      <SalesFaq />

      <footer className="section pt-0 text-sm text-neutral-500">
        <div className="flex flex-wrap items-center gap-4 justify-between border-t border-white/10 pt-6">
          <div>© Whik lnc.</div>
          <div className="flex gap-4">
            <a href="https://whiklab.com" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-300">
              whiklab.com
            </a>
            <a href="/" className="hover:text-neutral-300">
              AI Lab 홈
            </a>
          </div>
        </div>
      </footer>
      </div>

      <QuoteChatModal open={chatOpen} onClose={() => setChatOpen(false)} variant={chatVariant} />
    </main>
  );
}
