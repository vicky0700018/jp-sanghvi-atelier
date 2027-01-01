// Demo catalogue and default content. Everything here is sample data; the admin panel
// edits a copy saved in the browser.

export type Section = "fabrics" | "mens" | "home";
export type Unit = "metre" | "piece";

export type Product = {
  id: string;
  name: string;
  brand: string;
  section: Section;
  category: string;
  price: number;
  mrp: number;
  stock: number;
  unit: Unit;
  wholesale: boolean;
  featured: boolean;
  bestseller: boolean;
  isNew: boolean;
  description: string;
  details: string;
  colours: string[];
  sizes: string[];
  images: string[];
};

export type Category = {
  id: string;
  name: string;
  section: Section;
  image: string;
  description: string;
  enabled: boolean;
};

export type Brand = { id: string; name: string; description: string; featured: boolean };
export type CartItem = { productId: string; qty: number };

export type OrderStatus = "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
export const ORDER_STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"];

export type BuyerType = "Retail" | "Wholesale";

export type OrderItem = { productId: string; name: string; image: string; price: number; qty: number; unit: Unit };
export type Customer = {
  name: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};
export type CustomerAccount = Customer & {
  id: string;
  password: string;
  buyerType: BuyerType;
  createdAt: string;
};
export type Order = {
  id: string;
  number: string;
  date: string;
  customer: Customer;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
};

export type EnquiryStatus = "Pending" | "Contacted" | "Completed";
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["Pending", "Contacted", "Completed"];
export type Enquiry = {
  id: string;
  date: string;
  name: string;
  mobile: string;
  email: string;
  productId: string;
  productName: string;
  quantity: string;
  message: string;
  status: EnquiryStatus;
};

export type Settings = {
  siteName: string;
  tagline: string;
  logo: string;
  description: string;
  phone: string;
  address: string;
  email: string;
  instagram: string;
  facebook: string;
  footerText: string;
  footerCredit: string;
};

export type CollectionPath = "/fabrics" | "/mens-collection" | "/home-accessories";
export const SECTION_PATH: Record<Section, CollectionPath> = {
  fabrics: "/fabrics",
  mens: "/mens-collection",
  home: "/home-accessories",
};
export const SECTION_LABEL: Record<Section, string> = {
  fabrics: "Fabrics",
  mens: "Men's Collection",
  home: "Home Linen & Accessories",
};
export const SECTIONS: Section[] = ["fabrics", "mens", "home"];

export type FeaturedCategory = {
  id: string;
  title: string;
  image: string;
  section: Section;
  type: string;
  visible: boolean;
};
export type Testimonial = { id: string; name: string; role: string; text: string };
export type HomeSectionKey =
  | "categories"
  | "brands"
  | "bestsellers"
  | "why"
  | "promo"
  | "wholesale"
  | "instagram"
  | "testimonials";
export const HOME_SECTION_LABEL: Record<HomeSectionKey, string> = {
  categories: "Featured Categories",
  brands: "Featured Brands",
  bestsellers: "Best Selling Products",
  why: "Why Choose Us",
  promo: "Promotional Banner",
  wholesale: "Wholesale Enquiry Banner",
  instagram: "Instagram Gallery",
  testimonials: "Customer Testimonials",
};
export type HomeContent = {
  heroHeading: string;
  heroSub: string;
  heroImage: string;
  sections: Record<HomeSectionKey, boolean>;
  featuredCategories: FeaturedCategory[];
  testimonials: Testimonial[];
  promo: { eyebrow: string; heading: string; text: string; image: string };
  wholesale: { heading: string; text: string; image: string };
};

const img = (name: string) => `/images/${name}.jpg`;
export const FALLBACK_IMAGE = "/images/fallback.svg";

