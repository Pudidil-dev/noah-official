"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { ProductCard } from "@/components/cards/ProductCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { products, productCategories, sortOptions, type ProductCategory } from "@/data/products";
import { formatRupiah } from "@/lib/utils";

const PRICE_MAX = 2000000;
type CategoryFilter = ProductCategory | "all";

export function TokoClient() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [sort, setSort] = useState<string>("newest");

  const filtered = useMemo(() => {
    let list = products.slice();
    if (category !== "all") list = list.filter((p) => p.category === category);
    list = list.filter((p) => p.price <= maxPrice);
    list.sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      return 0;
    });
    return list;
  }, [category, maxPrice, sort]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <aside className="lg:col-span-3 space-y-8 lg:sticky lg:top-32">
        <div>
          <p className="label-eyebrow mb-4 flex items-center gap-2">
            <Filter className="h-3.5 w-3.5" /> Kategori
          </p>
          <ul className="space-y-1">
            {productCategories.map((c) => {
              const isActive = category === c.id;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setCategory(c.id as CategoryFilter)}
                    className={
                      "group flex items-center justify-between w-full py-2.5 text-body cursor-pointer transition-colors " +
                      (isActive ? "text-brand font-medium" : "text-ink/80 hover:text-ink")
                    }
                  >
                    <span className="flex items-center gap-2">
                      {c.label}
                      {isActive && <span className="h-1 w-1 rounded-full bg-brand" />}
                    </span>
                    <span className="text-label uppercase tracking-[0.18em] text-muted-fg tabular-nums">
                      {c.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="space-y-4">
          <p className="label-eyebrow">Rentang Harga</p>
          <div className="flex items-center justify-between text-body-sm text-muted tabular-nums">
            <span>{formatRupiah(0)}</span>
            <span>{formatRupiah(maxPrice)}</span>
          </div>
          <input
            type="range"
            min={250000}
            max={PRICE_MAX}
            step={50000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
            aria-label="Filter rentang harga"
            className="w-full accent-brand cursor-pointer"
          />
        </div>
      </aside>

      <div className="lg:col-span-9 space-y-8">
        <div className="flex items-center justify-between">
          <p className="text-body text-muted">
            <span className="text-ink font-medium tabular-nums">{filtered.length}</span> produk
          </p>
          <div className="w-44">
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger>
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((o) => (
                  <SelectItem key={o.id} value={o.id}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="border border-dashed border-line rounded-md p-16 text-center text-muted">
            Tidak ada produk yang cocok dengan filter saat ini.
          </div>
        )}
      </div>
    </div>
  );
}
