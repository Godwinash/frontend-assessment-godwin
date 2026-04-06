"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type CategoryFilterProps = {
  categories: string[];
  defaultValue?: string;
};

export default function CategoryFilter({
  categories,
  defaultValue = "",
}: CategoryFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    params.delete("page");

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <select
      value={defaultValue}
      onChange={(e) => handleChange(e.target.value)}
      className="rounded-lg bg-neutral-900 px-4 py-3 text-sm outline-none"
    >
      <option value="">All categories</option>
      {categories.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}