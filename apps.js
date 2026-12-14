// ===== لیست اپ‌ها =====
// logo: فایل لوگوی اپ داخل پوشه logos (اگر نبود، آیکون SVG نمایش داده می‌شود)
// featured: true => نشان «اپ ویژه» | minAndroid / minWindows => حداقل نسخه (در توضیحات)
// sections: بخش‌های داخلی اپ | unified: متن زیر بخش‌ها | features: ویژگی‌ها
window.APPS = [
  {
    name: "اکوحساب",
    tagline: "حسابداری و اقتصاد؛ مدیریت و کارمندان در یک جا",
    description: "دفتر حسابداری، پروژه و حضور و غیاب، فاکتور و انبار، تقویم و تحلیل اقتصادی. نسخهٔ مدیریت و نسخهٔ کارمندان کنار هم و هماهنگ با یکدیگر.",
    logo: "logos/ecohesab.png",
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
    unified: "مدیران و کارمندان، همه در یک اپ واحد",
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
    tagline: "امنیت، رمزنگاری و انتقال فایل در یک استودیو",
    description: "رمزنگاری متن و فایل، مدیریت فایل امن، انتقال سریع و رمزدار فایل (FastLink، QR) و اتصال به سرورهای FTP/SFTP/SMB.",
    logo: "logos/safestudio.png",
    icon: "shield",
    category: "امنیت",
    minWindows: "Windows 10",
    features: ["رمزنگاری متن", "رمزنگاری فایل", "مدیریت فایل امن", "FastLink و QR", "FTP / SFTP / SMB", "انتقال رمزدار"],
    sections: [
      { title: "رمزنگاری و فایل امن", icon: "lock", text: "متن‌ها و فایل‌هایت را رمز کن و در یک مدیر فایل امن نگه دار." },
      { title: "انتقال و اتصال", icon: "share", text: "انتقال سریع و رمزدار با FastLink و QR، و اتصال به سرورهای FTP/SFTP/SMB." }
    ],
    unified: "همهٔ ابزارهای امنیتی در یک اپ",
    downloads: {
      windows: [
        { label: "نصب‌کننده ویندوز", url: "https://github.com/ilia55555/secretchat/releases/download/windows-test/SafeStudio-Setup.exe" }
      ]
    }
  },
  {
    name: "Infinite Metronome",
    tagline: "مترونوم پیشرفته برای نوازندگان",
    description: "نت‌باکس و فیگور، ماشین‌حساب ریتم، پلی‌ریتم، تیونر با دستگاه‌های ایرانی و اطلس گام‌ها، ریتم‌نویس.",
    logo: "logos/metronome.png",
    icon: "music",
    category: "موسیقی",
    website: "https://infinitemetronome.site/",
    minAndroid: "Android 7.0",
    features: ["نت‌باکس و فیگور", "ماشین‌حساب ریتم", "پلی‌ریتم", "تیونر دستگاه‌های ایرانی", "اطلس گام‌ها", "ریتم‌نویس"],
    sections: [
      { title: "ریتم و مترونوم", icon: "metro", text: "مترونوم دقیق با نت‌باکس، فیگور، پلی‌ریتم، ماشین‌حساب ریتم و ریتم‌نویس." },
      { title: "تیونر و گام‌ها", icon: "tuner", text: "تیونر با پشتیبانی از دستگاه‌های موسیقی ایرانی و اطلس کامل گام‌ها." }
    ],
    unified: "همهٔ ابزارهای تمرین موسیقی در یک اپ",
    downloads: {
      android: [
        { label: "دانلود APK", url: "https://github.com/infinite-metronome/infinite-metronome/releases/latest/download/InfiniteMetronome.apk" }
      ]
    }
  }
];
