
"use client";

import { useEffect, useState } from "react";

import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import AddressForm from "@/components/module/AddressForm";

function AddressesPage() {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function getAddresses() {
      try {
        const response = await fetch("/api/users/addresses");
        const result = await response.json();

        if (!response.ok) {
          setError(result.message || "دریافت آدرس‌ها انجام نشد.");
          return;
        }

        setAddresses(result.addresses || []);
      } catch (error) {
        console.error("Get Addresses Error:", error);
        setError("ارتباط با سرور برقرار نشد.");
      } finally {
        setLoading(false);
      }
    }

    getAddresses();
  }, []);

  function handleAddAddress() {
    setEditingAddress(null);
    setSuccess("");
    setError("");
    setShowForm(true);
  }

  function handleEditAddress(address) {
    setEditingAddress(address);
    setSuccess("");
    setError("");
    setShowForm(true);
  }

  function handleCloseForm() {
    setShowForm(false);
    setEditingAddress(null);
  }

  function handleAddressSaved(newAddresses) {
    setAddresses(newAddresses);
    setSuccess(
      editingAddress
        ? "آدرس با موفقیت ویرایش شد."
        : "آدرس با موفقیت ثبت شد."
    );
    setError("");
  }

  async function handleDeleteAddress(addressId) {
    const result = await Swal.fire({
      title: "حذف آدرس؟",
      text: "آیا مطمئنی که می‌خواهی این آدرس را حذف کنی؟ این عملیات قابل بازگشت نیست.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "بله، حذف شود",
      cancelButtonText: "انصراف",
      reverseButtons: true,
      focusCancel: true,
      buttonsStyling: false,
      customClass: {
        popup: "rounded-2xl",
        title: "text-lg font-bold text-gray-800",
        htmlContainer: "text-sm text-gray-500",
        confirmButton:
          "cursor-pointer rounded-xl bg-red-600 px-5 py-3 text-sm font-medium text-white hover:bg-red-700 mx-2",
        cancelButton:
          "cursor-pointer rounded-xl bg-gray-100 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-200 mx-2",
      },
    });

    if (!result.isConfirmed) return;

    try {
      const response = await fetch("/api/users/addresses", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ addressId }),
      });

      const data = await response.json();

      if (!response.ok) {
        await Swal.fire({
          icon: "error",
          title: "حذف انجام نشد",
          text: data.message || "مشکلی در حذف آدرس پیش آمد.",
          confirmButtonText: "متوجه شدم",
          confirmButtonColor: "#7B263F",
        });
        return;
      }

      setAddresses(data.addresses || []);
      setSuccess("آدرس با موفقیت حذف شد.");
      setError("");

      await Swal.fire({
        icon: "success",
        title: "آدرس حذف شد!",
        text: "آدرس موردنظر با موفقیت از فهرست شما حذف شد.",
        confirmButtonText: "باشه",
        confirmButtonColor: "#198754",
      });
    } catch (error) {
      console.error("Delete Address Error:", error);

      await Swal.fire({
        icon: "error",
        title: "خطا در ارتباط",
        text: "ارتباط با سرور برقرار نشد.",
        confirmButtonText: "متوجه شدم",
        confirmButtonColor: "#7B263F",
      });
    }
  }

  return (
    <section dir="rtl" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#7B263F]">
            آدرس‌های من
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            آدرس‌های خودت رو مدیریت کن.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={handleAddAddress}
            className="cursor-pointer rounded-xl bg-[#7B263F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#632033]"
          >
            افزودن آدرس جدید
          </button>
        )}
      </div>

      {success && (
        <p className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </p>
      )}

      {showForm && (
        <div className="rounded-2xl border border-[#E8C8D2] bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-6 text-lg font-bold text-[#7B263F]">
            {editingAddress ? "ویرایش آدرس" : "ثبت آدرس جدید"}
          </h2>

          <AddressForm
            address={editingAddress}
            onClose={handleCloseForm}
            onAddressAdded={handleAddressSaved}
          />
        </div>
      )}

      {loading && (
        <p className="py-10 text-center text-sm text-gray-500">
          در حال دریافت آدرس‌ها...
        </p>
      )}

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && addresses.length === 0 && !showForm && (
        <div className="rounded-2xl border border-dashed border-[#E8C8D2] px-5 py-12 text-center">
          <div className="mb-4 text-4xl">📍</div>

          <h2 className="font-semibold text-[#343434]">
            هنوز آدرسی ثبت نکرده‌ای
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            برای ثبت سفارش، ابتدا آدرس تحویل خودت رو اضافه کن.
          </p>
        </div>
      )}

      {!loading && addresses.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <article
              key={address._id}
              className="rounded-2xl border border-[#E8C8D2] bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4">
                <h2 className="font-bold text-[#7B263F]">
                  {address.title}
                </h2>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <p>
                  <span className="font-medium text-[#343434]">
                    گیرنده:
                  </span>{" "}
                  {address.receiverName}
                </p>

                <p>
                  <span className="font-medium text-[#343434]">
                    شماره تماس:
                  </span>{" "}
                  {address.phone}
                </p>

                <p>
                  <span className="font-medium text-[#343434]">
                    استان و شهر:
                  </span>{" "}
                  {address.province}، {address.city}
                </p>

                <p>
                  <span className="font-medium text-[#343434]">
                    کد پستی:
                  </span>{" "}
                  {address.postalCode}
                </p>

                <p className="leading-7">
                  <span className="font-medium text-[#343434]">
                    نشانی:
                  </span>{" "}
                  {address.fullAddress}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => handleEditAddress(address)}
                  className="cursor-pointer rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 transition hover:border-green-300 hover:bg-green-100"
                >
                  ویرایش آدرس
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteAddress(address._id)}
                  className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-100"
                >
                  حذف آدرس
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AddressesPage;
