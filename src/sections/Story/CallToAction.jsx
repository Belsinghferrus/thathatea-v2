import { ArrowUpRight } from "lucide-react";

// --- REPLACE THESE IMPORTS WITH YOUR ACTUAL IMAGE PATHS ---
// Left Side Background Image
import ctaLeftBg from "../../assets/images/story/cta-left.png";
// Right Side Image
import imgShop from "../../assets/images/story/cta-right.png";

function CallToAction() {
  return (
    // Section is 80vh on desktop, and flex-row on large screens
    <section className="flex w-full flex-col lg:h-[80vh] lg:min-h-[80vh] lg:flex-row">

      <div className="relative flex w-full flex-col justify-center overflow-hidden bg-[#FADEBE] px-8 py-20 sm:px-16 lg:w-1/2 lg:px-20 xl:px-28">
        
        {/* Left Background Image (Elements anchored to the right) */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-bottom-right bg-no-repeat opacity-100 lg:bg-cover lg:bg-right"
          style={{ backgroundImage: `url(${ctaLeftBg})` }}
        />

        {/* Left Content Container */}
        <div className="relative z-20 flex w-full max-w-112.5 flex-col items-start lg:min-h-135">
          <h2 className="font-thunder text-5xl font-normal uppercase leading-none tracking-[-0.02em] text-deep-coffee sm:text-6xl lg:text-7xl xl:text-[5rem]">
            Your<br />Favourite<br />Cup is<br />Waiting.
          </h2>
          
          <p className="mt-6 font-mona text-sm font-normal leading-relaxed text-deep-coffee/80 sm:text-base lg:text-lg">
            Freshly prepared treats, delicious tea and a welcoming place. Come experience the warmth of Thatha Tea.
          </p>

          <div className="mt-8 lg:mt-auto lg:pt-8">
            <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-caramel px-6 py-3.5 font-mona text-xs font-semibold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-deep-coffee lg:px-8 lg:py-4 lg:text-sm">
              Explore Menu
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-5 lg:w-5" />
            </button>
          </div>
        </div>
      </div>


      <div className="relative flex w-full flex-col justify-center overflow-hidden bg-deep-coffee px-8 py-20 sm:px-16 lg:w-1/2 lg:px-20 xl:px-28">
        
        {/* Right Content Container */}
        <div className="relative z-20 flex w-full max-w-112.5 flex-col items-start lg:min-h-135">
          <h2 className="font-thunder text-5xl font-normal uppercase leading-none tracking-[-0.02em] text-[#FADEBE] sm:text-6xl lg:text-7xl xl:text-[5rem]">
            Be Part of<br />Our<br />Growing<br />Story.
          </h2>
          
          <p className="mt-6 font-mona text-sm font-normal leading-relaxed text-soft-ivory/80 sm:text-base lg:text-lg">
            Bring the Thatha Tea experience to your city. Let&apos;s create something meaningful together.
          </p>

          <div className="mt-8 lg:mt-auto lg:pt-8">
            <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-caramel px-6 py-3.5 font-mona text-xs font-semibold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-soft-ivory hover:text-deep-coffee lg:px-8 lg:py-4 lg:text-sm">
              Franchise Enquiry
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-5 lg:w-5" />
            </button>
          </div>
        </div>

        {/* Right PNG Image (Absolute bottom right) */}
        <div className="pointer-events-none absolute bottom-0 right-0 z-10 w-full max-w-75  sm:max-w-75 lg:max-w-75 xl:max-w-112.5">
          <img 
            src={imgShop} 
            alt="Thatha Tea Shop" 
            className="h-auto w-full object-contain object-bottom-right" 
          />
        </div>

      </div>

    </section>
  );
}

export default CallToAction;