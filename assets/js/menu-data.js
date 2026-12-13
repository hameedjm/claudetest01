/* =========================================================
   بيانات المطعم والمنيو — عدّل هنا فقط
   ---------------------------------------------------------
   ⚠️ الأسعار تقديرية (نطاق أسعار المطعم في هنقرستيشن 18–55 ر.س)
   لازم يراجعها صاحب المطعم ويحدثها قبل النشر.
   ========================================================= */

const RESTAURANT = {
  nameEn: "SEA BREEZE",
  nameAr: "سي بريز",
  tagline: "مطعم المأكولات البحرية",
  phone: "0503409410",
  phoneIntl: "966503409410",          // للواتساب والاتصال الدولي
  address: "الراكة الشمالية، الدمام 34427 – المملكة العربية السعودية",
  addressEn: "Al Rakah Ash Shamaliyah, Dammam 34427, KSA",
  lat: 26.3613182,
  lng: 50.1939037,
  mapsUrl: "https://maps.app.goo.gl/HwCniMynE7qEe9C29",
  rating: 4.9,
  ratingCount: 303,
  // ساعات العمل: يومياً 12:00 ظهراً – 1:00 بعد منتصف الليل
  openHour: 12,
  closeHour: 1,
  delivery: { radiusKm: 3, minutes: 30, minOrder: 50 },
  social: {
    instagram: "https://www.instagram.com/seabreeze.resto/",
    facebook: "https://www.facebook.com/p/Sea-Breeze-Restaurant-Dammam-61591572497064/",
    hungerstation:
      "https://hungerstation.com/sa-ar/restaurants/regions/%D8%A7%D9%84%D8%AF%D9%85%D8%A7%D9%85/%D8%A7%D9%84%D9%85%D8%B2%D8%B1%D9%88%D8%B9%D9%8A%D8%A9/%D8%B3%D9%8A-%D8%A8%D8%B1%D9%8A%D8%B2-%D9%84%D9%84%D9%85%D8%A3%D9%83%D9%88%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D8%A9-201716",
  },
};

const CATEGORIES = [
  { id: "soups",    ar: "الشوربات",          en: "Soups",            icon: "🍲" },
  { id: "starters", ar: "المقبلات",          en: "Starters",         icon: "🦪" },
  { id: "salads",   ar: "السلطات",           en: "Salads",           icon: "🥗" },
  { id: "shrimp",   ar: "الروبيان",          en: "Shrimp",           icon: "🦐" },
  { id: "fish",     ar: "الأسماك",           en: "Fish",             icon: "🐟" },
  { id: "rice",     ar: "الأرز",             en: "Rice",             icon: "🍚" },
  { id: "platters", ar: "الصواني والمشكّل",  en: "Platters",         icon: "🦞" },
  { id: "chicken",  ar: "أطباق الدجاج",      en: "Chicken",          icon: "🍗" },
  { id: "drinks",   ar: "العصائر",           en: "Juices",           icon: "🍹" },
];

