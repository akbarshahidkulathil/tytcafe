export type FamilyId = "brews" | "sips" | "blended" | "bites" | "mains";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  tag?: string;
  note?: string;
};

export type MenuSection = {
  id: string;
  name: string;
  family: FamilyId;
  blurb: string;
  items: MenuItem[];
};

export type Family = {
  id: FamilyId | "all";
  label: string;
  short: string;
};

export const families: Family[] = [
  { id: "all", label: "Everything", short: "All" },
  { id: "brews", label: "Tea & Coffee", short: "Tea" },
  { id: "sips", label: "Bubble Tea & Coolers", short: "Sips" },
  { id: "blended", label: "Shakes & Smoothies", short: "Shakes" },
  { id: "bites", label: "Small Bites", short: "Bites" },
  { id: "mains", label: "Burgers & Bowls", short: "Mains" },
];

export const menuSections: MenuSection[] = [
  {
    id: "tea",
    name: "Tea",
    family: "brews",
    blurb: "The everyday ritual, brewed slow.",
    items: [
      { id: "tea-signature", name: "Signature Tea", price: 15, tag: "Signature" },
      { id: "tea-masala", name: "Masala", price: 30 },
      { id: "tea-ginger", name: "Ginger", price: 30 },
      { id: "tea-mint", name: "Mint", price: 20, note: "15 / 20" },
      { id: "tea-lime", name: "Lime", price: 15 },
    ],
  },
  {
    id: "bubble-tea",
    name: "Bubble Tea",
    family: "sips",
    blurb: "Chewy pearls, creamy sips, big little joys.",
    items: [
      { id: "boba-classic", name: "Classic", price: 140, tag: "Most loved" },
      { id: "boba-caramel", name: "Caramel", price: 150 },
      { id: "boba-irish", name: "Irish", price: 170 },
      { id: "boba-dark-mocha", name: "Dark Mocha", price: 160 },
      { id: "boba-mocha", name: "Mocha", price: 160 },
      { id: "boba-taro", name: "Taro", price: 160, tag: "Fan pick" },
      { id: "boba-thai", name: "Thai", price: 160 },
    ],
  },
  {
    id: "lemon-blends",
    name: "Lemon Blends",
    family: "sips",
    blurb: "Sunshine in a glass, shaken fresh.",
    items: [
      { id: "lemon-fresh", name: "Fresh Lime", price: 25 },
      { id: "lemon-mint", name: "Mint", price: 35 },
      { id: "lemon-pineapple", name: "Pineapple", price: 35 },
      { id: "lemon-ginger", name: "Ginger", price: 35 },
      { id: "lemon-grape", name: "Grape", price: 35 },
      { id: "lemon-mango", name: "Mango Lime", price: 40 },
    ],
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    family: "brews",
    blurb: "Chilled, frothy and just right.",
    items: [
      { id: "cold-classic", name: "Classic", price: 100 },
      { id: "cold-caramel", name: "Caramel", price: 120 },
      { id: "cold-irish", name: "Irish", price: 130 },
      { id: "cold-choco", name: "Choco", price: 120 },
    ],
  },
  {
    id: "shakes",
    name: "Shakes",
    family: "blended",
    blurb: "Thick, dreamy and made to order.",
    items: [
      { id: "shake-chikku", name: "Chikku", price: 80 },
      { id: "shake-mango", name: "Mango", price: 90 },
      { id: "shake-avocado", name: "Avocado", price: 100 },
      { id: "shake-coconut", name: "Tender Coconut", price: 100 },
      { id: "shake-shamam", name: "Shamam", price: 80 },
      { id: "shake-strawberry", name: "Strawberry", price: 100 },
      { id: "shake-kitkat", name: "KitKat", price: 120 },
      { id: "shake-oreo", name: "Oreo", price: 120, tag: "Crowd favourite" },
    ],
  },
  {
    id: "fresh-juice",
    name: "Fresh Juice",
    family: "sips",
    blurb: "Squeezed fresh, nothing pretending.",
    items: [
      { id: "juice-pineapple", name: "Pineapple", price: 70 },
      { id: "juice-watermelon", name: "Watermelon", price: 60 },
      { id: "juice-grape", name: "Grape", price: 70 },
      { id: "juice-mango", name: "Mango", price: 80 },
      { id: "juice-orange", name: "Orange", price: 70 },
      { id: "juice-musambi", name: "Musambi", price: 70 },
    ],
  },
  {
    id: "dry-fruit-shakes",
    name: "Dry Fruit Shakes",
    family: "blended",
    blurb: "A little richer, a little nuttier.",
    items: [
      { id: "dry-dates", name: "Dates", price: 140 },
      { id: "dry-cashew", name: "Cashew", price: 140 },
      { id: "dry-fig", name: "Fig & Honey", price: 170 },
    ],
  },
  {
    id: "frappes",
    name: "TYT Special Frappes",
    family: "blended",
    blurb: "Our house blends, icy and irresistible.",
    items: [
      { id: "frappe-tender", name: "Tender Frappe", price: 160, tag: "TYT special" },
      { id: "frappe-pineapple", name: "Pineapple Frappe", price: 150 },
      { id: "frappe-watermelon", name: "Watermelon Mint", price: 100 },
      { id: "frappe-pineapple-mint", name: "Pineapple Mint", price: 100 },
      { id: "frappe-blue", name: "Blue Frappe", price: 110 },
    ],
  },
  {
    id: "mojitos",
    name: "Mojitos",
    family: "sips",
    blurb: "Fizzy, fresh and impossible to share.",
    items: [
      { id: "mojito-virgin", name: "Virgin", price: 100 },
      { id: "mojito-blue-ocean", name: "Blue Ocean", price: 120 },
      { id: "mojito-watermelon", name: "Watermelon", price: 120 },
      { id: "mojito-passion", name: "Passion Fruit", price: 120 },
      { id: "mojito-green-apple", name: "Green Apple", price: 120 },
      { id: "mojito-spicy-orange", name: "Spicy Orange", price: 130 },
      { id: "mojito-dark", name: "TYT Special Dark Mojito", price: 120, tag: "TYT special" },
      { id: "mojito-orange", name: "TYT Special Orange", price: 150, tag: "TYT special" },
    ],
  },
  {
    id: "smoothies",
    name: "Healthy Smoothie",
    family: "blended",
    blurb: "Feel-good blends for a brighter day.",
    items: [
      { id: "smoothie-mango-banana", name: "Mango Banana", price: 150 },
      { id: "smoothie-mango-avocado", name: "Mango Avocado", price: 160 },
      { id: "smoothie-dates", name: "Dates", price: 160 },
    ],
  },
  {
    id: "rolls",
    name: "Rolls",
    family: "bites",
    blurb: "Wrapped warm, packed with flavour.",
    items: [
      { id: "roll-arabic", name: "Arabic Roll", price: 140, tag: "Most loved" },
      { id: "roll-mexican", name: "Mexican", price: 150 },
      { id: "roll-veg", name: "Veg", price: 120 },
      { id: "roll-punjabi", name: "Punjabi Roll", price: 140 },
    ],
  },
  {
    id: "fries",
    name: "Fries",
    family: "bites",
    blurb: "Golden, crisp and dangerously snackable.",
    items: [
      { id: "fries-normal", name: "Normal", price: 80 },
      { id: "fries-peri", name: "Peri Peri", price: 110 },
      { id: "fries-lemon", name: "Lemon Pepper", price: 130 },
      { id: "fries-cajun", name: "Cajun", price: 140 },
    ],
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    family: "bites",
    blurb: "A generous pile of the good stuff.",
    items: [
      { id: "loaded-cheesy", name: "Cheesy Loaded", price: 160 },
      { id: "loaded-mexican", name: "Mexican Supreme", price: 200 },
      { id: "loaded-tyt", name: "TYT Special", price: 229, tag: "House special" },
    ],
  },
  {
    id: "chicken-bits",
    name: "Chicken Bites",
    family: "bites",
    blurb: "Crispy edges, tender middles, lots of dip.",
    items: [
      { id: "chicken-plain", name: "Plain", price: 150 },
      { id: "chicken-korean", name: "Korean", price: 180 },
      { id: "chicken-lemon", name: "Lemon Pepper", price: 180 },
      { id: "chicken-dynamite", name: "Dynamite", price: 180, tag: "Spicy" },
      { id: "chicken-honey", name: "Spicy Honey", price: 170 },
      { id: "chicken-combo", name: "Combo", price: 220 },
      { id: "chicken-butter", name: "Butter Creme", price: 170 },
      { id: "chicken-green", name: "Green Pepper", price: 160 },
    ],
  },
  {
    id: "momos",
    name: "Momos",
    family: "mains",
    blurb: "Hand-pleated, steamed and ready to dip.",
    items: [
      { id: "momo-schezwan", name: "Schezwan", price: 130, tag: "Spicy" },
      { id: "momo-kfc", name: "KFC", price: 140 },
      { id: "momo-dynamite", name: "Dynamite", price: 120 },
      { id: "momo-honey", name: "Honey", price: 120 },
      { id: "momo-lemon", name: "Lemon Pepper", price: 120 },
      { id: "momo-green", name: "Green Pepper", price: 120 },
      { id: "momo-combo", name: "Combo", price: 190 },
      { id: "momo-platter", name: "Platter", price: 270, tag: "Made for sharing" },
    ],
  },
  {
    id: "burger",
    name: "Burger",
    family: "mains",
    blurb: "Stacked tall, squish it down, enjoy.",
    items: [
      { id: "burger-crispy", name: "Crispy", price: 140, tag: "All-day classic" },
      { id: "burger-cheese", name: "Cheese", price: 160 },
      { id: "burger-special", name: "Special", price: 160 },
      { id: "burger-veg", name: "Veg", price: 120 },
      { id: "burger-dynamite", name: "Dynamite", price: 160 },
    ],
  },
  {
    id: "clubs",
    name: "Clubs",
    family: "mains",
    blurb: "Triple-decker comfort with a side of crunch.",
    items: [
      { id: "club-crispy", name: "Crispy Chicken Club", price: 160 },
      { id: "club-veg", name: "Veg Club", price: 130 },
      { id: "club-tyt", name: "TYT Special Club", price: 190, tag: "House special" },
    ],
  },
];

