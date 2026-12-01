import { useState } from "react";
import { ExternalLink, X, Hammer } from "lucide-react";

// --- REPLACE THESE IMPORTS WITH YOUR ACTUAL IMAGE PATHS ---
import sectionBg from "../../assets/images/story/exp-bg.png"; 
// Left Card (Bakery)
import bakeryLogo from "../../assets/images/story/exp-left-logo.png";
import bakeryMascot from "../../assets/images/story/left-mascot.png";
import bakeryDeco from "../../assets/images/story/cupcake-deco.png";
// Right Card (Chai)
import chaiLogo from "../../assets/images/story/exp-right-logo.png";
import chaiMascot from "../../assets/images/story/right-mascot.png";
import chaiDeco from "../../assets/images/story/teapot.png";

function TwoExpressions() {
  // State to manage the modal: null = closed, object = open
  const [activeBrand, setActiveBrand] = useState(null);

  const handleOpenModal = (brandData) => {
    setActiveBrand(brandData);
    // Optional: Prevent background scrolling when modal is open
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setActiveBrand(null);
    // Restore background scrolling
    document.body.style.overflow = "unset";
  };

  return (
    <section className="relative w-full overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 z-0">
        <img 
          src={sectionBg} 
          alt="" 
          className="h-full w-full object-cover object-center" 
        />
        <div className="absolute inset-0 bg-warm-cream/10" />
      </div>

      {/* =========================================
          MAIN CONTENT CONTAINER
      ========================================= */}
      <div className="relative z-10 mx-auto w-full max-w-350 px-6 lg:px-12">
        
        {/* HEADER SECTION */}
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 className="font-thunder text-4xl uppercase leading-none tracking-[-0.02em] sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="text-deep-coffee">A Story, </span>
            <span className="text-caramel">Two Expressions</span>
          </h2>
          <p className="mt-4 max-w-2xl font-mona text-sm leading-relaxed text-deep-coffee/80 sm:text-base lg:text-lg">
            Different flavours. A shared soul. Explore our brands and the experiences we create.
          </p>
        </div>

        {/* 2-COLUMN GRID */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          
          {/* =========================================
              LEFT CARD: BAKERY
          ========================================= */}
          <div className="relative flex min-h-100 flex-col overflow-hidden rounded-2xl bg-[#FCF7F0]">
            <div className="relative z-20 p-8 sm:p-12">
              <img 
                src={bakeryLogo} 
                alt="Thatha Bread & Bakery" 
                className="mb-6 h-16 w-auto object-contain sm:h-20" 
              />
              <p className="max-w-70 font-mona text-sm leading-relaxed text-deep-coffee/80 sm:text-base">
                Freshly baked goodness, familiar flavours, and the warmth in a neighbourhood bakery.
              </p>
              <button
                type="button"
                onClick={() => handleOpenModal({
                  name: "Thatha Bread & Bakery",
                  logo: bakeryLogo,
                  mascot: bakeryMascot,
                  color: "bg-[#A76024]"
                })}
                className="group cursor-pointer relative z-30 mt-6 inline-flex items-center gap-2.5 rounded-xl bg-caramel px-6 py-3 font-mona text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-coffee hover:shadow-lg sm:text-sm"
              >
                Visit Us
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Bottom Absolute Images */}
            <img 
              src={bakeryDeco} 
              alt="" 
              className="absolute -bottom-10 -left-15 z-10 w-40 object-contain object-bottom-left opacity-80 sm:w-56" 
            />
            <img 
              src={bakeryMascot} 
              alt="Bakery Mascot" 
              className="absolute -bottom-4 -right-4 z-20 w-65 object-contain object-bottom sm:-bottom-6 sm:-right-6 sm:w-80 lg:w-87.5" 
            />
          </div>

          {/* =========================================
              RIGHT CARD: CHAI
          ========================================= */}
          <div className="relative flex min-h-100 flex-col overflow-hidden rounded-2xl bg-[#FCF7F0] ">
            <div className="relative z-20 p-8 sm:p-12">
              <img 
                src={chaiLogo} 
                alt="Thatha Chai" 
                className="mb-6 h-16 w-auto object-contain sm:h-20" 
              />
              <p className="max-w-70 font-mona text-sm leading-relaxed text-deep-coffee/80 sm:text-base">
                A modern expression of India's chai culture, bringing people together over a simple cup of tea.
              </p>
              <button
                type="button"
                onClick={() => handleOpenModal({
                  name: "Thatha Chai",
                  logo: chaiLogo,
                  mascot: chaiMascot,
                  color: "bg-[#2C1810]"
                })}
                className="group relative cursor-pointer z-30 mt-6 inline-flex items-center gap-2.5 rounded-xl bg-caramel px-6 py-3 font-mona text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-coffee hover:shadow-lg sm:text-sm"
              >
                Visit Us
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Bottom Absolute Images */}
            <img 
              src={chaiDeco} 
              alt="" 
              className="absolute -bottom-10 -left-10 z-10 w-36 object-contain object-bottom-left opacity-80 sm:w-48" 
            />
            <img 
              src={chaiMascot} 
              alt="Chai Mascot" 
              className="absolute -bottom-4 -right-4 z-20 w-65 object-contain object-bottom sm:-bottom-6 sm:-right-6 sm:w-80 lg:w-87.5" 
            />
          </div>

        </div>
      </div>

      {/* =========================================
          MODAL / POPUP
      ========================================= */}
      {activeBrand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[#2C1810]/60 backdrop-blur-sm transition-opacity" 
            onClick={handleCloseModal}
          />

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-[#FCF7F0] shadow-2xl animate-in fade-in zoom-in duration-300">
            
            {/* Close Button */}
            <button 
              onClick={handleCloseModal}
              className="absolute right-4 top-4 z-20 rounded-full bg-white/50 p-2 text-deep-coffee backdrop-blur-md transition-colors hover:bg-[#A76024] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Top Section with Gradient & Mascot */}
            <div className={`relative flex h-48 items-center justify-center ${activeBrand.color}`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "24px 24px"
              }} />
              
              <img 
                src={activeBrand.mascot} 
                alt="Mascot" 
                className="absolute -bottom-6 h-40 object-contain drop-shadow-2xl" 
              />
            </div>

            {/* Bottom Content Section */}
            <div className="relative z-10 flex flex-col items-center px-8 pb-8 pt-6 text-center">
              <img 
                src={activeBrand.logo} 
                alt={activeBrand.name} 
                className="mb-4 h-12 object-contain" 
              />
              
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#A76024]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#A76024]">
                <Hammer className="h-3 w-3" />
                Coming Soon
              </div>
              
              <h3 className="mt-2 font-thunder text-3xl uppercase tracking-wide text-[#2C1810]">
                We're Baking Something New!
              </h3>
              
              <p className="mt-3 font-mona text-sm leading-relaxed text-[#2C1810]/70">
                Our dedicated website for <strong>{activeBrand.name}</strong> is currently under construction. We can't wait to share our full menu and online ordering experience with you very soon.
              </p>

              <button
                onClick={handleCloseModal}
                className="mt-6 w-full cursor-pointer rounded-xl bg-[#2C1810] py-3.5 font-mona text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#A76024]"
              >
                Got It
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

export default TwoExpressions;