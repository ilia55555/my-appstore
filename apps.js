// ===== لیست اپ‌ها =====
// featured: true => کارت بزرگ ویژه | minAndroid / minWindows => حداقل نسخه (در توضیحات نمایش داده می‌شود)
// sections: بخش‌های داخلی یک اپ که همه در یک کارت نمایش داده می‌شوند
window.APPS = [
  {
    name: "اکوحساب",
    tagline: "حسابداری و اقتصاد؛ مدیریت و کارمندان در یک جا",
    description: "دفتر حسابداری، پروژه و حضور و غیاب، فاکتور و انبار، تقویم و تحلیل اقتصادی. نسخهٔ مدیریت و نسخهٔ کارمندان کنار هم و هماهنگ با یکدیگر.",
    icon: "ledger",
    category: "حسابداری",
    featured: true,
    website: "https://ecohesab.github.io/ecohesab/",
    minAndroid: "Android 8.0",
    minWindows: "Windows 7",
    features: ["دفتر حسابداری", "پروژه و حضور و غیاب", "فاکتور و انبار", "تقویم", "تحلیل اقتصادی", "شبکهٔ شرکت"],
    sections: [
      { title: "اکوحساب (مدیریت)", icon: "crown", text: "نسخهٔ اصلی برای مدیر: حسابداری کامل، ساخت کاربر برای کارمندان و کنترل همه‌چیز." },
      { title: "اکوحساب کارمندان", icon: "users", text: "فقط با اتصال به شبکهٔ شرکت و نام کاربری‌ای که مدیر می‌سازد کار می‌کند." }
    ],
    downloads: {
      android: [
        { label: "مدیریت", url: "https://github.com/ecohesab/ecohesab/releases/latest/download/EcoHesab.apk" },
        { label: "کارمندان", url: "https://github.com/ecohesab/ecohesab/releases/download/staff-android/EcoHesab-Staff.apk" }
      ],
      windows: [
        { label: "مدیریت", url: "https://github.com/ecohesab/ecohesab/releases/latest/download/EcoHesab-Setup.exe" },
        { label: "کارمندان", url: "https://github.com/ecohesab/ecohesab/releases/download/staff-windows/EcoHesab-Employee-Setup.exe" }
      ]
    }
  },
  {
    name: "Safe Studio",
    tagline: "امنیت و انتقال فایل",
    description: "رمزنگاری متن و فایل، مدیریت فایل امن، انتقال سریع و رمزدار فایل (FastLink، QR) و اتصال به سرورهای FTP/SFTP/SMB.",
    icon: "shield",
    category: "امنیت",
    minWindows: "Windows 10",
    downloads: {
      windows: [
        { label: "نصب‌کننده ویندوز", url: "https://github.com/ilia55555/secretchat/releases/download/windows-test/SafeStudio-Setup.exe" }
      ]
    }
  },
  {
    name: "Infinite Metronome",
    tagline: "مترونوم پیشرفته",
    description: "نت‌باکس و فیگور، ماشین‌حساب ریتم، پلی‌ریتم، تیونر با دستگاه‌های ایرانی و اطلس گام‌ها، ریتم‌نویس.",
    icon: "music",
    category: "موسیقی",
    website: "https://infinitemetronome.site/",
    minAndroid: "Android 7.0",
    downloads: {
      android: [
        { label: "دانلود APK", url: "https://github.com/infinite-metronome/infinite-metronome/releases/latest/download/InfiniteMetronome.apk" }
      ]
    }
  }
];
