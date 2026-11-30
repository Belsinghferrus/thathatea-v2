import { ShoppingCart } from "lucide-react";
import { useShop } from "../../context/ShopContext";

function FloatingCartButton() {
  const { cartTotals, isCartDrawerOpen, openCartDrawer } = useShop();
  const itemCount = cartTotals?.itemCount || 0;
  const isVisible = itemCount > 0 && !isCartDrawerOpen;

  return (
    <button
      type="button"
      onClick={openCartDrawer}
      aria-label={`Open cart (${itemCount} items)`}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-6 bottom-6 z-40 flex h-15 w-15 cursor-pointer items-center justify-center rounded-full bg-caramel text-white shadow-[0_10px_28px_rgba(44,24,16,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-deep-coffee hover:shadow-[0_14px_32px_rgba(44,24,16,0.34)] active:scale-95 ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-75 opacity-0"
      }`}
    >
      <ShoppingCart className="h-6 w-6" strokeWidth={1.9} />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-deep-coffee px-1.5 font-mona text-[11px] font-bold text-white ring-2 ring-white">
          {itemCount}
        </span>
      )}
    </button>
  );
}

export default FloatingCartButton;
