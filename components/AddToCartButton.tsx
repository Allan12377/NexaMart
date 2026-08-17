"use client";

import ProductCartControl from "@/components/ProductCartControl";
import type { CartProduct } from "@/components/CartProvider";

type AddToCartButtonProps = {
  product: CartProduct;
};

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  return <ProductCartControl product={product} />;
}