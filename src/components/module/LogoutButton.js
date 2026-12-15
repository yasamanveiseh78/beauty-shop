
"use client";

import { signOut } from "next-auth/react";
import Swal from "sweetalert2";

function LogoutButton() {
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "خروج از حساب",
      text: "آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "بله، خارج شو",
      cancelButtonText: "انصراف",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#7B263F",
      reverseButtons: true,
      focusCancel: true,
    });

    if (result.isConfirmed) {
      await signOut({ callbackUrl: "/signin" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="cursor-pointer rounded-lg bg-[#F3DDE4] px-4 py-3 text-sm font-semibold text-[#7B263F] transition hover:bg-[#7B263F] hover:text-white"
    >
      خروج از حساب
    </button>
  );
}

export default LogoutButton;
