"use client";

import { useRouter } from "next/navigation";
import { categories } from "@/data/recipes";

// The "Category" dropdown: picking an option opens that category's page.
export default function CategoryPicker() {
  const router = useRouter();

  return (
    <select
      defaultValue=""
      onChange={(e) => router.push(`/category/${e.target.value}`)}
      className="w-full rounded bg-white px-3 py-2 text-xs text-neutral-500 outline-none"
    >
      <option value="" disabled>
        Category
      </option>
      {categories.map((c) => (
        <option key={c.slug} value={c.slug}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
