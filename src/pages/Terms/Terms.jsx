import React, { useState, useEffect } from "react";
import {
  FileSignature,
  BadgePercent,
  CalendarClock,
  GraduationCap,
  Palette,
  Truck,
  ShieldCheck,
  Megaphone,
  XOctagon,
  LogOut,
  Lock,
  Scale,
  BookOpen,
  FileText,
  ChevronRight,
} from "lucide-react";
import Navbar from "../../components/Navbar"; 
import Footer from "../../components/Footer"; 

const SECTIONS = [
  {
    id: "grant",
    title: "1. Grant of Franchise",
    icon: FileSignature,
    content: (
      <p className="font-mona text-sm leading-relaxed text-[#2C1810]/80">
        The Franchisor grants the Franchisee a <strong className="text-[#A76024]">non-exclusive, non-transferable license</strong> to operate a Thatha Tea outlet at the agreed location under the brand and business model of the Franchisor.
      </p>
    ),
  },
  {
    id: "fees",
    title: "2. Franchise Fee and Royalties",
    icon: BadgePercent,
    content: (
      <ul className="list-disc pl-5 space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <li>
          An initial, <strong className="text-[#A76024]">non-refundable</strong> franchise fee of <span className="italic">[Amount]</span> is payable upon signing this Agreement.
        </li>
        <li>
          Ongoing royalty fees of <strong className="text-[#A76024]">5% of monthly gross sales</strong> are to be paid by the 5th of each month.
        </li>
      </ul>
    ),
  },
  {
    id: "term",
    title: "3. Term and Renewal",
    icon: CalendarClock,
    content: (
      <ul className="list-disc pl-5 space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <li>The initial term of this Agreement is <strong className="text-[#A76024]">2 years</strong>.</li>
        <li>Renewal is subject to mutual agreement and performance review, with an applicable renewal fee of 20%.</li>
      </ul>
    ),
  },
  {
    id: "training",
    title: "4. Training and Support",
    icon: GraduationCap,
    content: (
      <div className="space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <p>The Franchisor shall provide initial training covering operations, marketing, and customer service.</p>
        <p>Ongoing support will be available for the duration of the Agreement, including operational guidance and periodic audits.</p>
      </div>
    ),
  },
  {
    id: "brand",
    title: "5. Brand Usage",
    icon: Palette,
    content: (
      <ul className="list-disc pl-5 space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <li>The Franchisee must use all brand elements (logos, recipes, marketing materials) as per Franchisor guidelines.</li>
        <li className="font-semibold text-[#2C1810]">Unauthorized modification of branding or menu is strictly prohibited.</li>
      </ul>
    ),
  },
  {
    id: "sourcing",
    title: "6. Product Sourcing",
    icon: Truck,
    content: (
      <p className="font-mona text-sm leading-relaxed text-[#2C1810]/80">
        Franchisee agrees to purchase core products and ingredients <strong className="text-[#A76024]">only from authorized suppliers</strong> or directly from the Franchisor.
      </p>
    ),
  },
  {
    id: "standards",
    title: "7. Operational Standards",
    icon: ShieldCheck,
    content: (
      <div className="space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <p>Franchisee must maintain the hygiene, quality, and customer service standards prescribed by the Franchisor.</p>
        <p>Regular inspections may be conducted.</p>
      </div>
    ),
  },
  {
    id: "marketing",
    title: "8. Marketing and Promotion",
    icon: Megaphone,
    content: (
      <ul className="list-disc pl-5 space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <li>Franchisee must participate in national and regional marketing campaigns initiated by the Franchisor.</li>
        <li>A local marketing budget of <strong className="text-[#A76024]">10% of monthly gross sales</strong> must be allocated.</li>
      </ul>
    ),
  },
  {
    id: "termination",
    title: "9. Termination",
    icon: XOctagon,
    content: (
      <>
        <p className="mb-4 font-mona text-sm leading-relaxed text-[#2C1810]/80">
          This Agreement may be terminated under the following conditions:
        </p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm leading-relaxed text-[#2C1810]/80">
          <li>Breach of contract</li>
          <li>Non-payment of fees or royalties</li>
          <li>Failure to meet performance standards</li>
          <li>Voluntary closure or insolvency</li>
        </ul>
      </>
    ),
  },
  {
    id: "post-term",
    title: "10. Post-Term Obligations",
    icon: LogOut,
    content: (
      <>
        <p className="mb-4 font-mona text-sm leading-relaxed text-[#2C1810]/80">Upon termination:</p>
        <ul className="list-disc pl-5 space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
          <li>Franchisee must cease using the brand name and return all proprietary materials.</li>
          <li>
            <strong className="text-[#A76024]">Non-compete clause</strong> applies for 2 years within 50 kilometers/miles of the location.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "11. Confidentiality",
    icon: Lock,
    content: (
      <p className="font-mona text-sm leading-relaxed text-[#2C1810]/80">
        Franchisee agrees to maintain confidentiality of all trade secrets, recipes, and business strategies shared during and after the term of the Agreement.
      </p>
    ),
  },
  {
    id: "dispute",
    title: "12. Dispute Resolution",
    icon: Scale,
    content: (
      <p className="font-mona text-sm leading-relaxed text-[#2C1810]/80">
        Any disputes arising from this Agreement shall be resolved through mediation. If unresolved, the matter will be settled in the courts of <span className="italic font-semibold">Karnataka</span>.
      </p>
    ),
  },
  {
    id: "misc",
    title: "13. Miscellaneous",
    icon: BookOpen,
    content: (
      <ul className="list-disc pl-5 space-y-3 font-mona text-sm leading-relaxed text-[#2C1810]/80">
        <li>This Agreement represents the entire understanding between the parties.</li>
        <li>No amendment or waiver shall be valid unless in writing and signed by both parties.</li>
      </ul>
    ),
  },
];

function TermsConditions() {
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
        <h1 className="relative mt-2 font-thunder text-5xl  uppercase leading-[0.9] tracking-[-0.02em] text-[#2C1810] sm:text-6xl lg:text-8xl">
          Terms & Conditions
        </h1>
        <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-[#A76024]/30 bg-[#F6EEDF]/80 px-5 py-2 text-sm font-semibold tracking-wider text-[#A76024] backdrop-blur-sm">
          <FileText className="h-4 w-4" />
          <span>Last Updated: 01/01/2026</span>
        </div>
        
        {/* Intro Text */}
        <div className="relative mt-8 max-w-3xl rounded-2xl bg-white/40 p-6 backdrop-blur-sm border border-[#A76024]/10">
          <p className="font-mona text-sm leading-relaxed text-[#2C1810]/80 sm:text-base">
            These Terms and Conditions set forth the rights, obligations, and responsibilities between the Franchisee and <strong className="text-[#A76024]">Thatha Tea</strong>, a company incorporated under the laws of India/Karnataka, having its principal place of business at 17/1, Saint Thomas Town, Kammanahalli, Bengaluru, KA 560084.
          </p>
        </div>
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
                Agreement Sections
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

export default TermsConditions;