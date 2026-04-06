export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-lg font-semibold text-white">
        No products found
      </p>
      <p className="mt-2 text-sm text-neutral-400">
        Try a different search or filter.
      </p>
    </div>
  );
}