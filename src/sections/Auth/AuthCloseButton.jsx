import { X } from "lucide-react";

function AuthCloseButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close authentication"
      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FBF4E8]/85 text-deep-coffee/75 transition-all duration-200 hover:bg-[#F4E6D3] hover:text-deep-coffee focus:outline-2 focus:outline-offset-2 focus:outline-caramel lg:bg-transparent lg:hover:bg-deep-coffee/8 ${className}`}
    >
      <X className="h-5 w-5" strokeWidth={1.9} />
    </button>
  );
}

export default AuthCloseButton;