/** Photos bundled with the site; the admin image picker offers these. */
export const IMAGE_LIBRARY: { src: string; label: string }[] = [
  ["hero-showroom", "Showroom"],
  ["fabric-display", "Fabric display wall"],
  ["textile-rolls", "Textile rolls"],
  ["tailoring", "Tailoring"],
  ["giza-cotton", "Giza cotton"],
  ["pure-linen", "Pure linen"],
  ["gabardine", "Gabardine"],
  ["digital-print", "Digital prints"],
  ["ethnic-fabric", "Ethnic fabric"],
  ["suiting", "Suiting"],
  ["shirting", "Shirting"],
  ["mens-fabric", "Men's fabric"],
  ["mens-kurta", "Men's kurta"],
  ["formal-shirt", "Formal shirt"],
  ["casual-shirt", "Casual shirt"],
  ["traditional-textile", "Traditional textiles"],
  ["bedsheet", "Bedsheet"],
  ["home-linen", "Home linen"],
  ["perfume", "Perfumes"],
  ["perfume-sport", "Perfume & gift box"],
].map(([f, label]) => ({ src: img(f as string), label: label as string }));

export const seedCategories: Category[] = (
  [
    ["giza-cotton", "Giza Cotton", "fabrics", "giza-cotton", "Extra-long staple Egyptian cotton with a silky hand and lasting lustre."],
    ["pure-linen", "Pure Linen", "fabrics", "pure-linen", "Breathable European flax linen for shirts, trousers and kurtas."],
    ["gabardine", "Gabardine", "fabrics", "gabardine", "Durable twill weave trouser and uniform fabrics with a crisp fall."],
    ["digital-prints", "Digital Prints", "fabrics", "digital-print", "Vivid, colour-fast digital prints on cotton and shirting blends."],
    ["ethnic-fabrics", "Ethnic Fabrics", "fabrics", "ethnic-fabric", "Brocades, jacquards and festive weaves for sherwanis, kurtas and Nehru jackets."],
    ["suiting-fabrics", "Suiting Fabrics", "fabrics", "suiting", "Wool-rich and poly-viscose suitings from India's leading mills."],
    ["shirting-fabrics", "Shirting Fabrics", "fabrics", "shirting", "Stripes, checks and solids in fine-count cotton shirtings."],
    ["mens-kurtas", "Ready-made Kurtas", "mens", "mens-kurta", "Festive and everyday men's kurtas, ready to wear."],
    ["formal-shirts", "Formal Shirts", "mens", "formal-shirt", "Sharp, office-ready men's shirts in premium cottons."],
    ["casual-shirts", "Casual Shirts", "mens", "casual-shirt", "Relaxed linen and cotton shirts for the weekend."],
    ["mens-premium-fabrics", "Premium Men's Fabrics", "mens", "mens-fabric", "Gift-ready suit and trouser lengths."],
    ["suiting-shirting", "Suiting & Shirting", "mens", "suiting", "Coordinated suiting and shirting combinations."],
    ["branded-collections", "Branded Textile Collections", "mens", "gabardine", "Curated men's collections from celebrated textile houses."],
    ["home-linen", "Home Linen", "home", "bedsheet", "Pure cotton bedsheets and home furnishings."],
    ["perfumes", "Perfumes & Accessories", "home", "perfume", "Fragrances and gift sets from popular Indian brands."],
  ] as [string, string, Section, string, string][]
).map(([id, name, section, image, description]) => ({ id, name, section, image: img(image), description, enabled: true }));

export const seedBrands: Brand[] = (
  [
    ["Raymond", "Fine suitings and shirtings since 1925."],
    ["Linen Club", "Pure linen fabrics from European flax."],
    ["Arvind", "Premium cotton shirtings and denim."],
    ["Luthai", "Luxury high-count cotton shirting."],
    ["Reid & Taylor", "Classic worsted suiting fabrics."],
    ["Birla Century", "Cotton textiles and home linen."],
    ["Asian Paints", "Home furnishing and bed linen collections."],
    ["Park Avenue", "Men's grooming and fragrances."],
    ["Killer", "Youthful men's fashion and fragrances."],
    ["Fanatic", "Bold everyday fragrances."],
  ] as [string, string][]
).map(([name, description]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  description,
  featured: true,
}));
seedBrands.push({ id: "jp-sanghvi-select", name: "JP Sanghvi Select", description: "Our in-house curated men's and textile range.", featured: false });

type Row = [
  name: string,
  brand: string,
  section: Section,
  category: string,
  price: number,
  mrp: number,
  stock: number,
  unit: Unit,
  images: string[],
  description: string,
  details: string,
  colours: string[],
  flags: string,
  sizes?: string[],
];

const SHIRT = ["38", "39", "40", "42", "44"];
const KURTA = ["S", "M", "L", "XL", "XXL"];

