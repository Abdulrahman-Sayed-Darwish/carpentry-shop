import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Banknote, FolderTree, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { Category } from "@/types/category.types";

interface ProductFiltersProps {
  categories: Category[];
  search: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onPriceApply: (min: string, max: string) => void;
  onClear: () => void;
}

export default function ProductFilters({
  categories,
  search,
  category,
  minPrice,
  maxPrice,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onPriceApply,
  onClear,
}: ProductFiltersProps) {
  const [priceError, setPriceError] = useState("");

  function handlePriceSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const min = String(data.get("minPrice") ?? "");
    const max = String(data.get("maxPrice") ?? "");

    if (min !== "" && max !== "" && Number(min) > Number(max)) {
      setPriceError("الحد الأدنى أكبر من الحد الأقصى");
      return;
    }
    setPriceError("");
    onPriceApply(min, max);
  }

  return (
    <form
      role="search"
      aria-label="تصفية المنتجات"
      className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-5 shadow-xs"
      onSubmit={handlePriceSubmit}
    >
      {/* Filters Header */}
      <div className="flex items-center justify-between border-b border-border/70 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <SlidersHorizontal aria-hidden="true" size={16} />
          </span>
          <h2 className="text-base font-bold text-text">تصفية النتائج</h2>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-danger transition-colors hover:bg-danger/10"
          >
            <RotateCcw aria-hidden="true" size={13} />
            <span>مسح الكل</span>
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-muted">
          <Search aria-hidden="true" size={14} className="text-primary" />
          <span>البحث السريع</span>
        </div>
        <Input
          label="بحث بالاسم"
          type="search"
          placeholder="ابحث عن قطعة معينة..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <hr className="border-border/60" />

      {/* Category Select */}
      <div className="space-y-2">
        <label
          htmlFor="category-filter"
          className="flex items-center gap-1.5 text-xs font-bold text-muted"
        >
          <FolderTree aria-hidden="true" size={14} className="text-primary" />
          <span>التصنيف</span>
        </label>
        <select
          id="category-filter"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="min-h-11 w-full rounded-xl border border-border bg-slate-50/60 px-3.5 text-sm font-medium text-text transition-colors hover:border-primary/40 focus:border-primary focus:bg-surface focus:outline-none"
        >
          <option value="">كل التصنيفات</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <hr className="border-border/60" />

      {/* Price Range Filter */}
      {/* key resets the uncontrolled inputs when filters are cleared or changed from the URL */}
      <fieldset
        key={`${minPrice ?? ""}-${maxPrice ?? ""}`}
        className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-slate-50/50 p-3.5"
      >
        <div className="flex items-center justify-between">
          <legend className="flex items-center gap-1.5 text-xs font-bold text-text">
            <Banknote aria-hidden="true" size={15} className="text-primary" />
            <span>نطاق السعر</span>
          </legend>
          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-muted ring-1 ring-border ring-inset">
            ج.م
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Input
            label="من"
            name="minPrice"
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="0"
            defaultValue={minPrice ?? ""}
          />
          <Input
            label="إلى"
            name="maxPrice"
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="الأقصى"
            defaultValue={maxPrice ?? ""}
          />
        </div>

        {priceError && (
          <p
            role="alert"
            className="rounded-lg bg-danger/10 px-2.5 py-1.5 text-xs font-medium text-danger"
          >
            {priceError}
          </p>
        )}

        <Button type="submit" variant="secondary" size="sm" className="w-full rounded-xl">
          تطبيق السعر
        </Button>
      </fieldset>

      {/* Bottom Clear Button */}
      {hasActiveFilters && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl text-danger hover:bg-danger/10 hover:text-danger"
        >
          <RotateCcw aria-hidden="true" size={15} />
          <span>مسح جميع الفلاتر</span>
        </Button>
      )}
    </form>
  );
}
