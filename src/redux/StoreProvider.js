"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/redux/store";
import { setCart } from "@/redux/features/cart/cartSlice";

export default function StoreProvider({ children }) {
  const [store] = useState(() => makeStore());
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("beauty-shop-cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          store.dispatch(setCart(parsedCart));
        }
      }
    } catch {
      localStorage.removeItem("beauty-shop-cart");
    }

    setIsHydrated(true);
  }, [store]);

  useEffect(() => {
    if (!isHydrated) return;

    const unsubscribe = store.subscribe(() => {
      const cartItems = store.getState().cart.cartItems;

      try {
        localStorage.setItem(
          "beauty-shop-cart",
          JSON.stringify(cartItems)
        );
      } catch {}
    });

    return unsubscribe;
  }, [store, isHydrated]);

  return <Provider store={store}>{children}</Provider>;
}