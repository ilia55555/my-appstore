// ===== لیست اپ‌ها =====
// featured: true  => کارت بزرگ ویژه
// minAndroid: حداقل نسخه اندروید (در توضیحات نمایش داده می‌شود)
// sections: بخش‌های داخلی یک اپ (مثلاً مدیریت و کارمندان) که همه در یک کارت نمایش داده می‌شوند
window.APPS = [
  {
    name: "اکو حساب",
    tagline: "سیستم یکپارچه حسابداری و مدیریت کسب‌وکار",
    description: "مدیریت مالی، فاکتور، انبار، حقوق و دستمزد و گزارش‌گیری لحظه‌ای؛ مدیران و کارمندان همه در یک اپ و یک فضای مشترک.",
    icon: "ledger",
    category: "حسابداری و مالی",
    featured: true,
    website: "https://example.com",
    minAndroid: "8.0 (Oreo)",
    minWindows: "Windows 10",
    features: ["داشبورد مدیریت", "پنل کارمندان", "فاکتور و انبار", "حقوق و دستمزد", "گزارش‌های لحظه‌ای", "همگام‌سازی ابری"],
    sections: [
      { title: "پنل مدیریت", icon: "crown", text: "کنترل کامل مالی، تعریف کاربران، دسترسی‌ها، گزارش‌های سود و زیان و تأیید اسناد." },
      { title: "پنل کارمندان", icon: "users", text: "ثبت فاکتور و هزینه، حضور و غیاب، مشاهده فیش حقوقی و وظایف روزانه." }
    ],
    downloads: {
      android: [
        { label: "نسخه arm64 (پیشنهادی)", url: "https://example.com/ecohesab-arm64.apk" },
        { label: "نسخه armv7 (گوشی‌های قدیمی)", url: "https://example.com/ecohesab-armv7.apk" }
      ],
      windows: [
        { label: "نصب‌کننده ۶۴ بیتی", url: "https://example.com/ecohesab-setup-x64.exe" },
        { label: "نسخه پرتابل", url: "https://example.com/ecohesab-portable.zip" }
      ]
    }
  },
  {
    name: "نام اپ نمونه",
    tagline: "شعار کوتاه اپ",
    description: "توضیح کوتاه درباره اپ.",
    icon: "spark",
    category: "ابزار",
    website: "https://example.com",
    minAndroid: "7.0 (Nougat)",
    minWindows: "Windows 10",
    downloads: {
      android: [{ label: "دانلود APK", url: "https://example.com/app.apk" }],
      windows: [{ label: "نصب‌کننده ویندوز", url: "https://example.com/app-setup.exe" }]
    }
  }
];
