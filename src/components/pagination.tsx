import Link from "next/link";

type Props = {
  currentPage: number;
  total: number;
  limit: number;
  search?: string;
  category?: string;
};

export default function Pagination({
  currentPage,
  total,
  limit,
  search,
  category,
}: Props) {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const createUrl = (page: number) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    params.set("page", String(page));
    return `/?${params.toString()}`;
  };

  return (
    <div className="mt-10 flex items-center justify-center gap-4">
      {currentPage > 1 && (
        <Link
          href={createUrl(currentPage - 1)}
          className="rounded-lg bg-neutral-800 px-4 py-2 text-sm"
        >
          Prev
        </Link>
      )}

      <span className="text-sm text-neutral-400">
        Page {currentPage} of {totalPages}
      </span>

      {currentPage < totalPages && (
        <Link
          href={createUrl(currentPage + 1)}
          className="rounded-lg bg-neutral-800 px-4 py-2 text-sm"
        >
          Next
        </Link>
      )}
    </div>
  );
}