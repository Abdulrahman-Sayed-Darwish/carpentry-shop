import { useState } from "react";
import type { SyntheticEvent } from "react";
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
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4"
      onSubmit={handlePriceSubmit}
    >
      <Input
        label="بحث بالاسم"
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <div>
        <label htmlFor="category-filter" className="mb-1 block text-sm font-medium">
          التصنيف
        </label>
        <select
          id="category-filter"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="min-h-11 w-full rounded-field border border-border bg-surface px-3"
        >
          <option value="">كل التصنيفات</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* key resets the uncontrolled inputs when filters are cleared or changed from the URL */}
      <fieldset key={`${minPrice ?? ""}-${maxPrice ?? ""}`} className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">السعر ({`ج.م`})</legend>
        <div className="flex gap-2">
          <Input
            label="من"
            name="minPrice"
            type="number"
            min={0}
            inputMode="numeric"
            defaultValue={minPrice ?? ""}
            className="flex-1"
          />
          <Input
            label="إلى"
            name="maxPrice"
            type="number"
            min={0}
            inputMode="numeric"
            defaultValue={maxPrice ?? ""}
            className="flex-1"
          />
        </div>
        {priceError && (
          <p role="alert" className="text-sm text-danger">
            {priceError}
          </p>
        )}
        <Button type="submit" variant="secondary" size="sm">
          تطبيق السعر
        </Button>
      </fieldset>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          مسح الفلاتر
        </Button>
      )}
    </form>
  );
}
