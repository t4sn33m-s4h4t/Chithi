// Chithi — shared catalogue data.
// Prices are in BDT (৳). Starter defaults — change them here or in the
// Admin panel (language text) / by editing this file (prices).

export type Design = {
  id: string;
  name: string;
  nameBn: string;
  price: number;
  blurb: string;
  /** CSS class suffix used by LetterPreview */
  motif: 'minimal' | 'hearts' | 'scroll' | 'islamic' | 'lotus' | 'floral' | 'royal';
  bg: string;
  border: string;
};

export const DESIGNS: Design[] = [
  { id: 'classic-minimal', name: 'Classic Minimal', nameBn: 'ক্লাসিক মিনিমাল', price: 0, blurb: 'Clean white paper, simple border. Included with every letter.', motif: 'minimal', bg: '#fffdf6', border: '#d8cfb8' },
  { id: 'lovely-hearts', name: 'Lovely Hearts', nameBn: 'ভালোবাসার হৃদয়', price: 60, blurb: 'Heart shapes, soft pink paper — for love letters.', motif: 'hearts', bg: '#fff0f3', border: '#e58aa0' },
  { id: 'ancient-scroll', name: 'Ancient Scroll', nameBn: 'প্রাচীন পাণ্ডুলিপি', price: 80, blurb: 'Aged parchment, scroll corners — an old-world, ancient vibe.', motif: 'scroll', bg: '#f3e5c3', border: '#a97c3f' },
  { id: 'islamic-blessing', name: 'Islamic Blessing', nameBn: 'ইসলামিক বরকত', price: 70, blurb: 'Crescent and geometric pattern, green and gold.', motif: 'islamic', bg: '#eef6ee', border: '#1f7a4d' },
  { id: 'divine-lotus', name: 'Divine Lotus', nameBn: 'দিব্য পদ্ম', price: 70, blurb: 'Lotus motif, calm and spiritual — for blessings and prayers.', motif: 'lotus', bg: '#fdf3f7', border: '#b06a9b' },
  { id: 'floral-garden', name: 'Floral Garden', nameBn: 'ফুলের বাগান', price: 60, blurb: 'Pressed flowers in the corners, fresh and bright.', motif: 'floral', bg: '#f7fbf0', border: '#7a9e4b' },
  { id: 'royal-heritage', name: 'Royal Heritage', nameBn: 'রাজকীয় ঐতিহ্য', price: 90, blurb: 'Gold border, deep red — for weddings and grand occasions.', motif: 'royal', bg: '#fff8e6', border: '#b8860b' },
];

export type LanguageOption = {
  id: string;
  name: string;
  nameBn: string;
  /** Sample greeting shown in the picker */
  greeting: string;
  salutation: string;
  signOff: string;
  offered: boolean;
};

export const DEFAULT_LANGUAGES: LanguageOption[] = [
  { id: 'standard', name: 'Standard Bangla', nameBn: 'প্রমিত বাংলা', greeting: 'প্রিয়', salutation: 'প্রিয়', signOff: 'শুভেচ্ছান্তে', offered: true },
  { id: 'english', name: 'English', nameBn: 'English', greeting: 'Dear', salutation: 'Dear', signOff: 'With love', offered: true },
  { id: 'noakhali', name: 'Noakhailla', nameBn: 'নোয়াখাইল্লা', greeting: 'আদরের', salutation: 'প্রিয়', signOff: 'তোমারই', offered: true },
  { id: 'barishal', name: 'Barishali', nameBn: 'বরিশাইল্লা', greeting: 'আদরের', salutation: 'প্রিয়', signOff: 'ইতি', offered: true },
  { id: 'chittagong', name: 'Chatgaiya', nameBn: 'চাটগাঁইয়া', greeting: 'আদরর', salutation: 'প্রিয়', signOff: 'তোয়ার', offered: true },
  { id: 'sylhet', name: 'Syloti', nameBn: 'সিলটি', greeting: 'আদরর', salutation: 'প্রিয়', signOff: 'ভালোবাসা জানাইয়া', offered: true },
];
// NOTE: Dialect greetings / sign-offs are best-effort renderings.
// The owner can correct any of them in the Admin panel — no hard-coded
// dialect wording should be treated as authoritative.

export type Template = {
  id: string;
  name: string;
  nameBn: string;
  category: string;
  /** Body in Standard Bangla */
  bodyBn: string;
  /** Body in English */
  bodyEn: string;
};