// flags: f = featured, b = best seller, n = new arrival, w = wholesale available
const rows: Row[] = [
  ["Egyptian Giza Cotton Shirting – Optic White", "Raymond", "fabrics", "giza-cotton", 1250, 1450, 180, "metre", ["giza-cotton", "shirting", "fabric-display"], "A luminous white shirting woven from extra-long staple Giza cotton. Smooth, cool and naturally lustrous — the benchmark for a fine formal shirt.", "100% Giza cotton · 2/100s count · 58\" width · Satin finish · Machine washable", ["Optic White", "Ivory", "Sky Blue"], "fbw"],
  ["Giza Satin Stripe Shirting – Sky Blue", "Arvind", "fabrics", "giza-cotton", 1090, 1090, 140, "metre", ["shirting", "giza-cotton", "fabric-display"], "Tone-on-tone satin stripes on a Giza cotton base, with a subtle sheen that reads beautifully under evening light.", "100% Giza cotton · 2/80s count · 58\" width · Mercerised", ["Sky Blue", "White", "Silver"], "nw"],
  ["Giza 2/120s Luxury Cotton – Ivory", "Luthai", "fabrics", "giza-cotton", 1890, 2200, 60, "metre", ["giza-cotton", "pure-linen", "shirting"], "An exceptionally fine two-ply cotton for the most discerning wardrobe. Silky to the touch with a crisp, clean drape.", "100% Giza cotton · 2/120s count · 58\" width · Easy-iron finish", ["Ivory", "White"], "fw"],
  ["European Flax Pure Linen – Natural", "Linen Club", "fabrics", "pure-linen", 1650, 1900, 120, "metre", ["pure-linen", "shirting", "fabric-display"], "Pure linen spun from European flax in its natural undyed tone. Airy, textured and better with every wash.", "100% linen · 60 lea · 58\" width · Enzyme washed", ["Natural", "Oatmeal", "Soft White"], "fbw"],
  ["Pure Linen 60 Lea – Sage", "Linen Club", "fabrics", "pure-linen", 1450, 1450, 85, "metre", ["pure-linen", "casual-shirt"], "A calm sage green linen with a soft hand, ideal for relaxed men's shirts and summer kurtas.", "100% linen · 60 lea · 58\" width", ["Sage", "Sand", "Powder Blue"], "nw"],
  ["Linen Cotton Blend – Soft White", "Arvind", "fabrics", "pure-linen", 890, 990, 0, "metre", ["pure-linen", "giza-cotton"], "The texture of linen with the ease of cotton. Wrinkles less, breathes beautifully.", "55% linen, 45% cotton · 58\" width", ["Soft White", "Ecru"], "w"],
  ["Premium Gabardine Twill – Navy", "Raymond", "fabrics", "gabardine", 780, 920, 220, "metre", ["gabardine", "suiting", "tailoring"], "A tightly woven gabardine with a pronounced diagonal rib. Holds a crease and wears for years.", "65% polyester, 35% viscose · 58\" width · 280 GSM", ["Navy", "Charcoal", "Black"], "bw"],
  ["Stretch Gabardine – Khaki", "Reid & Taylor", "fabrics", "gabardine", 690, 690, 160, "metre", ["gabardine", "tailoring"], "Comfort-stretch gabardine for men's chinos and uniforms that move with you.", "97% cotton, 3% elastane · 56\" width · 260 GSM", ["Khaki", "Olive", "Stone"], "w"],
  ["Digital Floral Print Cotton – Teal Garden", "Arvind", "fabrics", "digital-prints", 540, 650, 95, "metre", ["digital-print", "casual-shirt", "shirting"], "High-definition motifs printed on soft cambric cotton for contemporary casual shirts and kurtas.", "100% cotton cambric · 44\" width · Reactive digital print", ["Teal", "Navy", "Mustard"], "fbnw"],
  ["Botanical Digital Cotton – Slate", "JP Sanghvi Select", "fabrics", "digital-prints", 460, 460, 70, "metre", ["digital-print", "shirting"], "A breathable cotton print with subtle geometric and botanical motifs, ideal for resort shirts.", "100% cotton · 44\" width · Digital print", ["Slate", "Ivory"], "n"],
  ["Banarasi Brocade Zari – Maroon", "JP Sanghvi Select", "fabrics", "ethnic-fabrics", 1350, 1600, 48, "metre", ["ethnic-fabric", "traditional-textile", "mens-kurta"], "A rich brocade with woven gold zari motifs crafted for men's sherwanis, bandhgalas and festive jackets.", "Silk blend brocade · 44\" width · Dry clean only", ["Maroon", "Royal Blue", "Emerald"], "fbw"],
  ["Jacquard Silk Blend – Royal Blue", "JP Sanghvi Select", "fabrics", "ethnic-fabrics", 1150, 1150, 36, "metre", ["ethnic-fabric", "traditional-textile"], "Self-design jacquard with an elegant sheen, made for festive kurtas and Nehru jackets.", "Art silk jacquard · 44\" width", ["Royal Blue", "Gold", "Wine"], "w"],
  ["Wool Blend Suiting – Midnight Navy", "Raymond", "fabrics", "suiting-fabrics", 2450, 2800, 75, "metre", ["suiting", "mens-fabric", "tailoring"], "An all-season wool-rich suiting with a refined matte finish and natural stretch.", "45% wool, 55% polyester · 58\" width · Super 100s", ["Midnight Navy", "Charcoal"], "fbw"],
  ["Poly Viscose Suiting – Charcoal Check", "Reid & Taylor", "fabrics", "suiting-fabrics", 1150, 1350, 130, "metre", ["mens-fabric", "suiting", "gabardine"], "A subtle windowpane check on a smooth, crease-resistant base.", "65% polyester, 35% viscose · 58\" width", ["Charcoal", "Steel Grey"], "w"],
  ["Fine Stripe Cotton Shirting – Blue", "Arvind", "fabrics", "shirting-fabrics", 620, 720, 210, "metre", ["shirting", "giza-cotton", "formal-shirt"], "Classic Bengal stripes in a crisp 100% cotton poplin.", "100% cotton · 2/60s count · 58\" width", ["Blue", "Navy", "Sky"], "bw"],
  ["Micro Check Premium Shirting", "Luthai", "fabrics", "shirting-fabrics", 980, 980, 8, "metre", ["shirting", "formal-shirt"], "Fine micro checks with a soft, peached finish for all-day comfort.", "100% cotton · 2/80s count · 58\" width", ["Blue Check", "Grey Check"], "nw"],

  ["Ivory Cotton Silk Kurta Set", "JP Sanghvi Select", "mens", "mens-kurtas", 2499, 2999, 40, "piece", ["mens-kurta", "ethnic-fabric", "tailoring"], "A graceful ivory kurta with churidar, cut from a cotton-silk blend with tonal embroidery at the placket.", "Cotton silk blend · Regular fit · Includes churidar · Dry clean recommended", ["Ivory", "Pastel Gold"], "fb", KURTA],
  ["Festive Jacquard Kurta – Royal Blue", "JP Sanghvi Select", "mens", "mens-kurtas", 3299, 3299, 22, "piece", ["ethnic-fabric", "mens-kurta"], "A statement men's kurta in self-design jacquard for weddings and celebrations.", "Art silk jacquard · Straight cut · Dry clean only", ["Royal Blue", "Maroon"], "n", KURTA],
  ["Classic Light Blue Formal Shirt", "Raymond", "mens", "formal-shirts", 1799, 2199, 64, "piece", ["formal-shirt", "shirting", "giza-cotton"], "A timeless light blue shirt with a semi-spread collar and single cuffs.", "100% cotton · Slim fit · Full sleeves · Machine wash", ["Light Blue", "White"], "fb", SHIRT],
  ["White Giza Cotton Formal Shirt", "Arvind", "mens", "formal-shirts", 1599, 1599, 52, "piece", ["giza-cotton", "formal-shirt"], "The essential white shirt, in smooth Giza cotton with mother-of-pearl style buttons.", "100% Giza cotton · Regular fit · Full sleeves", ["White"], "", SHIRT],
  ["Olive Linen Casual Shirt", "Linen Club", "mens", "casual-shirts", 2199, 2599, 30, "piece", ["casual-shirt", "pure-linen"], "Pure linen in an easy olive tone, with a soft collar and roll-up sleeves.", "100% linen · Relaxed fit · Garment washed", ["Olive", "Natural", "Sky"], "fbn", SHIRT],
  ["Weekend Check Casual Shirt", "Killer", "mens", "casual-shirts", 1299, 1599, 5, "piece", ["casual-shirt", "shirting"], "A soft brushed-cotton check for off-duty days.", "100% cotton · Slim fit · Full sleeves", ["Blue Check", "Olive Check"], "", SHIRT],
  ["Premium Suit Length Gift Pack (3 m)", "Raymond", "mens", "mens-premium-fabrics", 5999, 6999, 25, "piece", ["mens-fabric", "suiting", "tailoring"], "A boxed 3-metre suit length in wool-rich fabric — a classic gift for weddings and festivals.", "Wool blend · 3 m suit length · Gift boxed", ["Navy", "Charcoal", "Black"], "fw"],
  ["Suiting & Shirting Combo Pack", "Reid & Taylor", "mens", "suiting-shirting", 3499, 4200, 34, "piece", ["suiting", "shirting", "mens-fabric"], "A coordinated trouser length and shirt piece, matched by our in-house stylists.", "1.3 m trouser length + 2.25 m shirt piece", ["Grey & White", "Navy & Blue"], "bw"],
  ["Makers Collection Trouser Length", "Raymond", "mens", "branded-collections", 1899, 1899, 46, "piece", ["gabardine", "suiting"], "A 1.3-metre trouser length from a signature mill collection.", "Poly viscose · 1.3 m trouser length", ["Navy", "Khaki", "Charcoal"], "nw"],

  ["Pure Cotton King Bedsheet Set – 300 TC", "Birla Century", "home", "home-linen", 2299, 2799, 45, "piece", ["bedsheet", "home-linen"], "A smooth 300 thread-count pure cotton king bedsheet with two pillow covers.", "100% cotton · 300 TC · King 274 × 274 cm · 2 pillow covers", ["White & Navy", "Ivory"], "fb"],
  ["Royal Floral Double Bedsheet", "Asian Paints", "home", "home-linen", 1899, 2300, 38, "piece", ["home-linen", "bedsheet"], "A designer floral bedsheet from a curated home furnishing collection.", "100% cotton · 210 TC · Double 229 × 254 cm · 2 pillow covers", ["Slate Blue", "Sand"], "bn"],
  ["Pure Cotton Bedsheet – Classic White", "JP Sanghvi Select", "home", "home-linen", 1499, 1499, 60, "piece", ["bedsheet", "home-linen"], "Hotel-style crisp white pure cotton bedsheet for everyday luxury.", "100% cotton · 250 TC · Double 229 × 254 cm", ["White"], "w"],
  ["Cushion Cover Set of 5", "Asian Paints", "home", "home-linen", 899, 1100, 7, "piece", ["home-linen", "bedsheet"], "Printed cushion covers that lift a living room instantly.", "Cotton canvas · 40 × 40 cm · Set of 5", ["Slate Blue", "Sand"], ""],
  ["Signature Eau de Parfum 100 ml", "Park Avenue", "home", "perfumes", 649, 750, 90, "piece", ["perfume", "perfume-sport"], "A warm, woody fragrance with notes of bergamot, cedar and amber.", "Eau de Parfum · 100 ml · For men", [], "fb"],
  ["Wave Perfume Spray 100 ml", "Killer", "home", "perfumes", 549, 549, 72, "piece", ["perfume-sport", "perfume"], "A fresh aquatic scent with a clean, energetic finish.", "Perfume spray · 100 ml · For men", [], "n"],
  ["Intense Fragrance 100 ml", "Fanatic", "home", "perfumes", 499, 599, 0, "piece", ["perfume-sport", "perfume"], "A bold, spicy fragrance made for evenings out.", "Perfume spray · 100 ml · Men's grooming", [], ""],
  ["Fragrance Gift Set", "Park Avenue", "home", "perfumes", 899, 1050, 26, "piece", ["perfume", "perfume-sport"], "A gift-boxed fragrance duo — a thoughtful add-on to any suit length.", "Perfume 100 ml + deodorant 150 ml · Gift boxed", [], "b"],
];

