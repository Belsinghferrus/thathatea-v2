import React, { useState, useEffect } from "react";
import {
  Receipt,
  TrendingUp,
  Box,
  XCircle,
  CheckCircle,
  Scale,
  AlertTriangle,
  FileText,
  ChevronRight,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const SECTIONS = [
  {
    id: "initial-fee",
    title: "1. Initial Franchise Fee",
    icon: Receipt,
    content: (
      <>
        <p className="mb-4">
          The initial franchise fee paid by the Franchisee is <strong className="text-[#A76024]">non-refundable</strong> under any circumstances, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80 mb-6">
          <li>Voluntary withdrawal of application after signing</li>
          <li>Failure to obtain business licenses or permits</li>
          <li>Inability to secure a location or financing</li>
          <li>Termination due to non-compliance with pre-opening requirements</li>
        </ul>
        
        {/* Warning Box */}
        <div className="flex items-start gap-3 rounded-xl border border-[#A76024]/20 bg-[#A76024]/5 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#A76024]" />
          <p className="font-mona text-sm leading-relaxed text-[#2C1810]/80">
            This fee covers access to brand licensing, training, operational support, and administrative expenses incurred by the Franchisor.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "royalties",
    title: "2. Ongoing Royalties and Marketing Fees",
    icon: TrendingUp,
    content: (
      <div className="space-y-4 font-mona text-sm text-[#2C1810]/80">
        <p>
          Royalties and monthly contributions to marketing funds are <strong className="text-[#A76024]">non-refundable</strong> once paid.
        </p>
        <p>
          These fees are based on gross revenue and are due regardless of franchisee performance, unless a specific waiver is granted in writing by the Franchisor.
        </p>
      </div>
    ),
  },
  {
    id: "equipment",
    title: "3. Equipment, Stock & Setup Costs",
    icon: Box,
    content: (
      <div className="space-y-4 font-mona text-sm text-[#2C1810]/80">
        <p>
          Any payments made to third-party vendors for equipment, interior design, or stock are subject to the terms of those individual suppliers and are not the responsibility of the Franchisor.
        </p>
        <p>
          If the Franchisee decides to cancel the franchise before launch, <strong className="text-[#A76024]">no refund will be issued</strong> for any invested setup costs.
        </p>
      </div>
    ),
  },
  {
    id: "termination",
    title: "4. Franchise Termination",
    icon: XCircle,
    content: (
      <>
        <p className="mb-4 font-mona text-sm text-[#2C1810]/80">
          If the franchise is terminated (voluntarily or involuntarily), the Franchisee is <strong className="text-[#A76024]">not entitled to a refund</strong> of any fees previously paid, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80">
          <li>Initial Franchise Fee</li>
          <li>Training Fees</li>
          <li>Technology Setup Charges</li>
          <li>Inventory or Materials Purchased</li>
        </ul>
      </>
    ),
  },
  {
    id: "exceptions",
    title: "5. Exceptions",
    icon: CheckCircle,
    content: (
      <>
        <p className="mb-4 font-mona text-sm text-[#2C1810]/80">
          In rare and exceptional circumstances, the Franchisor may offer a partial refund at its sole discretion, and only if:
        </p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80 mb-4">
          <li>No training or support has been provided yet</li>
          <li>The Franchisee cancels within a specific "cooling-off" period (if required by local franchise laws)</li>
        </ul>
        <p className="font-mona text-sm font-semibold text-[#2C1810]">
          All refund decisions will be made in writing and are final.
        </p>
      </>
    ),
  },
  {
    id: "dispute",
    title: "6. Dispute Resolution",
    icon: Scale,
    content: (
      <p className="font-mona text-sm text-[#2C1810]/80">
        Any refund-related disputes shall follow the dispute resolution process outlined in the Franchise Agreement. The Franchisee agrees to waive claims for refunds outside of what is explicitly stated in this policy.
      </p>
    ),
  },
];

function RefundPolicy() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);

  // Scrollspy to highlight active section in sidebar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const absoluteTop = top + window.scrollY;
          const absoluteBottom = bottom + window.scrollY;
          
          if (scrollPosition >= absoluteTop && scrollPosition <= absoluteBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#F6EEDF] font-mona text-[#2C1810]">
      <Navbar />

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-32 pb-16 text-center lg:pt-40 lg:pb-24">
        {/* Subtle Background Pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-20"
             style={{
               backgroundImage: "radial-gradient(circle at 2px 2px, #A76024 1px, transparent 0)",
               backgroundSize: "32px 32px"
             }}
        />
        
        <span className="relative font-allura text-3xl text-[#A76024] sm:text-4xl lg:text-5xl">
          Thatha Tea Franchise
        </span>
        <h1 className="relative mt-2 font-thunder text-5xl uppercase leading-[1] tracking-[-0.02em] text-[#2C1810] sm:text-6xl lg:text-8xl">
          Refund Policy
        </h1>
        <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-[#A76024]/30 bg-[#F6EEDF]/80 px-5 py-2 text-sm font-semibold tracking-wider text-[#A76024] backdrop-blur-sm">
          <FileText className="h-4 w-4" />
          <span>Effective Date: 01/01/2026</span>
        </div>
        <p className="relative mt-4 text-sm font-semibold uppercase tracking-widest text-[#2C1810]/60">
          Company Name: Thatha Tea
        </p>
      </section>

      {/* =========================================
          MAIN CONTENT AREA
      ========================================= */}
      <section className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-24 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
          
          {/* SIDEBAR NAVIGATION (Sticky on Desktop) */}
          <aside className="hidden w-[280px] shrink-0 lg:block">
            <div className="sticky top-32 rounded-3xl border border-[#A76024]/10 bg-white/60 p-6 shadow-xl shadow-[#2C1810]/5 backdrop-blur-md">
              <h3 className="mb-4 font-thunder text-xl uppercase tracking-wide text-[#2C1810]">
                Policy Sections
              </h3>
              <ul className="space-y-1">
                {SECTIONS.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-[#A76024] text-white shadow-md"
                            : "text-[#2C1810]/70 hover:bg-[#A76024]/10 hover:text-[#A76024]"
                        }`}
                      >
                        <section.icon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-[#A76024]/70"}`} />
                        <span className="line-clamp-2">{section.title}</span>
                        {isActive && <ChevronRight className="ml-auto h-4 w-4 shrink-0" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* CONTENT CARDS */}
          <div className="flex-1 space-y-8">
            {SECTIONS.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-32 rounded-3xl border border-[#A76024]/10 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all hover:shadow-md sm:p-10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#A76024]/10 text-[#A76024]">
                    <section.icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-thunder text-2xl uppercase tracking-wide text-[#2C1810] sm:text-3xl">
                    {section.title}
                  </h2>
                </div>
                
                <div className="font-mona">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default RefundPolicy;