export const TEMPLATES: Template[] = [
  { id: 'love', name: 'Love Letter', nameBn: 'ভালোবাসার চিঠি', category: 'Love', bodyBn: 'তোমাকে ছাড়া দিনগুলো কেমন ফাঁকা লাগে, তা লিখে বোঝানো যাবে না। তোমার হাসিটাই আমার সবচেয়ে প্রিয় জায়গা।', bodyEn: 'I cannot put into words how empty the days feel without you. Your smile is my favourite place in the world.' },
  { id: 'apology', name: 'Apology', nameBn: 'ক্ষমা চাওয়া', category: 'Apology', bodyBn: 'আমি জানি, আমার কথায় তুমি কষ্ট পেয়েছো। আমি সত্যিই দুঃখিত, আর আমি চাই তুমি জানো — তুমি আমার কাছে কতটা আপন।', bodyEn: 'I know my words hurt you, and I am truly sorry. I want you to know how much you mean to me.' },
  { id: 'birthday', name: 'Birthday', nameBn: 'জন্মদিন', category: 'Celebration', bodyBn: 'শুভ জন্মদিন! এই দিনটি তোমার জীবনে বারবার আসুক, আর প্রতিটি বছর আগের চেয়ে আরও সুন্দর হোক।', bodyEn: 'Happy birthday! May this day return again and again, and may each year be more beautiful than the last.' },
  { id: 'thank-you', name: 'Thank You', nameBn: 'ধন্যবাদ', category: 'Thanks', bodyBn: 'তোমার সাহায্য আর ভালোবাসার জন্য মন থেকে ধন্যবাদ। তুমি না থাকলে এই পথটা এত সহজ হতো না।', bodyEn: 'Thank you from my heart for your help and your love. This road would not have been so easy without you.' },
  { id: 'friendship', name: 'Friendship', nameBn: 'বন্ধুত্ব', category: 'Friendship', bodyBn: 'বন্ধু, তোমার সাথে কাটানো দিনগুলোই আমার জীবনের সবচেয়ে সুন্দর স্মৃতি। দূরে থাকলেও তুমি সবসময় কাছেই আছো।', bodyEn: 'My friend, the days spent with you are my life’s most beautiful memories. Even far away, you are always close.' },
  { id: 'congratulations', name: 'Congratulations', nameBn: 'অভিনন্দন', category: 'Celebration', bodyBn: 'তোমার সাফল্যের খবর শুনে মনটা ভরে গেল। তোমার পরিশ্রমের ফল তুমি পেয়েছো — অভিনন্দন!', bodyEn: 'Hearing of your success filled my heart. Your hard work has paid off — congratulations!' },
  { id: 'missing-you', name: 'Missing You', nameBn: 'তোমাকে মিস করছি', category: 'Love', bodyBn: 'তোমাকে খুব মিস করছি। প্রতিটি মুহূর্তে তোমার কথা মনে পড়ে, আর মনে হয় — তুমি কাছে থাকলে কত ভালো হতো।', bodyEn: 'I miss you so much. Every moment reminds me of you, and I wish you were here.' },
  { id: 'eid', name: 'Eid Greeting', nameBn: 'ঈদ মোবারক', category: 'Festival', bodyBn: 'ঈদ মোবারক! তোমার ও তোমার পরিবারের জীবনে ঈদ বয়ে আনুক শান্তি, আনন্দ আর ভালোবাসা।', bodyEn: 'Eid Mubarak! May Eid bring peace, joy and love to you and your family.' },
];

export const PAPERS = [
  { id: 'classic-white', name: 'Classic White', price: 0 },
  { id: 'floral', name: 'Floral Paper', price: 80 },
  { id: 'kraft', name: 'Kraft Brown', price: 60 },
  { id: 'ivory', name: 'Ivory Parchment', price: 40 },
];

export const HANDWRITING = [
  { id: 'cursive', name: 'Elegant Cursive', price: 0 },
  { id: 'calligraphy', name: 'Calligraphy', price: 70 },
  { id: 'print', name: 'Neat Print', price: 0 },
  { id: 'vintage', name: 'Vintage Script', price: 50 },
];

export const INKS = [
  { id: 'black', name: 'Midnight Black', price: 0, color: '#1a1a1a' },
  { id: 'blue', name: 'Royal Blue', price: 0, color: '#1e3a8a' },
  { id: 'red', name: 'Deep Red', price: 20, color: '#991b1b' },
  { id: 'green', name: 'Emerald Green', price: 20, color: '#065f46' },
  { id: 'sepia', name: 'Sepia Brown', price: 20, color: '#7c4a1e' },
];

export const ENVELOPES = [
  { id: 'white', name: 'Classic White Envelope', price: 0 },
  { id: 'kraft-env', name: 'Kraft Envelope', price: 30 },
  { id: 'pink', name: 'Pastel Pink Envelope', price: 30 },
  { id: 'gold', name: 'Royal Gold Envelope', price: 50 },
];

export const WAX_SEALS = [
  { id: 'none', name: 'No wax seal', price: 0 },
  { id: 'red-seal', name: 'Classic Red Wax Seal', price: 50 },
  { id: 'gold-seal', name: 'Gold Wax Seal', price: 60 },
  { id: 'floral-seal', name: 'Floral Wax Seal', price: 70 },
];

export const EXTRAS = [
  { id: 'dried-flowers', name: 'Dried Flowers', price: 120 },
  { id: 'photo', name: 'Photo Inside', price: 80 },
  { id: 'perfumed', name: 'Perfumed Paper', price: 60 },
  { id: 'extra-page', name: 'Extra Page', price: 40 },
];

export const PRICING = {
  baseWritten: 249,
  basePickup: 99,
  deliveryDhaka: 60,
  deliveryNationwide: 120,
  expressFee: 80,
};

export const PAYMENT_METHODS = ['bKash', 'Nagad', 'Cash on Delivery'] as const;

export const ORDER_STATUSES = [
  'Received',
  'Written',
  'Sealed',
  'Out for delivery',
  'Delivered',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];
