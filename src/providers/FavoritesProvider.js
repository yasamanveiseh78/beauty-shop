
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { status } = useSession();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFavorites = useCallback(async () => {
    if (status !== "authenticated") {
      setFavorites([]);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/users/favorites");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "دریافت علاقه‌مندی‌ها ناموفق بود.");
      }

      setFavorites(data.favorites || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchFavorites();
    } else if (status === "unauthenticated") {
      setFavorites([]);
    }
  }, [status, fetchFavorites]);

  const toggleFavorite = async (productId) => {
    if (status !== "authenticated") {
      toast.error("برای افزودن محصول به علاقه‌مندی‌ها ابتدا وارد حساب شوید.");
      return false;
    }

    const isFavorite = favorites.includes(productId);

    try {
      const response = await fetch("/api/users/favorites", {
        method: isFavorite ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "عملیات ناموفق بود.");
      }

      setFavorites(data.favorites || []);

      toast.success(
        isFavorite
          ? "محصول از علاقه‌مندی‌ها حذف شد."
          : "محصول به علاقه‌مندی‌ها اضافه شد."
      );

      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, loading, toggleFavorite, fetchFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites باید داخل FavoritesProvider استفاده شود.");
  }

  return context;
}
