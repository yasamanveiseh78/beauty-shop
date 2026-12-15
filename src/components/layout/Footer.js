
function Footer() {
  return (
    <footer className="mx-auto max-w-350 border-t border-[#A64D68] bg-[#7B263F] text-white">
      <div className="grid grid-cols-1 gap-8 px-8 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <h2 className="mb-3 text-2xl font-bold tracking-wide text-white">
            BEAUTY SHOP
          </h2>

          <div className="mb-4 h-1 w-12 rounded-full bg-[#F3DDE4]" />

          <p className="max-w-xs text-sm leading-7 text-[#F9EEF1]">
            زیبایی از جزئیات آغاز می‌شود. همراه شما برای انتخاب بهترین محصولات
            آرایشی و مراقبتی.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">
            دسترسی سریع
          </h3>

          <ul className="space-y-3 text-sm text-[#F9EEF1]">
            <li className="cursor-pointer transition hover:text-white">صفحه اصلی</li>
            <li className="cursor-pointer transition hover:text-white">فروشگاه</li>
            <li className="cursor-pointer transition hover:text-white">محصولات جدید</li>
            <li className="cursor-pointer transition hover:text-white">پرفروش‌ترین محصولات</li>
            <li className="cursor-pointer transition hover:text-white">تخفیف‌ها</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">
            خدمات مشتریان
          </h3>

          <ul className="space-y-3 text-sm text-[#F9EEF1]">
            <li className="cursor-pointer transition hover:text-white">راهنمای خرید</li>
            <li className="cursor-pointer transition hover:text-white">روش‌های ارسال</li>
            <li className="cursor-pointer transition hover:text-white">شرایط بازگشت کالا</li>
            <li className="cursor-pointer transition hover:text-white">سؤالات متداول</li>
            <li className="cursor-pointer transition hover:text-white">تماس با ما</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">
            ارتباط با ما
          </h3>

          <ul className="space-y-3 text-sm text-[#F9EEF1]">
            <li>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</li>
            <li>ایمیل: info@beautyshop.com</li>
            <li>اینستاگرام: BeautyShop</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#A64D68] bg-[#641D34] px-6 py-5 text-center text-xs font-medium text-white">
        تمامی حقوق این وب‌سایت متعلق به Beauty Shop است.
      </div>
    </footer>
  );
}

export default Footer;
