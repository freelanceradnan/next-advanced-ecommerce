"use client";

import { closeCart, removeProduct, updateQuantity } from "@/app/Features/CartSlice";
import { RootState } from "@/app/store/store";

import { Delete, Trash2 } from "lucide-react";
import Image from "next/image";

import { useDispatch, useSelector } from "react-redux";

const CartBar = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);


  const subtotal = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleClose = () => {
    dispatch(closeCart());
  };

  if (!cart.isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 z-40 bg-black/40"
      />

      {/* Right-aligned sidebar */}
      <aside className="fixed top-0 right-0 z-50 flex h-screen w-80 flex-col bg-white p-6 shadow-xl sm:w-96">
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-lg font-semibold">Shopping Cart</h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded px-2 py-1 text-sm hover:bg-gray-100"
          >
            Close
          </button>
        </div>

        {/* Scrollable Cart Items */}
        <div className="mt-4 flex-1 overflow-y-auto">
          {cart.items.length === 0 ? (
            <p className="py-10 text-center text-sm text-gray-500">
              Your cart is empty.
            </p>
          ) : (
            cart.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 border-b border-gray-200 py-3"
              >
                {/* Product Image */}
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-gray-100 bg-gray-50">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name || "Product image"}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                {/* Product Info, Quantity & Price */}
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-sm font-medium text-gray-900">
                    {item.name}
                  </h2>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    {/* Quantity Controls */}
                   <div className="inline-flex items-center rounded-md border border-gray-300">
  <button
    type="button"
    aria-label="Decrease quantity"
    className="px-2.5 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100"
    onClick={() =>
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1,
        })
      )
    }
  >
    -
  </button>

  <span className="min-w-6 text-center text-sm font-medium text-gray-900">
    {item.quantity}
  </span>

  <button
    type="button"
    aria-label="Increase quantity"
    className="px-2.5 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100"
    onClick={() =>
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity + 1,
        })
      )
    }
  >
    +
  </button>
</div>

                    {/* Price */}
                    <div className="text-sm font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Delete Action */}
                <div className="shrink-0">
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    className="rounded-md p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                    onClick={()=>dispatch(removeProduct(item.id))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer (Total & Checkout) */}
        {cart.items.length > 0 && (
          <div className="border-t pt-4">
            <div className="mb-3 flex items-center justify-between text-base font-semibold">
              <span>Total:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="w-full rounded-md bg-blue-600 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartBar;