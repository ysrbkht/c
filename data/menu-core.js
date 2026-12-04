/* ==========================================================================
   Tea Day — menu configuration
   Everything the app needs before the items: categories, branches, highlights.
   The items themselves live in data/menu-part-*.js (see the format note there).
   ========================================================================== */
window.MenuData = {
  config: {
    brandAr: 'يوم الشاي',
    brandEn: 'Tea Day Cafeteria',
    currency: 'QAR',
    fallbackWhatsApp: '97431656262'
  },

  /* id · arabic · english · emoji · tint (drives the soft category gradients) */
  categories: [
    { id: 'all',            ar: 'الكل',                 en: 'All menu',              icon: '🍽️', tint: '#0F3D2E' },
    { id: 'tea_coffee',     ar: 'شاي وكرك وقهوة',       en: 'Tea, Karak & Coffee',   icon: '☕', tint: '#B9863A' },
    { id: 'burgers',        ar: 'البرجر',               en: 'Burgers',               icon: '🍔', tint: '#E4572E' },
    { id: 'zinger',         ar: 'زنجر خاص',             en: 'Zinger special',        icon: '🔥', tint: '#D93F2B' },
    { id: 'wraps',          ar: 'الراب والشاورما',       en: 'Wraps & mathar',        icon: '🌯', tint: '#E39A25' },
    { id: 'clubs',          ar: 'كلوب ومجلس',           en: 'Clubs & majlis',        icon: '🥪', tint: '#8FA33B' },
    { id: 'sandwiches',     ar: 'ساندويتش وبراتا',       en: 'Sandwiches & paratha',  icon: '🥖', tint: '#C8873F' },
    { id: 'breakfast',      ar: 'الإفطار والدايت',       en: 'Breakfast & diet',      icon: '🍳', tint: '#E7B33A' },
    { id: 'meals',          ar: 'بروستد وفحم',          en: 'Fried & charcoal',      icon: '🍗', tint: '#C2542B' },
    { id: 'rice_pasta',     ar: 'أرز وباستا ونودلز',     en: 'Rice, pasta & noodles', icon: '🍝', tint: '#A8552F' },
    { id: 'appetizers',     ar: 'بطاطس ومقبلات',         en: 'Fries & appetizers',    icon: '🍟', tint: '#D9A21B' },
    { id: 'salads',         ar: 'السلطات',              en: 'Salads',                icon: '🥗', tint: '#4E9B4B' },
    { id: 'fresh_juice',    ar: 'عصائر طازجة',          en: 'Fresh juice',           icon: '🧃', tint: '#3EA76B' },
    { id: 'special_juice',  ar: 'عصائر خاصة وسموذي',     en: 'Special juice & smoothies', icon: '🥤', tint: '#2E9E8F' },
    { id: 'mojito',         ar: 'موهيتو وصودا',          en: 'Mojito & soda',         icon: '🍹', tint: '#2F86B5' },
    { id: 'shakes_sweets',  ar: 'ميلك شيك وحلويات',      en: 'Shakes, falooda & crepes', icon: '🍨', tint: '#C05C8E' }
  ],

  branches: [
    { id: 'lusail',        ar: 'لوسيل — قرب جامعة لوسيل', en: 'Lusail — near Lusail University', tel: '4414 6262', wa: '97431656262', waLabel: '3165 6262' },
    { id: 'lusail_marina', ar: 'لوسيل مارينا',            en: 'Lusail Marina',                   tel: '4411 6262', wa: '97466986262', waLabel: '6698 6262' },
    { id: 'rayyan',        ar: 'الريان',                  en: 'Al Rayyan',                       tel: '4431 6262', wa: '97431656262', waLabel: '3165 6262' },
    { id: 'wukair',        ar: 'الوكير',                  en: 'Al Wukair',                       tel: '4417 6262', wa: '97431656262', waLabel: '3165 6262' },
    { id: 'bin_omran',     ar: 'بن عمران',                en: 'Bin Omran',                       tel: '4029 6262', wa: '97431656262', waLabel: '3165 6262' },
    { id: 'bani_hajer',    ar: 'بني هاجر',                en: 'Bani Hajer',                      tel: '4437 2828', wa: '97431656262', waLabel: '3165 6262' }
  ],

  /* shown in the "bestsellers" rail, in this order */
  popular: ['473', '29', '114', '343', '58', '174', '141', '279', '304', '128'],

  /* item chunks filled by data/menu-part-*.js */
  chunks: []
};