export const seedProducts: Product[] = rows.map((r, i) => ({
  id: `p${i + 1}`,
  name: r[0],
  brand: r[1],
  section: r[2],
  category: r[3],
  price: r[4],
  mrp: r[5],
  stock: r[6],
  unit: r[7],
  images: r[8].map(img),
  description: r[9],
  details: r[10],
  colours: r[11],
  featured: r[12].includes("f"),
  bestseller: r[12].includes("b"),
  isNew: r[12].includes("n"),
  wholesale: r[12].includes("w"),
  sizes: r[13] ?? [],
}));

export const seedSettings: Settings = {
  siteName: "JP Sanghvi",
  tagline: "Men's Fashion · Fabrics · Textiles",
  logo: "",
  description:
    "JP Sanghvi specializes in premium fabrics, men's ready-made clothing, branded textiles, custom tailoring, home linen and accessories — supplied through retail and wholesale channels across India.",
  phone: "88888 88243",
  address:
    "SINGHVI MANSION'S, Datte Male, Manoranjan Mandal Frontside, Near Sunder Bagh, Ichalkaranji, Maharashtra 416115",
  email: "",
  instagram: "https://www.instagram.com/jpsanghvi_/?hl=en",
  facebook: "",
  footerText: "Wholesale and retail sale of textiles, fabrics, men's ready-made garments and accessories.",
  footerCredit: "Designed and development by SOSynch Ai Tech",
};

