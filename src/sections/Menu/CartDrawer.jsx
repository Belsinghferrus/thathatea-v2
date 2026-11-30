import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { ROUTES } from "../../constant/routes";

function CartDrawer() {
  const navigate = useNavigate();
  const {
    cartItems,
    cartTotals,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useShop();

  useEffect(() => {
    if (!isCartDrawerOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeCartDrawer();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartDrawerOpen, closeCartDrawer]);

  if (!isCartDrawerOpen) return null;

  const handleViewCart = () => {
    closeCartDrawer();
    navigate(ROUTES.CART);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="My Cart"
    >
      {/* Backdrop */}
      <div
        onClick={closeCartDrawer}
        className="fixed inset-0 bg-deep-coffee/45 backdrop-blur-[1px] transition-opacity"
      />

      {/* Right-Side Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-97.5 flex-col bg-white shadow-2xl">
        {/* Top Header */}
        <div className="flex shrink-0 items-center justify-between bg-caramel px-5 py-4 text-white">
          <h2 className="font-mona text-base font-bold tracking-tight">
            My Cart ({cartTotals?.itemCount || 0})
          </h2>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close cart"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        {/* Scrollable Product List */}
        <div className="flex-1 overflow-y-auto px-5">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF5EB] text-caramel">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <p className="mt-4 font-mona text-sm font-semibold text-deep-coffee">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-56 font-mona text-xs text-deep-coffee/60">
                Add your favourite treats from the menu to see them here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-dashed divide-[#E6D9C5]">
              {cartItems.map((item) => {
                const unitPrice = Number(item.price) || 0;
                const lineTotal = unitPrice * (item.quantity || 1);
                return (
                  <li key={item.id} className="flex items-start gap-3.5 py-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E6D9C5] bg-[#FAF5EB]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="px-1 text-center font-mona text-[10px] font-medium text-deep-coffee/60">
                          {item.name}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate font-mona text-sm font-bold text-deep-coffee">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 cursor-pointer rounded-md p-1 text-deep-coffee/45 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="mt-0.5 font-mona text-xs font-semibold text-caramel">
                        ₹{unitPrice.toFixed(2)} &times; {item.quantity} = ₹
                        {lineTotal.toFixed(2)}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-mona text-[11px] text-deep-coffee/60">
                          Unit: {item.unit || "piece"}
                        </span>

                        <div className="inline-flex h-7 items-center rounded-lg bg-caramel px-1 text-white shadow-xs">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-black/15"
                          >
                            <Minus className="h-3 w-3" strokeWidth={2.5} />
                          </button>
                          <span className="min-w-6 text-center font-mona text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-black/15"
                          >
                            <Plus className="h-3 w-3" strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Fixed Bottom Subtotal & CTA */}
        <div className="shrink-0 border-t border-[#E6D9C5] bg-white px-5 py-5">
          <div className="flex items-center justify-between">
            <span className="font-mona text-base font-bold text-deep-coffee">
              Sub Total
            </span>
            <span className="font-mona text-base font-bold text-deep-coffee">
              ₹{Number(cartTotals?.subtotal || 0).toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleViewCart}
            className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full bg-caramel px-7 py-3 font-mona text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-deep-coffee"
          >
            View Cart
          </button>
        </div>
      </aside>
    </div>
  );
}

export default CartDrawer;
