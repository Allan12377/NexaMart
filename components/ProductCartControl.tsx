"use client";

import {
  useCart,
  type CartProduct,
} from "@/components/CartProvider";

type ProductCartControlProps = {
  product: CartProduct;
};

export default function ProductCartControl({
  product,
}: ProductCartControlProps) {
  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const cartItem = cart.find(
    (item) => item.id === product.id
  );

  const quantity = cartItem?.quantity ?? 0;

  const canIncrease = quantity < product.stock;

  function handleAddToCart() {
    if (quantity === 0) {
      addToCart(product);
    }
  }

  return (
    <div className="w-full">
      {/* Quantity controls */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-600">
          Quantity
        </span>

        <div className="flex items-center overflow-hidden rounded-lg border border-gray-300">
          <button
            type="button"
            onClick={() => decreaseQuantity(product.id)}
            disabled={quantity === 0}
            className="flex h-9 w-9 items-center justify-center text-xl font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>

          <span className="flex h-9 w-10 items-center justify-center border-x border-gray-300 text-sm font-semibold">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => increaseQuantity(product.id)}
            disabled={!canIncrease}
            className="flex h-9 w-9 items-center justify-center text-xl font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to cart button */}
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={quantity > 0}
        className={`w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition ${
          quantity > 0
            ? "cursor-default bg-green-600"
            : "bg-green-700 hover:bg-green-800"
        }`}
      >
        {quantity > 0
          ? `Added to Cart (${quantity}) ✓`
          : "Add to Cart"}
      </button>

      {/* Stock */}
      <p className="mt-2 text-center text-xs text-gray-500">
        {product.stock - quantity} available
      </p>
    </div>
  );
}
