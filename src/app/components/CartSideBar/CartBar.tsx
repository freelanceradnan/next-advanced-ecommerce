"use client";

import React from "react";

interface CartBarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const CartBar = ({ isOpen = true, onClose }: CartBarProps) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Optional backdrop */}
      {onClose && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      {/* Right-aligned sidebar */}
      <aside className="fixed top-0 right-0 z-50 h-screen w-80 sm:w-96 overflow-y-auto bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-lg font-semibold">Shopping Cart</h2>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded px-2 py-1 text-sm hover:bg-gray-100"
            >
              Close
            </button>
          )}
        </div>

        <div className="mt-4">
          {/* Cart items go here */}
        </div>
      </aside>
    </>
  );
};

export default CartBar;