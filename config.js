// ============================================================
//  OXIVOS MASTER TEMPLATE — CONFIG FILE
//  শুধু এই file টা edit করুন। বাকি সব automatically বদলাবে।
// ============================================================

const CONFIG = {

  // ── BRAND ────────────────────────────────────────────────
brandName:    "Protivu-প্রতিভূ",
  tagline:      "ঐতিহ্য ও আধুনিকতার মেলবন্ধন",
  logo:         "assets/images/logo.webp", // লোগোর পাথ এখানে বসবে
  favicon:      "assets/images/logo.webp",

  // ── HERO ─────────────────────────────────────────────────
heroHeading:  "আপনার আভিজাত্য,\nআমাদের ঐতিহ্য।",
  heroSubtext:  "খাঁটি জামদানি, হাফ সিল্ক শাড়ি এবং এক্সক্লুসিভ থ্রিপিসের অনন্য কালেকশনে নিজেকে সাজান নতুন রূপে।",
  heroCTA:      "শাড়ি কালেকশন",
  heroCTA2:     "নতুন থ্রিপিস দেখুন",
  heroBg:       "assets/images/hero.webp", // hero background image

  // ── COLORS ───────────────────────────────────────────────
primaryColor:     "#8B0000",   // Dark Red (বাঙালি ঐতিহ্য এবং শাড়ির কালার)
  secondaryColor:   "#FFD700",   // Gold (লোগো এবং প্রিমিয়াম লুকের জন্য)
  accentColor:      "#4A0404",   // Deep Maroon
  bgColor:          "#FFFDF7",   // অফ-হোয়াইট বা ক্রিম টাইপ ব্যাকগ্রাউন্ড
  textColor:        "#2C2C2C",   
  mutedColor:       "#757575",

  // ── FONTS ─────────────────────────────────────────────────
  // Google Fonts থেকে যেকোনো font name দিতে পারবেন
fontHeading:  "Playfair Display", // এলিগেন্ট এবং ট্র্যাডিশনাল লুকের জন্য
  fontBody:     "Hind Siliguri",    // বাংলা টেক্সট পড়ার সুবিধার জন্য
  fontAccent:   "Cormorant Garamond",

  // ── ANNOUNCEMENT BAR ─────────────────────────────────────
announcementText: "✨ এক্সক্লুসিভ হাফ সিল্ক জামদানি কালেকশন এখন স্টকে! | সারা দেশে হোম ডেলিভারি",
  showAnnouncement: true,

  // ── NAVIGATION ───────────────────────────────────────────
navLinks: [
    { label: "হোম",             href: "#home" },
    { label: "জামদানি শাড়ি",     href: "#categories" },
    { label: "হাফ সিল্ক শাড়ি",    href: "#categories" },
    { label: "এক্সক্লুসিভ থ্রিপিস",  href: "#categories" },
    { label: "যোগাযোগ",          href: "#contact" },
  ],

  // ── CATEGORIES ───────────────────────────────────────────
categories: [
    { label: "খাঁটি জামদানি শাড়ি",   image: "assets/images/cat-jamdani.webp",  href: "#" },
    { label: "হাফ সিল্ক কালেকশন",    image: "assets/images/cat-halfsilk.webp", href: "#" },
    { label: "ডিজাইনার থ্রিপিস",      image: "assets/images/cat-threepiece.webp",href: "#" },
    { label: "ব্রাইডাল কালেকশন",      image: "assets/images/cat-bridal.webp",   href: "#" },
  ],

  // ── FEATURED PRODUCTS ────────────────────────────────────
featuredProducts: [
    { name: "Demo Product 1",  price: "৩,৫০০", oldPrice: "৪,০০০", image: "assets/images/p1.webp", badge: "Exclusive", href: "#" },
    { name: "Demo Product 2",   price: "৪,২০০", oldPrice: "",    image: "assets/images/p2.webp", badge: "Best Seller", href: "#" },
    { name: "Demo Product 3",      price: "৩,৮০০", oldPrice: "৪,৫০০", image: "assets/images/p3.webp", badge: "Hot", href: "#" },
    { name: "Demo Product 4",        price: "২,২০০", oldPrice: "",    image: "assets/images/p4.webp", badge: "New", href: "#" },
    { name: "Demo Product 5",      price: "৩,৮০০", oldPrice: "৪,৫০০", image: "assets/images/p3.webp", badge: "Hot", href: "#" },
    { name: "Demo Product 6",        price: "২,২০০", oldPrice: "",    image: "assets/images/p4.webp", badge: "New", href: "#" },
  ],

  // ── NEW ARRIVALS ─────────────────────────────────────────
  newArrivals: [
    { name: "Demo New Product 1",     price: "১,৩৯০", image: "assets/images/n1.webp", badge: "New", href: "#" },
    { name: "Demo New Product 2",       price: "১,৪৯০", image: "assets/images/n2.webp", badge: "New", href: "#" },
    { name: "Demo New Product 3",  price: "৯৯০",   image: "assets/images/n3.webp", badge: "New", href: "#" },
    { name: "Demo New Product 4",         price: "১,১৯০", image: "assets/images/n4.webp", badge: "New", href: "#" },
  ],

  // ── USP STRIP ────────────────────────────────────────────
usps: [
    { icon: "🧶", title: "খাঁটি সুতো",        subtitle: "১০০% অরিজিনাল কোয়ালিটি" },
    { icon: "✨", title: "এক্সক্লুসিভ ডিজাইন", subtitle: "নিজস্ব কারিগর দ্বারা তৈরি" },
    { icon: "🚚", title: "হোম ডেলিভারি",     subtitle: "সারা বাংলাদেশে দ্রুত ডেলিভারি" },
    { icon: "🤝", title: "গ্রাহক সন্তুষ্টি",       subtitle: "নির্ভরযোগ্য সেবা" },
  ],

  // ── PROMO BANNER ─────────────────────────────────────────
  promoBg:      "assets/images/hero.webp",
  promoHeading: "End of Season Sale",
  promoSubtext: "Up to 50% off on selected items. Limited time only.",
  promoCTA:     "Shop the Sale",
  promoHref:    "#featured",

  // ── TESTIMONIALS ─────────────────────────────────────────
  testimonials: [
    { name: "Rafi Ahmed",    city: "Dhaka",      rating: 5, text: "Quality is insane for the price. The cargo pants fit perfectly and the fabric is super comfortable. Will definitely order again!" },
    { name: "Nusrat Jahan",  city: "Chittagong", rating: 5, text: "Fast delivery and the hoodie looks exactly like the photo. Very impressed with the packaging too. 10/10 would recommend." },
    { name: "Tanvir Hossain",city: "Sylhet",     rating: 5, text: "Finally a Bangladeshi brand that actually delivers on quality. The bomber jacket is my new favorite piece." },
    { name: "Mim Akter",     city: "Rajshahi",   rating: 4, text: "Loved the collection. Sizes are accurate and the material is premium. Customer service was very responsive." },
  ],

  // ── GALLERY / INSTAGRAM ───────────────────────────────────
  galleryImages: [
    "assets/images/g1.webp",
    "assets/images/g2.webp",
    "assets/images/g3.webp",
    "assets/images/g4.webp",
    "assets/images/g5.webp",
    "assets/images/g6.webp",
  ],
  instagramHandle: "@urbanthreadbd",

  // ── NEWSLETTER ───────────────────────────────────────────
  newsletterHeading: "Get 10% Off Your First Order",
  newsletterSubtext: "Subscribe to our newsletter for exclusive deals and new arrivals.",

  // ── CONTACT & SOCIAL ─────────────────────────────────────
whatsapp:   "8801614550030",
  phone:      "01614-550030",
  email:      "brandprotiva@gmail.com",
  address:    "Road No. 9 (West Side), BSCIC Jamdani Industrial Area, Noapara, Tarabo Pourashava, Rupganj, Narayanganj, Bangladesh, 1464",
  facebook:   "https://facebook.com/Protivu", // পেইজের নাম অনুযায়ী
  instagram:  "https://instagram.com/Protivubd",
  tiktok:     "https://tiktok.com/@protivu",
  youtube:    "https://youtube.com/@Protivu",
  website:    "http://www.protivubd.com/",

  // ── FOOTER ───────────────────────────────────────────────
footerTagline: "Protivu-প্রতিভূ — ঐতিহ্য ও আধুনিকতার এক অপূর্ব মিশ্রণ। আমাদের সাথে যুক্ত থাকুন।",
  copyright:     "© 2026 Protivu-প্রতিভূ. Developed by Oxivos.",
  footerLinks: [
    { label: "About Us",        href: "#" },
    { label: "Size Guide",      href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Return Policy",   href: "#" },
    { label: "Contact Us",      href: "#" },
  ],

  // ── CURRENCY ─────────────────────────────────────────────
  currency: "৳",

};
