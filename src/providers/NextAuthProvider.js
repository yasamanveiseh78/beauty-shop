
"use client";

import { SessionProvider } from "next-auth/react";
import { FavoritesProvider } from "@/providers/FavoritesProvider";

function NextAuthProvider({ children }) {
  return (
    <SessionProvider>
      <FavoritesProvider>{children}</FavoritesProvider>
    </SessionProvider>
  );
}

export default NextAuthProvider;