export const seedHome: HomeContent = {
  heroHeading: "Experience the Elegance of Premium Fabrics",
  heroSub:
    "Discover premium fabrics, sophisticated men's fashion and timeless textile collections at JP Sanghvi.",
  heroImage: img("hero-showroom"),
  sections: {
    categories: true,
    brands: true,
    bestsellers: true,
    why: true,
    promo: true,
    wholesale: true,
    instagram: true,
    testimonials: true,
  },
  featuredCategories: (
    [
      ["Giza Cotton", "giza-cotton", "fabrics", "giza-cotton"],
      ["Pure Linen", "pure-linen", "fabrics", "pure-linen"],
      ["Gabardine", "gabardine", "fabrics", "gabardine"],
      ["Digital Print Fabrics", "digital-print", "fabrics", "digital-prints"],
      ["Ethnic Fabrics", "ethnic-fabric", "fabrics", "ethnic-fabrics"],
      ["Men's Readymade", "mens-kurta", "mens", ""],
      ["Suiting & Shirting", "suiting", "mens", "suiting-shirting"],
      ["Home Linen", "bedsheet", "home", "home-linen"],
      ["Perfumes & Accessories", "perfume", "home", "perfumes"],
    ] as [string, string, Section, string][]
  ).map(([title, image, section, type], i) => ({ id: `fc${i + 1}`, title, image: img(image), section, type, visible: true })),
  testimonials: [
    { id: "t1", name: "Rahul Deshmukh", role: "Boutique owner, Kolhapur", text: "The linen and Giza cotton range is outstanding. Consistent quality and dependable wholesale supply for my store." },
    { id: "t2", name: "Saurabh Kulkarni", role: "Retail customer, Ichalkaranji", text: "Found the perfect fabric for my brother's wedding suit. The staff guided me patiently and the tailoring was flawless." },
    { id: "t3", name: "Amit Jain", role: "Garment manufacturer, Pune", text: "We source shirting in bulk every season. Fair pricing, quick dispatch and genuine branded fabrics." },
  ],
  promo: {
    eyebrow: "The House of JP Sanghvi",
    heading: "More than fabric. A legacy of craft.",
    text: "Choose from India's finest mills and let our master tailors craft your suit, shirt or kurta to exact measurements.",
    image: img("tailoring"),
  },
  wholesale: {
    heading: "Looking for Bulk Textile Orders?",
    text: "Connect with JP Sanghvi for wholesale fabric supplies and business enquiries across India.",
    image: img("textile-rolls"),
  },
};

