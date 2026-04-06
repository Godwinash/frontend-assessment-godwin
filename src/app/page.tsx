import { getCategories, getProducts } from "@/lib/api";
import ProductGrid from "@/components/product-grid";
import EmptyState from "@/components/empty-state";
import Pagination from "@/components/pagination";
import SearchBar from "@/components/search-bar";
import CategoryFilter from "@/components/category-filter";

type Props = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    page?: string;
  }>;
};

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category || "";
  const page = Number(params.page) || 1;

  const [data, categories] = await Promise.all([
    getProducts(search, category, page),
    getCategories(),
  ]);

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold">Product Explorer</h1>

        <div className="mb-6 grid gap-4 md:grid-cols-[1fr_220px]">
          <SearchBar defaultValue={search} />
          <CategoryFilter categories={categories} defaultValue={category} />
        </div>

        {data.products.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <ProductGrid products={data.products} />
            <Pagination
              currentPage={page}
              total={data.total}
              limit={data.limit}
              search={search}
              category={category}
            />
          </>
        )}
      </section>
    </main>
  );
}