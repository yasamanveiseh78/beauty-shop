
"use client";

import { useEffect, useState } from "react";

function AddressForm({ onClose, onAddressAdded, address }) {
  const [formData, setFormData] = useState({
    title: "",
    receiverName: "",
    phone: "",
    province: "",
    city: "",
    postalCode: "",
    fullAddress: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData({
      title: address?.title || "",
      receiverName: address?.receiverName || "",
      phone: address?.phone || "",
      province: address?.province || "",
      city: address?.city || "",
      postalCode: address?.postalCode || "",
      fullAddress: address?.fullAddress || "",
    });

    setError("");
  }, [address]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const isEditing = Boolean(address?._id);

      const response = await fetch("/api/users/addresses", {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          ...(isEditing && { addressId: address._id }),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "ذخیره آدرس انجام نشد.");
        return;
      }

      onAddressAdded(result.addresses);
      onClose();
    } catch (error) {
      console.error("Save Address Error:", error);
      setError("ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#343434]">
            عنوان آدرس
          </label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="مثلاً خانه یا محل کار"
            required
            className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none focus:border-[#7B263F]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#343434]">
            نام گیرنده
          </label>
          <input
            name="receiverName"
            value={formData.receiverName}
            onChange={handleChange}
            placeholder="نام و نام خانوادگی"
            required
            className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none focus:border-[#7B263F]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#343434]">
            شماره تماس
          </label>
          <input
            name="phone"
            type="tel"
            dir="ltr"
            value={formData.phone}
            onChange={handleChange}
            placeholder="09123456789"
            required
            className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-left text-sm outline-none focus:border-[#7B263F]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#343434]">
            استان
          </label>
          <input
            name="province"
            value={formData.province}
            onChange={handleChange}
            placeholder="مثلاً تهران"
            required
            className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none focus:border-[#7B263F]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#343434]">
            شهر
          </label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="نام شهر"
            required
            className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none focus:border-[#7B263F]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#343434]">
            کد پستی
          </label>
          <input
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="کد پستی ۱۰ رقمی"
            required
            className="w-full rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none focus:border-[#7B263F]"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#343434]">
          آدرس کامل
        </label>
        <textarea
          name="fullAddress"
          value={formData.fullAddress}
          onChange={handleChange}
          placeholder="خیابان، کوچه، پلاک، واحد و..."
          rows={3}
          required
          className="w-full resize-none rounded-xl border border-[#E8C8D2] px-4 py-3 text-sm outline-none focus:border-[#7B263F]"
        />
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-xl bg-[#7B263F] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#632033] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "در حال ذخیره..."
            : address
              ? "ذخیره تغییرات"
              : "ثبت آدرس"}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-xl border border-[#E8C8D2] px-6 py-3 text-sm font-medium text-[#7B263F] transition hover:bg-[#F9EEF1]"
        >
          انصراف
        </button>
      </div>
    </form>
  );
}

export default AddressForm;
