import { getProductById } from "@/lib/api";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: `${product.title} | Checkit Product Explorer`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [
        {
          url: product.thumbnail,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProductDetail({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(id);

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto max-w-5xl px-4 py-10">
        <Link
          href="/"
          className="mb-6 inline-block text-sm text-neutral-400 hover:text-white"
        >
          ← Back to products
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-800">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold">{product.title}</h1>

            <p className="text-neutral-300">{product.description}</p>

            <div className="flex items-center gap-4 text-sm text-neutral-400">
              <span>⭐ {product.rating}</span>
              <span>Stock: {product.stock}</span>
            </div>

            <p className="text-2xl font-semibold">${product.price}</p>
          </div>
        </div>
      </section>
    </main>
  );
}