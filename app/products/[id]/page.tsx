import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  image: string | null;
  stock: number;
  category: {
    id: string;
    name: string;
    slug: string;
  };
};

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const response = await fetch(
    `http://localhost:3000/api/products/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    return (
      <main className="min-h-screen bg-gray-50">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-6 py-4">
            <Link
              href="/"
              className="text-2xl font-bold text-green-700"
            >
              NexaMart
            </Link>
          </div>
        </header>

        <section className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h1 className="text-3xl font-bold">
            Product Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            The product you are looking for does not exist.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Back to Products
          </Link>
        </section>
      </main>
    );
  }

  const product: Product = await response.json();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold text-green-700"
          >
            NexaMart
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/products"
              className="text-gray-600 hover:text-green-700"
            >
              Products
            </Link>

            <Link
              href="/cart"
              className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
            >
              Cart
            </Link>
          </div>
        </div>
      </header>

      {/* Product */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Link
          href="/products"
          className="text-sm font-semibold text-green-700 hover:underline"
        >
          ← Back to Products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {/* Image */}
          <div className="flex min-h-[450px] items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="text-8xl font-bold text-green-700">
                {product.name.charAt(0)}
              </div>
            )}
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center">
            <p className="font-semibold text-green-700">
              {product.category.name}
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              {product.name}
            </h1>

            <p className="mt-5 text-3xl font-bold text-green-700">
              UGX {Number(product.price).toLocaleString()}
            </p>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              {product.description ||
                "No description available for this product."}
            </p>

            <div className="mt-6">
              {product.stock > 0 ? (
                <p className="font-medium text-green-700">
                  In stock: {product.stock}
                </p>
              ) : (
                <p className="font-medium text-red-600">
                  Out of stock
                </p>
              )}
            </div>

            {product.stock > 0 && (
              <div className="mt-8 max-w-md">
                <AddToCartButton
                  product={{
                    ...product,
                    description: product.description ?? "",
                    price: product.price,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8 text-center">
        <p className="font-bold text-green-700">
          NexaMart
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Your trusted online marketplace.
        </p>

        <p className="mt-4 text-sm text-gray-400">
          © 2026 NexaMart. All rights reserved.
        </p>
      </footer>
    </main>
  );
}