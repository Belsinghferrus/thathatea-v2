import signUpBgArt from "../../assets/images/sigin/Pasted 26-11-2026 at 18.57.35.png";
import signUpMascot from "../../assets/images/sigin/Pasted 26-11-2026 at 18.57.51.png";

function AuthIllustration() {
  return (
    <div className="relative flex min-h-[360px] w-full flex-col justify-between overflow-hidden bg-[#8E400A] p-7 sm:p-9 lg:min-h-full lg:p-10">
      {/* Background Storefront & Palm Silhouettes */}
      <img
        src={signUpBgArt}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Top-Left Heading & Description */}
      <div className="relative z-10 max-w-[270px]">
        <h1 className="font-thunder text-4xl leading-[0.95] tracking-tight text-white sm:text-[2.75rem]">
          Welcome
        </h1>
        <p className="mt-2 font-mona text-xs leading-snug text-white/90 sm:text-[13px]">
          Your favourite tea, your familiar taste, your happy place.
        </p>
      </div>

      {/* Namaste Mascot Bottom-Left */}
      <img
        src={signUpMascot}
        alt="Thatha Tea mascot welcoming guests"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-[62%] w-auto object-contain object-bottom-left sm:h-[66%] lg:h-[68%]"
      />
    </div>
  );
}

export default AuthIllustration;
