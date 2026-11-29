import React, { useState, useEffect } from "react";
import {
  User,
  Briefcase,
  Globe,
  ShieldCheck,
  Scale,
  Cookie,
  Baby,
  RefreshCw,
  Mail,
  FileText,
  ChevronRight
} from "lucide-react";

// --- REPLACE THESE IMPORTS WITH YOUR ACTUAL IMAGE PATHS ---
import bgImage from "../../assets/images/paper-bg.webp";
import teaSketch from "../../assets/images/coffee-sketch.png";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const SECTIONS = [
  {
    id: "info-collect",
    title: "1. Information We Collect",
    icon: User,
    content: (
      <>
        <p className="mb-4">We may collect the following types of information:</p>
        <div className="space-y-6">
          <div>
            <h4 className="font-thunder text-lg mb-2 text-[#2C1810]">A. Personal Information</h4>
            <ul className="list-disc pl-5 space-y-1 font-mona text-sm text-[#2C1810]/80">
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Mailing Address</li>
              <li>Payment Information (for purchases or franchise fees)</li>
              <li>Date of Birth (if applicable)</li>
              <li>Government-issued IDs (for franchise applications)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-thunder text-lg mb-2 text-[#2C1810]">B. Franchise Application Data</h4>
            <ul className="list-disc pl-5 space-y-1 font-mona text-sm text-[#2C1810]/80">
              <li>Business Background</li>
              <li>Financial Information</li>
              <li>References</li>
            </ul>
          </div>
          <div>
            <h4 className="font-thunder text-lg mb-2 text-[#2C1810]">C. Website and App Usage Data</h4>
            <ul className="list-disc pl-5 space-y-1 font-mona text-sm text-[#2C1810]/80">
              <li>IP Address</li>
              <li>Device Information</li>
              <li>Browser Type</li>
              <li>Pages Visited</li>
              <li>Cookies and tracking data (see below)</li>
            </ul>
          </div>
        </div>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    icon: Globe,
    content: (
      <>
        <p className="mb-4">We may use your information for purposes such as:</p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80">
          <li>Processing franchise inquiries and applications</li>
          <li>Managing franchise operations and support</li>
          <li>Fulfilling customer orders and transactions</li>
          <li>Improving our products, services, and customer experience</li>
          <li>Sending marketing communications (with your consent)</li>
          <li>Conducting internal analysis and research</li>
          <li>Ensuring compliance with legal obligations</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing-info",
    title: "3. Sharing Your Information",
    icon: Briefcase,
    content: (
      <>
        <p className="mb-4">We do not sell your personal data. We may share your information in the following cases:</p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80">
          <li><strong>With Franchisees:</strong> For customer service or fulfillment in your area</li>
          <li><strong>With Service Providers:</strong> Payment processors, marketing platforms, IT support, etc.</li>
          <li><strong>Legal Compliance:</strong> To comply with applicable laws or government requests</li>
          <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-security",
    title: "4. Data Security",
    icon: ShieldCheck,
    content: (
      <>
        <p className="mb-4">We use industry-standard security measures to protect your information, including:</p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80">
          <li>SSL encryption</li>
          <li>Secure servers</li>
          <li>Access control protocols</li>
        </ul>
        <p className="mt-4 font-mona text-sm text-[#2C1810]/80 italic">
          However, no data transmission over the internet or method of storage is 100% secure.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "5. Your Rights and Choices",
    icon: Scale,
    content: (
      <>
        <p className="mb-4">Depending on your location (e.g., GDPR, CCPA), you may have the right to:</p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80">
          <li>Access the personal information we hold about you</li>
          <li>Request corrections or deletions</li>
          <li>Opt out of marketing communications</li>
          <li>Restrict or object to certain processing</li>
          <li>Withdraw consent at any time</li>
        </ul>
        <p className="mt-4 font-mona text-sm text-[#2C1810]/80">
          To exercise these rights, please contact us at: <a href="mailto:info@thathatea.com" className="text-[#A76024] underline">info@thathatea.com</a>
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "6. Cookies and Tracking Technologies",
    icon: Cookie,
    content: (
      <>
        <p className="mb-4">Our website uses cookies and similar technologies to:</p>
        <ul className="list-disc pl-5 space-y-2 font-mona text-sm text-[#2C1810]/80">
          <li>Remember user preferences</li>
          <li>Analyze website traffic</li>
          <li>Deliver targeted advertisements (where applicable)</li>
        </ul>
        <p className="mt-4 font-mona text-sm text-[#2C1810]/80">
          You can control cookies through your browser settings.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "7. Children's Privacy",
    icon: Baby,
    content: (
      <p className="font-mona text-sm text-[#2C1810]/80">
        Our services are not directed at individuals under the age of 13. We do not knowingly collect data from children without parental consent.
      </p>
    ),
  },
  {
    id: "changes",
    title: "8. Changes to This Policy",
    icon: RefreshCw,
    content: (
      <p className="font-mona text-sm text-[#2C1810]/80">
        We may update this Privacy Policy periodically. Any changes will be posted on this page with an updated effective date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "9. Contact Us",
    icon: Mail,
    content: (
      <p className="font-mona text-sm text-[#2C1810]/80">
        If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
        <br /><br />
        <a href="mailto:info@thathatea.com" className="inline-flex items-center gap-2 rounded-lg bg-[#2C1810] px-6 py-3 text-white font-semibold transition-colors hover:bg-[#A76024]">
          <Mail className="h-4 w-4" /> info@thathatea.com
        </a>
      </p>
    ),
  },
];

function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);

  // Optional: Scrollspy to highlight active section in sidebar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // Offset for navbar
      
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


    <>
    
    <Navbar />
    <div className="relative min-h-screen w-full bg-[#F6EEDF] overflow-hidden font-mona text-[#2C1810]">
      
      {/* =========================================
          BACKGROUND IMAGES
      ========================================= */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* Paper Texture */}
        <img
          src={bgImage}
          alt=""
          className="h-full w-full object-cover opacity-60 mix-blend-multiply"
        />
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F6EEDF]/80 via-transparent to-[#F6EEDF]/90" />
      </div>

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative z-10 flex flex-col items-center justify-center px-6 pt-32 pb-16 text-center lg:pt-40 lg:pb-24">
        <span className="font-allura text-3xl text-[#A76024] sm:text-4xl lg:text-5xl">
          Thatha Tea
        </span>
        <h1 className="mt-2 font-thunder text-5xl uppercase leading-[1] tracking-[-0.02em] text-[#2C1810] sm:text-6xl lg:text-8xl">
          Privacy Policy
        </h1>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#A76024]/30 bg-[#F6EEDF]/80 px-5 py-2 text-sm font-semibold tracking-wider text-[#A76024] backdrop-blur-sm">
          <FileText className="h-4 w-4" />
          <span>Effective Date: 01/01/2026</span>
        </div>
        
        <p className="mt-8 max-w-2xl font-mona text-base leading-relaxed text-[#2C1810]/80 sm:text-lg">
          At Thatha Tea, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, disclose, and protect your information when you interact with us through our website, stores, mobile applications, or franchise-related services.
        </p>

        {/* Decorative Tea Sketch */}
        <div className="pointer-events-none absolute -bottom-10 right-0 z-0 w-64 opacity-20 mix-blend-multiply lg:right-20 lg:top-10 lg:w-96">
          <img src={teaSketch} alt="" className="h-auto w-full object-contain" />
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
                Table of Contents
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
                        <span className="line-clamp-1">{section.title}</span>
                        {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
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
                
                <div className="font-mona text-[#2C1810]/80">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>

    </div>

    <Footer />
    
    </>
   
  );
}

export default PrivacyPolicy;