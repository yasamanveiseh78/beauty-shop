function Footer() {
  return (
    <footer className="max-w-350 mx-auto p-3 bg-[#8a2947] text-white">
      <div className="grid grid-cols-1 gap-10 px-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="mb-5 text-2xl font-bold tracking-wide">BEAUTY SHOP</h2>

          <p className="max-w-xs text-sm leading-8 text-white/70">
            زیبایی از جزئیات آغاز می‌شود. همراه شما برای انتخاب بهترین محصولات
            آرایشی و مراقبتی.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-base font-bold">دسترسی سریع</h3>

          <ul className="space-y-4 text-sm text-white/70">
            <li>صفحه اصلی</li>
            <li>فروشگاه</li>
            <li>محصولات جدید</li>
            <li>پرفروش‌ترین محصولات</li>
            <li>تخفیف‌ها</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-base font-bold">خدمات مشتریان</h3>

          <ul className="space-y-4 text-sm text-white/70">
            <li>راهنمای خرید</li>
            <li>روش‌های ارسال</li>
            <li>شرایط بازگشت کالا</li>
            <li>سؤالات متداول</li>
            <li>تماس با ما</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-base font-bold">ارتباط با ما</h3>

          <ul className="space-y-4 text-sm text-white/70">
            <li>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</li>
            <li>ایمیل: info@beautyshop.com</li>
            <li>اینستاگرام: BeautyShop</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 px-6 py-5 text-center text-xs text-white/60">
        تمامی حقوق این وب‌سایت متعلق به Beauty Shop است.
      </div>
    </footer>
  );
}

export default Footer;
