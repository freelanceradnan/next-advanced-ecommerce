"use client";

import React from "react";

import { addProduct, openCart } from "@/app/Features/CartSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";

interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
}

interface CartBtnProps {
  product: Product;
  className?: string;
  children: React.ReactNode;
}

const CartBtn = ({ product, className, children }: CartBtnProps) => {
  const dispatch = useDispatch();
  //  const cart = useSelector((state:RootState) => state.cart);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        dispatch(addProduct(product))
        dispatch(openCart())
      }}
    >
      {children}
    </button>
  );
};

export default CartBtn;