import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/items/${product.id}`}
      className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition hover:border-neutral-700 hover:bg-neutral-800/80"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-800">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
      </div>

      <div className="space-y-3 p-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-neutral-400">
            {product.category}
          </p>
          <h2 className="line-clamp-1 text-lg font-semibold text-white">
            {product.title}
          </h2>
        </div>

        <p className="line-clamp-2 text-sm text-neutral-400">
          {product.description}
        </p>

        <div className="flex items-center justify-between text-sm text-neutral-300">
          <span>${product.price}</span>
          <span>⭐ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}