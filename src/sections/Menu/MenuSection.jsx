import { useEffect, useMemo, useState } from "react";
import {
  Coffee,
  Cookie,
  CakeSlice,
  Croissant,
  Utensils,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import sidebarIllustration from "../../assets/images/menu/menu-sidebar.png";
import sidebarBg from "../../assets/images/menu/menu-sidebar-bg.jpg";
import menuBg from "../../assets/images/menu/menu-bg.jpg";
import {
  getEffectivePrice,
  getProductCategoryId,
  hasPopularityData,
} from "../../services/productService";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";

const CATEGORY_ICON_MAP = {
  Cookies: Cookie,
  Muffin: CakeSlice,
  Bun: Croissant,
  Cakes: CakeSlice,
  Others: Utensils,
};

function getCategoryIcon(name) {
  return CATEGORY_ICON_MAP[String(name || "").trim()] || Coffee;
}

function MenuSection({
  products,
  categories,
  loading,
  error,
  onRetry,
  onQuickView,
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const itemsPerPage = isMobile ? 4 : 8;
  const showPopularSort = useMemo(
    () => hasPopularityData(products),
    [products]
  );

  const effectiveCategory = useMemo(() => {
    if (loading || activeCategory === "all") return activeCategory;
    const exists = categories.some((c) => String(c.id) === activeCategory);
    return exists ? activeCategory : "all";
  }, [categories, activeCategory, loading]);

  // Filter & Sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (effectiveCategory !== "all") {
      result = result.filter(
        (p) => String(getProductCategoryId(p)) === effectiveCategory
      );
    }

    const effectiveQuery = searchQuery.trim().toLowerCase();
    if (effectiveQuery) {
      result = result.filter(
        (p) =>
          String(p.name || "").toLowerCase().includes(effectiveQuery) ||
          String(p.description || "").toLowerCase().includes(effectiveQuery)
      );
    }

    if (sortOption === "price-low") {
      result.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortOption === "price-high") {
      result.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortOption === "name-asc") {
      result.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
    } else if (sortOption === "popular" && showPopularSort) {
      result.sort((a, b) => {
        const popA = Number(a.popularity ?? (a.is_popular ? 1 : 0));
        const popB = Number(b.popularity ?? (b.is_popular ? 1 : 0));
        return popB - popA;
      });
    }

    return result;
  }, [products, effectiveCategory, searchQuery, sortOption, showPopularSort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  // Filter Handlers
  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortOption(value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setSortOption("default");
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setCurrentPage(nextPage);
  };

  return (
    <section
      id="menu-catalog"
      className="relative w-full overflow-hidden bg-[#F4DFC4] pt-12 pb-28 sm:pt-14 lg:pb-36"
    >
      {/* Background Illustration */}
      <img
        src={menuBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-30 mix-blend-multiply"
      />

      <div className="relative z-10 mx-auto w-full max-w-360 px-6 lg:px-16">
        {/* Top Bar: Category Pills + Search + Sort */}
        <ProductFilters
          categories={categories}
          activeCategory={effectiveCategory}
          onCategoryChange={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          sortOption={sortOption}
          onSortChange={handleSortChange}
          showPopularSort={showPopularSort}
        />

        {/* Main Content: Left Sidebar + 4x2 Product Grid */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-stretch">
          {/* Desktop Left Sidebar (340px width, matches cards grid height) */}
          <aside className="hidden w-85 shrink-0 lg:flex">
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5E5CE] p-5 shadow-[0_8px_28px_rgba(44,24,16,0.08)]">
              <img
                src={sidebarBg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full origin-top scale-[1.22] object-cover object-top"
              />
              <ul className="relative z-10 space-y-1">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("all")}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left font-mona text-sm transition-colors ${
                      effectiveCategory === "all"
                        ? "bg-white font-semibold text-deep-coffee shadow-sm"
                        : "font-medium text-deep-coffee hover:bg-white/60"
                    }`}
                  >
                    <Coffee className="h-4 w-4 shrink-0 text-current" />
                    <span>All</span>
                  </button>
                </li>
                {categories.map((cat) => {
                  const Icon = getCategoryIcon(cat.name);
                  const idStr = String(cat.id);
                  const isSelected = effectiveCategory === idStr;
                  return (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => handleCategoryChange(idStr)}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left font-mona text-sm transition-colors ${
                          isSelected
                            ? "bg-white font-semibold text-deep-coffee shadow-sm"
                            : "font-medium text-deep-coffee hover:bg-white/60"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-current" />
                        <span>{cat.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Decorative Cake & Coffee Illustration */}
              <div className="relative z-10 mt-2 flex flex-col items-center px-1 pb-4">
                <img
                  src={sidebarIllustration}
                  alt="Pastry and cup of coffee illustration"
                  className="h-auto w-full max-w-60 object-contain mix-blend-multiply"
                />
                <p className="mt-1 text-center font-allura text-[32px] leading-tight text-caramel drop-shadow-[0_1px_2px_rgba(255,248,236,0.9)]">
                  Every cup has
                  <br />a story
                </p>
              </div>
            </div>
          </aside>

          {/* Right Area: Grid / Skeletons / Error / Empty + Pagination */}
          <div className="w-full min-w-0 flex-1">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
                {Array.from({ length: itemsPerPage }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-84.5 animate-pulse rounded-[20px] bg-white/60"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="flex min-h-90 flex-col items-center justify-center rounded-[28px] bg-white/75 px-6 py-12 text-center backdrop-blur-sm">
                <AlertCircle className="mb-3 h-10 w-10 text-caramel" />
                <h3 className="font-mona text-lg font-bold text-deep-coffee">
                  Unable to load menu items
                </h3>
                <p className="mt-1 max-w-md font-mona text-sm text-deep-coffee/70">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#9C5D28] px-6 py-2.5 font-mona text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-deep-coffee"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            ) : paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="grid"
                    onQuickView={onQuickView}
                  />
                ))}
              </div>
            ) : (
              <div className="flex min-h-90 flex-col items-center justify-center rounded-[28px] bg-white/75 px-6 py-12 text-center backdrop-blur-sm">
                <Coffee className="mb-3 h-10 w-10 text-[#9C5D28]/45" />
                <h3 className="font-mona text-lg font-bold text-deep-coffee">
                  No bakery products found
                </h3>
                <p className="mt-1 max-w-md font-mona text-sm text-deep-coffee/70">
                  Try adjusting your search keyword or switching category filters.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 cursor-pointer rounded-full bg-[#9C5D28] px-6 py-2.5 font-mona text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-deep-coffee"
                >
                  Show All Bakery Items
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Right-Aligned Circular Pagination Arrows (below Sidebar + Cards row) */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-7 flex items-center justify-end gap-2.5">
            <span className="mr-2 font-mona text-xs font-medium text-deep-coffee/65">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#9C5D28]/25 bg-white text-[#9C5D28] shadow-xs transition-colors hover:bg-[#9C5D28] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#9C5D28]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#9C5D28]/25 bg-white text-[#9C5D28] shadow-xs transition-colors hover:bg-[#9C5D28] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#9C5D28]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
      
      {/* Utility to hide scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  );
}

export default MenuSection;