const cust = (name: string, mobile: string, email: string, address: string, city: string, pincode: string): Customer => ({
  name, mobile, email, address, city, state: "Maharashtra", pincode,
});
const line = (i: number, qty: number): OrderItem => {
  const p = seedProducts[i]!;
  return { productId: p.id, name: p.name, image: p.images[0] ?? FALLBACK_IMAGE, price: p.price, qty, unit: p.unit };
};
const order = (n: number, number: string, date: string, customer: Customer, items: OrderItem[], status: OrderStatus): Order => ({
  id: `o${n}`, number, date, customer, items, status, total: items.reduce((s, l) => s + l.price * l.qty, 0),
});
const rahul = cust("Rahul Deshmukh", "9822012345", "rahul.d@example.com", "14 Shahupuri, 2nd Lane", "Kolhapur", "416001");
const saurabh = cust("Saurabh Kulkarni", "9765043210", "saurabh.k@example.com", "Flat 5, Rajwada Chowk", "Ichalkaranji", "416115");
const amit = cust("Amit Jain", "9890011223", "amit.jain@example.com", "Plot 22, Market Yard", "Pune", "411037");
const rohan = cust("Rohan Shah", "9420055667", "", "8 Station Road", "Sangli", "416416");

export const seedOrders: Order[] = [
  order(1, "JPS-260714-1042", "2026-07-14T10:20:00.000Z", amit, [line(0, 40), line(14, 60)], "Delivered"),
  order(2, "JPS-260822-2217", "2026-08-22T12:05:00.000Z", rahul, [line(3, 25), line(6, 30)], "Delivered"),
  order(3, "JPS-260918-3381", "2026-09-18T09:40:00.000Z", saurabh, [line(16, 1), line(29, 1)], "Delivered"),
  order(4, "JPS-261021-4410", "2026-10-21T15:15:00.000Z", amit, [line(12, 20), line(10, 12)], "Delivered"),
  order(5, "JPS-261109-5126", "2026-11-09T11:30:00.000Z", rohan, [line(22, 1), line(23, 2)], "Shipped"),
  order(6, "JPS-261203-6093", "2026-12-03T08:55:00.000Z", rahul, [line(8, 35), line(15, 20)], "Processing"),
  order(7, "JPS-261219-7254", "2026-12-19T13:45:00.000Z", saurabh, [line(25, 2), line(18, 1)], "Confirmed"),
  order(8, "JPS-261228-8830", "2026-12-28T16:10:00.000Z", rohan, [line(20, 1), line(32, 2)], "Pending"),
];