/* img: مسار الصورة (اختياري) — poster:true للصور الطولية من الانستقرام */
const MENU = [
  // الشوربات
  { id: 1,  cat: "soups", ar: "شوربة سي فود كريمية", en: "Seafood Cream Soup", desc: "شوربة كريمية غنية بالروبيان والمأكولات البحرية", price: 22, img: "assets/img/card-cream-soup.jpg", tag: "الأكثر طلباً" },
  { id: 2,  cat: "soups", ar: "شوربة سي بريز الحارة", en: "Sea Breeze Spicy Soup", desc: "مرق بحري بالروبيان والتوابل على الطريقة الآسيوية", price: 24, img: "assets/img/seafood-soup.jpg" },

  // المقبلات
  { id: 3,  cat: "starters", ar: "بلح البحر المخبوز", en: "Baked Mussels", desc: "بلح بحر مخبوز بالجبن والصوص الخاص", price: 38, img: "assets/img/card-baked-mussels.jpg" },
  { id: 4,  cat: "starters", ar: "روبيان مقرمش", en: "Crispy Shrimp", desc: "روبيان مقلي مقرمش مع صوص الديناميت", price: 32 },
  { id: 5,  cat: "starters", ar: "كاليماري مقلي", en: "Fried Calamari", desc: "حلقات حبار مقرمشة مع صوص التارتار", price: 30 },

  // السلطات
  { id: 6,  cat: "salads", ar: "سلطة تبولة", en: "Tabbouleh Salad", desc: "بقدونس طازج، برغل، طماطم وليمون", price: 18 },
  { id: 7,  cat: "salads", ar: "سلطة روبيان", en: "Shrimp Salad", desc: "خضار طازجة مع روبيان مشوي وصوص الليمون", price: 28 },

  // الروبيان
  { id: 8,  cat: "shrimp", ar: "روبيان مشوي", en: "Grilled Shrimp", desc: "روبيان جامبو مشوي على الفحم مع الخضار", price: 55, img: "assets/img/grilled-shrimp.jpg", tag: "مميز" },
  { id: 9,  cat: "shrimp", ar: "روبيان ثيرميدور", en: "Shrimp Thermidor", desc: "روبيان مخبوز بصوص الثيرميدور الكريمي والجبن", price: 49, img: "assets/img/card-shrimp-thermidor.jpg", tag: "توقيع الشيف" },
  { id: 10, cat: "shrimp", ar: "روبيان بوليشات", en: "Prawn Bolichat", desc: "روبيان كبير متبّل ومشوي على الطريقة الخاصة", price: 52, img: "assets/img/card-prawn-bolichat.jpg" },

  // الأسماك
  { id: 11, cat: "fish", ar: "دنيس مشوي مفتوح", en: "Seabream Open Grill", desc: "سمك دنيس طازج مشوي مع سلطة وليمون", price: 45, img: "assets/img/seabream-grill.jpg" },
  { id: 12, cat: "fish", ar: "فيش آند تشبس", en: "Fish & Chips", desc: "فيليه سمك مقرمش مع بطاطس ودجز وصوص", price: 35, img: "assets/img/card-fish-chips.jpg" },
  { id: 13, cat: "fish", ar: "سمك مشوي مع رز صيادية", en: "Grilled Fish with Rice", desc: "سمك مشوي مع رز صيادية وبطاطس وصوصات", price: 42, img: "assets/img/fish-rice.jpg" },

  // الأرز
  { id: 14, cat: "rice", ar: "مجبوس سمك", en: "Fish Majboos", desc: "سمك متبّل على رز مجبوس بالبهارات الخليجية", price: 45, img: "assets/img/card-fish-majboos.jpg", tag: "خليجي" },
  { id: 15, cat: "rice", ar: "صيادية روبيان", en: "Shrimp Sayadiyah", desc: "رز صيادية بني بالبصل المحمّر والروبيان", price: 39, img: "assets/img/card-shrimp-sayadiyah.jpg" },
  { id: 16, cat: "rice", ar: "برياني روبيان", en: "Shrimp Biryani", desc: "رز بسمتي بالبهارات الهندية والروبيان", price: 39, img: "assets/img/card-shrimp-biryani.jpg" },

  // الصواني
  { id: 17, cat: "platters", ar: "سطل سي فود مشكّل (صغير)", en: "Small Bucket Mix Seafood", desc: "سلطعون، روبيان وبلح بحر بالصوص الكاجن", price: 89, img: "assets/img/card-seafood-bucket.jpg", tag: "للمشاركة" },
  { id: 18, cat: "platters", ar: "طبق سي بريز المشكّل", en: "Sea Breeze Mixed Plate", desc: "سمك مشوي، روبيان، سلطعون محشي، رز وبطاطس", price: 95, img: "assets/img/mixed-platter.jpg" },
  { id: 19, cat: "platters", ar: "برج سي بريز العائلي", en: "Sea Breeze Family Tower", desc: "برج طوابق من أشهى المأكولات البحرية — يكفي 4-6 أشخاص", price: 249, img: "assets/img/tower-platter.jpg", tag: "عائلي" },

  // الدجاج
  { id: 20, cat: "chicken", ar: "دجاج تكا ماسالا", en: "Chicken Tikka Masala", desc: "قطع دجاج متبلة بصوص الماسالا الكريمي", price: 32, img: "assets/img/card-chicken-tikka.jpg" },
  { id: 21, cat: "chicken", ar: "دجاج بالزبدة", en: "Butter Chicken", desc: "دجاج طري بصوص الطماطم والزبدة", price: 32 },

  // العصائر
  { id: 22, cat: "drinks", ar: "عصير برتقال طازج", en: "Fresh Orange", desc: "معصور طازج", price: 14 },
  { id: 23, cat: "drinks", ar: "ليمون بالنعناع", en: "Lemon Mint", desc: "منعش ومثلّج", price: 14 },
  { id: 24, cat: "drinks", ar: "كوكتيل فواكه", en: "Fruit Cocktail", desc: "عصير مخلوط بالفواكه الموسمية", price: 18 },
  { id: 25, cat: "drinks", ar: "مياه / مشروبات غازية", en: "Water / Soft Drinks", desc: "", price: 5 },
];