export const allItems: MenuItem[] = menuSections.flatMap((section) => section.items);

export const menuCount = allItems.length;

export function findItem(id: string): MenuItem | undefined {
  return allItems.find((item) => item.id === id);
}

export const cafe = {
  name: "TYT Cafe",
  phoneDisplay: "9400 24 24 35",
  phoneHref: "tel:+919400242435",
  whatsappUrl: "https://walink.me/3866w2",
  instagram: "https://www.instagram.com/tyt_cafe_/",
  instagramHandle: "@tyt_cafe_",
  tagline: "Sip slow. Snack happy.",
  address: {
    line1: "Kottappuram – Kakkanchery Road",
    line2: "Kottapuram, Kondotty",
    line3: "Kerala 673647",
    full: "TYT Cafe, Kottapuram, Kondotty, Calicut Airport Road, Kottappuram - Kakkanchery Rd, Kerala 673647",
  },
  mapsUrl: "https://share.google/F4ElyYpBJcY8qoZvm",
  directionsUrl: "https://share.google/F4ElyYpBJcY8qoZvm",
  mapEmbedUrl:
    "https://www.google.com/maps?q=TYT+cafe%2C+Kottapuram%2C+Kondotty%2C+Calicut+Airport+Road%2C+Kottappuram+-+Kakkanchery+Rd%2C+Kerala+673647&z=15&output=embed",
  hours: {
    open: "4:00 pm",
    close: "2:00 am",
    openShort: "4 pm",
    closeShort: "2 am",
    openMinutes: 16 * 60,
    closeMinutes: 2 * 60,
    // Update these values if your Google Business hours change.
    summary: "Open daily · 4:00 pm – 2:00 am",
    short: "Open daily · 4 pm – 2 am",
    note: "We're a late-night cafe — timings may vary on public holidays. Give us a quick call before you visit.",
  },
  services: [
    { title: "Dine-in", detail: "Pull up a chair" },
    { title: "Takeaway", detail: "Packed to go" },
    { title: "Delivery", detail: "Across town" },
    { title: "Walk-ins", detail: "No booking needed" },
  ],
};