export const seedEnquiries: Enquiry[] = [
  { id: "e1", date: "2026-12-27T09:12:00.000Z", name: "Amit Jain", mobile: "9890011223", email: "amit.jain@example.com", productId: "p15", productName: "Fine Stripe Cotton Shirting – Blue", quantity: "500 metres", message: "Need regular monthly supply for our shirt unit. Please share wholesale rates.", status: "Pending" },
  { id: "e2", date: "2026-12-22T14:30:00.000Z", name: "Vikram Patil", mobile: "9130044556", email: "", productId: "p11", productName: "Banarasi Brocade Zari – Maroon", quantity: "80 metres", message: "For our men's wedding sherwani line. Are other colours available?", status: "Contacted" },
  { id: "e3", date: "2026-12-10T11:00:00.000Z", name: "Rahul Deshmukh", mobile: "9822012345", email: "rahul.d@example.com", productId: "p4", productName: "European Flax Pure Linen – Natural", quantity: "200 metres", message: "Looking for the best price on 200 m with delivery to Kolhapur.", status: "Completed" },
];

export const ADMIN_EMAIL = "admin@jpsanghvi.com";
export const ADMIN_PASSWORD = "JP@12345";

export const DEMO_CUSTOMER_LOGIN = "9822012345";
export const DEMO_CUSTOMER_PASSWORD = "JPS@123";

export const seedCustomerAccounts: CustomerAccount[] = [
  { ...rahul, id: "c1", password: DEMO_CUSTOMER_PASSWORD, buyerType: "Wholesale", createdAt: "2026-08-01T10:00:00.000Z" },
  { ...saurabh, id: "c2", password: DEMO_CUSTOMER_PASSWORD, buyerType: "Retail", createdAt: "2026-09-10T10:00:00.000Z" },
  { ...amit, id: "c3", password: DEMO_CUSTOMER_PASSWORD, buyerType: "Wholesale", createdAt: "2026-07-05T10:00:00.000Z" },
  { ...rohan, id: "c4", password: DEMO_CUSTOMER_PASSWORD, buyerType: "Retail", createdAt: "2026-11-01T10:00:00.000Z" },
];
