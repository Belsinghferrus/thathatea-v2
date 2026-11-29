import { Search, ChevronDown, Coffee, Cookie, CakeSlice, Croissant, Utensils } from "lucide-react";

// Map category names to icons
const getCategoryIcon = (name) => {
  const lower = name.toLowerCase();
  if (lower.includes("cookie")) return Cookie;
  if (lower.includes("muffin") || lower.includes("cake")) return CakeSlice;
  if (lower.includes("bun")) return Croissant;
  if (lower.includes("other")) return Utensils;
  return Coffee;
};

export default function ProductFilters({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  showPopularSort,
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
      {/* Category Navigation Container */}
      <div
        role="tablist"
        aria-label="Bakery Categories"
        className="flex items-center gap-2.5 overflow-x-auto py-1 no-scrollbar"
      >
        <button
          onClick={() => onCategoryChange("all")}
          className={`flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4.5 py-2.5 font-mona text-xs font-semibold uppercase tracking-wider shadow-[0_4px_14px_rgba(44,24,16,0.06)] transition-colors duration-200 ${
            activeCategory === "all"
              ? "bg-[#9C5D28] text-white"
              : "bg-white text-[#5C4033] hover:bg-[#FBF4E8]"
          }`}
        >
          <Coffee className="h-4 w-4" />
          All
        </button>

        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.name);
          const idStr = String(cat.id);
          const isActive = activeCategory === idStr;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(idStr)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4.5 py-2.5 font-mona text-xs font-semibold uppercase tracking-wider shadow-[0_4px_14px_rgba(44,24,16,0.06)] transition-colors duration-200 ${
                isActive
                  ? "bg-[#9C5D28] text-white"
                  : "bg-white text-[#5C4033] hover:bg-[#FBF4E8]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Search & Sort */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="relative flex-1 lg:w-64">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-deep-coffee/50" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-full border border-caramel/20 bg-white/80 py-3 pl-11 pr-4 font-mona text-sm text-deep-coffee outline-none placeholder:text-deep-coffee/40 focus:border-[#9C5D28] focus:ring-2 focus:ring-[#9C5D28]/20"
          />
        </div>

        <div className="relative">
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value)}
            className="appearance-none cursor-pointer rounded-full border border-caramel/20 bg-white/80 py-3 pl-4 pr-10 font-mona text-sm font-medium text-deep-coffee outline-none focus:border-[#9C5D28] focus:ring-2 focus:ring-[#9C5D28]/20"
          >
            {showPopularSort && <option value="popular">Sort By : Popular</option>}
            <option value="default">Sort By : Default</option>
            <option value="price-low">Price : Low to High</option>
            <option value="price-high">Price : High to Low</option>
            <option value="name-asc">Name : A to Z</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9C5D28]" />
        </div>
      </div>
    </div>
  );
}