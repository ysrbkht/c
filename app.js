/* ==========================================================================
   Tea Day — interactive digital menu
   Structure: hash router (home · category · search) + category grid + filters
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ data */
  var DATA = window.MenuData || { categories: [], branches: [], popular: [], chunks: [] };
  var CATEGORIES = DATA.categories;
  var BRANCHES = DATA.branches;
  var POPULAR = DATA.popular || [];

  function pair(str) {
    if (!str || !str.trim()) return null;
    var p = str.split('~');
    return { ar: (p[0] || '').trim(), en: (p[1] || p[0] || '').trim() };
  }

  function parseItems(src) {
    var out = [];
    String(src || '').split('\n').forEach(function (raw) {
      var line = raw.trim();
      if (!line || line.charAt(0) === '#') return;
      var f = line.split('|');
      if (f.length < 7) return;
      var variants = f[6].split(';').map(function (v) {
        var p = v.split('~');
        return { ar: (p[0] || '').trim(), en: (p[1] || '').trim(), price: Number(p[2]) };
      }).filter(function (v) { return isFinite(v.price) && v.price > 0; });
      if (!variants.length) return;
      out.push({
        num: f[0].trim(),
        cat: f[1].trim(),
        ar: f[2].trim(),
        en: f[3].trim(),
        badge: pair(f[4]),
        desc: pair(f[5]),
        variants: variants
      });
    });
    return out;
  }

  var ITEMS = parseItems(DATA.chunks.join('\n'));
  var BY_NUM = {};
  var CAT_BY_ID = {};
  var COUNT_BY_CAT = {};

  var MARKS = /[\u0610-\u061A\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u200e\u200f]/g;
  function norm(s) {
    return String(s).toLowerCase()
      .replace(MARKS, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064a')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim();
  }

  CATEGORIES.forEach(function (c) { CAT_BY_ID[c.id] = c; });
  ITEMS.forEach(function (it) {
    BY_NUM[it.num] = it;
    COUNT_BY_CAT[it.cat] = (COUNT_BY_CAT[it.cat] || 0) + 1;
    it.hay = norm(it.num + ' ' + it.ar + ' ' + it.en + ' ' +
      (it.desc ? it.desc.ar + ' ' + it.desc.en : ''));
  });

  /* --------------------------------------------------------------- filters */
  var PRICE_BANDS = [
    { id: 'all', ar: 'كل الأسعار', en: 'All prices' },
    { id: 'low', ar: 'أقل من ١٠ ر.ق', en: 'Under 10 QAR', max: 9.99 },
    { id: 'mid', ar: '١٠ – ٢٥ ر.ق', en: '10 – 25 QAR', min: 10, max: 25 },
    { id: 'high', ar: 'أكثر من ٢٥ ر.ق', en: 'Above 25 QAR', min: 25.01 }
  ];
  var TAGS = [
    { id: 'all', ar: 'كل الأصناف', en: 'All items' },
    { id: 'special', ar: 'المميزة فقط', en: 'Specials only' }
  ];
  var QUICK = [
    { ar: 'كرك', en: 'Karak' },
    { ar: 'زنجر', en: 'Zinger' },
    { ar: 'برجر', en: 'Burger' },
    { ar: 'عصير', en: 'Juice' },
    { ar: 'شاورما', en: 'Shawarma' },
    { ar: 'كريب', en: 'Crepe' },
    { ar: 'فلافل', en: 'Falafel' }
  ];

  /* --------------------------------------------------------------- strings */
  var STRINGS = {
    ar: {
      brand: 'يوم الشاي',
      openNow: 'مفتوح الآن', delivery247: 'توصيل ٢٤ ساعة',
      heroTitle: 'يوم الشاي',
      heroLede: 'منيو رقمي تفاعلي — تصفح الأقسام، اختر أصنافك، وأرسل طلبك إلى واتساب المطعم بضغطة واحدة.',
      heroSearch: 'ابحث عن طبقك المفضل…',
      statItems: 'صنف', statBranches: 'فروع', statOpen: 'مفتوح',
      branch: 'الفرع', call: 'اتصال', whatsapp: 'واتساب',
      searchPh: 'ابحث بالاسم أو المكوّن أو الرقم (#473)…',
      popEyebrow: 'مختارات الزبائن', popTitle: 'الأكثر طلباً', swipeHint: 'اسحب ←',
      catsEyebrow: 'تصفح القائمة', catsTitle: 'الأقسام',
      itemWord: 'صنف', itemsCountLabel: '{n} صنف في القائمة',
      filters: 'فلترة', filtersTitle: 'الفلاتر', priceLabel: 'السعر', tagLabel: 'النوع',
      sortMenu: 'الترتيب الأساسي', sortAsc: 'السعر: الأقل', sortDesc: 'السعر: الأعلى',
      reset: 'إعادة الضبط', showResults: 'عرض النتائج', clearAll: 'مسح الكل',
      searchResults: 'نتائج البحث', searchHint: 'اكتب اسم الصنف أو رقمه، أو جرّب أحد الاقتراحات.',
      resultsFor: 'نتيجة البحث عن «{q}»', quickPicks: 'اقتراحات سريعة',
      yourOrder: 'طلبك', viewOrder: 'عرض الطلب',
      tabHome: 'الرئيسية', tabCats: 'الأقسام', tabCart: 'السلة', tabCall: 'اتصال',
      cartTitle: 'سلة الطلبات', orderType: 'نوع الطلب',
      typeDelivery: 'توصيل', typePickup: 'استلام', typeDinein: 'في المطعم',
      addrDelivery: 'العنوان أو أقرب معلم', addrPickup: 'الاسم للطلب', addrDinein: 'رقم الطاولة',
      phDelivery: 'مثال: لوسيل، مبنى ٤، شقة ٣', phPickup: 'اكتب اسمك', phDinein: 'مثال: طاولة ١٢',
      notesLabel: 'ملاحظات (اختياري)', notesPh: 'بدون شطة، سكر خفيف، زيادة ثوم…',
      itemsCount: 'عدد الأصناف', subtotal: 'المجموع', total: 'الإجمالي',
      copyOrder: 'نسخ الطلب', sendOrder: 'إرسال الطلب عبر واتساب',
      waHint: 'سيفتح واتساب مع تفاصيل طلبك جاهزة — اضغط إرسال فقط.',
      clearCart: 'تفريغ السلة', remove: 'حذف',
      emptyTitle: 'سلة الطلبات فارغة',
      emptyText: 'أضف أصنافك المفضلة من المنيو، وسنجهّز طلبك في ثوانٍ.',
      browseMenu: 'تصفح الأقسام',
      noResults: 'لا توجد أصناف مطابقة',
      noResultsSub: 'جرّب تعديل الفلاتر أو البحث بكلمة أخرى.',
      infoTitle: 'الفروع والتواصل', hours: 'مفتوح يومياً · ٢٤ ساعة',
      deliveryNote: 'توصيل سريع داخل المدينة',
      footNote: 'منيو رقمي تفاعلي — تصفح، اختر، وأرسل طلبك على واتساب مباشرة. بدون تطبيق، وبدون أي رسوم على المطعم.',
      footCredit: 'Digital menu · منيو إلكتروني',
      chooseOption: 'اختر الحجم أو النوع', qty: 'الكمية', addToOrder: 'أضف إلى الطلب',
      addedToast: 'أُضيف إلى طلبك', sentToast: 'تم تجهيز طلبك في واتساب',
      copiedToast: 'تم نسخ الطلب', clearedToast: 'تم تفريغ السلة', needField: 'أدخل {f} أولاً',
      branchChanged: 'تم تغيير الفرع', chooseBranch: 'الفرع', pickBranch: 'اختر الفرع…', needBranch: 'اختر الفرع أولاً'
    },
    en: {
      brand: 'Tea Day',
      openNow: 'Open now', delivery247: '24h delivery',
      heroTitle: 'Tea Day',
      heroLede: 'An interactive menu — browse the sections, pick your dishes and send the order straight to WhatsApp.',
      heroSearch: 'Find your favourite dish…',
      statItems: 'items', statBranches: 'branches', statOpen: 'open',
      branch: 'Branch', call: 'Call', whatsapp: 'WhatsApp',
      searchPh: 'Search by name, ingredient or #473…',
      popEyebrow: 'Guest picks', popTitle: 'Bestsellers', swipeHint: 'Swipe →',
      catsEyebrow: 'Browse the menu', catsTitle: 'Categories',
      itemWord: 'items', itemsCountLabel: '{n} items on the menu',
      filters: 'Filters', filtersTitle: 'Filters', priceLabel: 'Price', tagLabel: 'Type',
      sortMenu: 'Menu order', sortAsc: 'Price: low to high', sortDesc: 'Price: high to low',
      reset: 'Reset', showResults: 'Show results', clearAll: 'Clear all',
      searchResults: 'Search results', searchHint: 'Type a dish name or number, or pick a suggestion.',
      resultsFor: 'Results for “{q}”', quickPicks: 'Quick picks',
      yourOrder: 'Your order', viewOrder: 'View order',
      tabHome: 'Home', tabCats: 'Sections', tabCart: 'Cart', tabCall: 'Call',
      cartTitle: 'Your order', orderType: 'Order type',
      typeDelivery: 'Delivery', typePickup: 'Pickup', typeDinein: 'Dine-in',
      addrDelivery: 'Address or nearest landmark', addrPickup: 'Name for the order', addrDinein: 'Table number',
      phDelivery: 'e.g. Lusail, building 4, flat 3', phPickup: 'Your name', phDinein: 'e.g. Table 12',
      notesLabel: 'Notes (optional)', notesPh: 'No chilli, light sugar, extra garlic…',
      itemsCount: 'Items', subtotal: 'Subtotal', total: 'Total',
      copyOrder: 'Copy order', sendOrder: 'Send order via WhatsApp',
      waHint: 'WhatsApp opens with your order ready — just press send.',
      clearCart: 'Clear basket', remove: 'Remove',
      emptyTitle: 'Your basket is empty',
      emptyText: 'Add your favourites from the menu and your order will be ready in seconds.',
      browseMenu: 'Browse categories',
      noResults: 'No matching items',
      noResultsSub: 'Try adjusting the filters or searching for another word.',
      infoTitle: 'Branches & contact', hours: 'Open daily · 24 hours',
      deliveryNote: 'Fast delivery across the city',
      footNote: 'An interactive digital menu — browse, choose and send your order on WhatsApp. No app to install, no commission for the restaurant.',
      footCredit: 'Digital menu · منيو إلكتروني',
      chooseOption: 'Choose an option', qty: 'Quantity', addToOrder: 'Add to order',
      addedToast: 'Added to your order', sentToast: 'Your order is ready in WhatsApp',
      copiedToast: 'Order copied', clearedToast: 'Basket cleared', needField: 'Please add {f} first',
      branchChanged: 'Branch updated', chooseBranch: 'Branch', pickBranch: 'Choose a branch…', needBranch: 'Please choose a branch first'
    }
  };

  function t(key) {
    var set = STRINGS[state.lang] || STRINGS.ar;
    return set[key] != null ? set[key] : key;
  }
  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ''; });
  }

  /* ---------------------------------------------------------------- state */
  var state = {
    lang: 'ar',
    theme: 'light',
    branch: '',
    view: 'home',
    cat: 'all',
    query: '',
    filters: { price: 'all', tag: 'all' },
    sort: 'menu',
    sel: {},
    orderType: 'delivery',
    detail: null,
    prevHash: '#/',
    focusSearch: false,
    scrollTarget: null
  };

  var cart = new Map();

  var LS = {
    get: function (k, d) {
      try {
        var v = localStorage.getItem('teaday.' + k);
        return v === null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('teaday.' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  /* ------------------------------------------------------------------ dom */
  function $(id) { return document.getElementById(id); }
  var docEl = document.documentElement;
  var topbar = $('topbar');
  var topActions = topbar.querySelector('.topbar-actions');
  var brand = $('brand');
  var backBtn = $('backBtn');
  var topTitle = $('topTitle');
  var searchWrap = $('searchWrap');
  var searchInput = $('searchInput');
  var searchClear = $('searchClear');
  var searchBtn = $('searchBtn');
  var themeBtn = $('themeBtn');
  var langBtn = $('langBtn');
  var viewHome = $('viewHome');
  var viewList = $('viewList');
  var rail = $('rail');
  var catGrid = $('catGrid');
  var totalItems = $('totalItems');
  var listHead = $('listHead');
  var listEmoji = $('listEmoji');
  var listTitle = $('listTitle');
  var listCount = $('listCount');
  var listSub = $('listSub');
  var listBody = $('listBody');
  var activeFilters = $('activeFilters');
  var filterBtn = $('filterBtn');
  var filterCount = $('filterCount');
  var sortSelect = $('sortSelect');
  var priceChips = $('priceChips');
  var tagChips = $('tagChips');
  var filterPreview = $('filterPreview');
  var cartBranch = $('cartBranch');
  var cartbar = $('cartbar');
  var cartbarCount = $('cartbarCount');
  var cartbarTotal = $('cartbarTotal');
  var tabBadge = $('tabBadge');
  var ovDetail = $('ovDetail');
  var ovCart = $('ovCart');
  var ovInfo = $('ovInfo');
  var ovFilters = $('ovFilters');
  var detailBody = $('detailBody');
  var detailFoot = $('detailFoot');
  var cartLines = $('cartLines');
  var cartForm = $('cartForm');
  var cartEmpty = $('cartEmpty');
  var cartFoot = $('cartFoot');
  var cartSum = $('cartSum');
  var addrLabel = $('addrLabel');
  var addrInput = $('addrInput');
  var noteInput = $('noteInput');
  var branchList = $('branchList');
  var toastEl = $('toast');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------------- helpers */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function catOf(item) { return CAT_BY_ID[item.cat] || CATEGORIES[0]; }
  function minPrice(item) {
    var m = Infinity;
    for (var i = 0; i < item.variants.length; i++) if (item.variants[i].price < m) m = item.variants[i].price;
    return m;
  }
  function itemName(it) { return state.lang === 'ar' ? it.ar : it.en; }
  function itemSub(it) { return state.lang === 'ar' ? it.en : it.ar; }
  function vLabel(v) { return state.lang === 'ar' ? v.ar : v.en; }
  function catName(c) { return state.lang === 'ar' ? c.ar : c.en; }
  /* orders default to the first branch; pickup and dine-in choose their own */
  function mainBranch() { return BRANCHES[0]; }
  function chosenBranch() {
    for (var i = 0; i < BRANCHES.length; i++) if (BRANCHES[i].id === state.branch) return BRANCHES[i];
    return null;
  }
  function needsBranch() { return state.orderType !== 'delivery'; }
  function rgba(hex, a) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function tint(cat, alpha) {
    return 'linear-gradient(160deg,' + rgba(cat.tint, alpha) + ',' + rgba(cat.tint, 0.05) + ')';
  }
  /* Photos are optional: put images/<number>.jpg in the project and it shows
     up on the card. If the file is missing, the category emoji underneath stays. */
  function photoHTML(num, alt) {
    return '<img src="images/' + esc(num) + '.jpg" alt="' + esc(alt) + '" loading="lazy" decoding="async" onerror="this.remove()">';
  }
  function selOf(item) {
    var v = state.sel[item.num];
    return (typeof v === 'number' && v >= 0 && v < item.variants.length) ? v : 0;
  }
  function keyOf(num, vi) { return num + '::' + vi; }
  function qtyOf(num, vi) { var e = cart.get(keyOf(num, vi)); return e ? e.qty : 0; }
  function cartCount() { var n = 0; cart.forEach(function (e) { n += e.qty; }); return n; }
  function cartTotal() {
    var s = 0;
    cart.forEach(function (e) {
      var it = BY_NUM[e.num];
      if (it && it.variants[e.v]) s += it.variants[e.v].price * e.qty;
    });
    return s;
  }
  function activeFilterCount() {
    return (state.filters.price !== 'all' ? 1 : 0) + (state.filters.tag !== 'all' ? 1 : 0);
  }

  /* --------------------------------------------------------------- render */
  function renderRail() {
    rail.innerHTML = POPULAR.map(function (num) {
      var it = BY_NUM[num];
      if (!it) return '';
      var cat = catOf(it);
      return '<button class="pop" type="button" data-open-item="' + esc(it.num) + '">' +
        '<span class="pop-art" style="background:' + tint(cat, 0.32) + '">' +
          '<span class="pop-num">#' + esc(it.num) + '</span>' +
          photoHTML(it.num, itemName(it)) +
          '<span class="pop-emoji">' + cat.icon + '</span>' +
        '</span>' +
        '<span class="pop-body">' +
          '<span class="pop-name">' + esc(itemName(it)) + '</span>' +
          '<span class="pop-price"><b>' + it.variants[0].price + '</b> QAR</span>' +
        '</span>' +
        '</button>';
    }).join('');
  }

  function renderCatGrid() {
    catGrid.innerHTML = CATEGORIES.filter(function (c) { return c.id !== 'all'; }).map(function (c) {
      var n = COUNT_BY_CAT[c.id] || 0;
      return '<a class="cat-tile" href="#/c/' + c.id + '" style="--tint:' + rgba(c.tint, 0.2) + '">' +
        '<span class="cat-tile-emoji" style="background:' + rgba(c.tint, 0.24) + '">' + c.icon + '</span>' +
        '<span class="cat-tile-name">' + esc(catName(c)) + '</span>' +
        '<span class="cat-tile-count">' + n + ' ' + esc(t('itemWord')) + '</span>' +
        '</a>';
    }).join('');
    totalItems.textContent = fmt(t('itemsCountLabel'), { n: ITEMS.length });
  }

  function scopeItems() {
    if (state.view === 'search') {
      var q = norm(state.query).replace(/^#+/, '');
      if (!q) return [];
      return ITEMS.filter(function (i) { return i.hay.indexOf(q) >= 0; });
    }
    if (state.view === 'cat') {
      return ITEMS.filter(function (i) { return i.cat === state.cat; });
    }
    return [];
  }

  function applyFilters(list) {
    var band = null;
    PRICE_BANDS.forEach(function (b) { if (b.id === state.filters.price) band = b; });
    if (band && band.id !== 'all') {
      list = list.filter(function (i) {
        var p = minPrice(i);
        if (band.min != null && p < band.min) return false;
        if (band.max != null && p > band.max) return false;
        return true;
      });
    }
    if (state.filters.tag === 'special') {
      list = list.filter(function (i) { return !!i.badge; });
    }
    if (state.sort === 'asc') {
      list = list.slice().sort(function (a, b) { return minPrice(a) - minPrice(b); });
    } else if (state.sort === 'desc') {
      list = list.slice().sort(function (a, b) { return minPrice(b) - minPrice(a); });
    }
    return list;
  }

  function actionHTML(item, vi) {
    var q = qtyOf(item.num, vi);
    if (q > 0) {
      return '<div class="stepper">' +
        '<button class="step" type="button" data-dec="' + esc(item.num) + '" data-vi="' + vi + '" aria-label="-">' +
          '<svg class="ico"><use href="#i-minus"/></svg></button>' +
        '<span class="step-q">' + q + '</span>' +
        '<button class="step" type="button" data-inc="' + esc(item.num) + '" data-vi="' + vi + '" aria-label="+">' +
          '<svg class="ico"><use href="#i-plus"/></svg></button>' +
        '</div>';
    }
    return '<button class="add-btn" type="button" data-add="' + esc(item.num) + '" data-vi="' + vi + '" aria-label="' + esc(t('addToOrder')) + '">' +
      '<svg class="ico"><use href="#i-plus"/></svg></button>';
  }

  function dishCard(item, i) {
    var vi = selOf(item);
    var v = item.variants[vi];
    var cat = catOf(item);
    var badge = item.badge
      ? '<span class="tag"><svg class="ico"><use href="#i-star"/></svg>' + esc(state.lang === 'ar' ? item.badge.ar : item.badge.en) + '</span>'
      : '';
    var desc = item.desc
      ? '<p class="dish-desc">' + esc(state.lang === 'ar' ? item.desc.ar : item.desc.en) + '</p>'
      : '';
    var vars = item.variants.length > 1
      ? '<div class="dish-vars" role="radiogroup">' + item.variants.map(function (x, j) {
          return '<button class="vchip" type="button" role="radio" data-v="' + esc(item.num) + '" data-vi="' + j + '" aria-checked="' + (j === vi) + '">' +
            esc(vLabel(x)) + ' · ' + x.price + '</button>';
        }).join('') + '</div>'
      : '<span class="dish-single" data-single>' + esc(vLabel(v)) + '</span>';

    return '<article class="dish" data-item="' + esc(item.num) + '" style="--i:' + (i % 9) + '">' +
      '<span class="dish-thumb" style="background:' + rgba(cat.tint, 0.22) + '">' +
        photoHTML(item.num, itemName(item)) + cat.icon +
      '</span>' +
      '<div class="dish-main">' +
        '<div class="dish-meta"><span class="dish-num">#' + esc(item.num) + '</span>' + badge + '</div>' +
        '<button class="dish-title" type="button" data-open-item="' + esc(item.num) + '">' +
          '<span class="dish-name">' + esc(itemName(item)) + '</span>' +
          '<span class="dish-en">' + esc(itemSub(item)) + '</span>' +
        '</button>' +
        desc + vars +
      '</div>' +
      '<div class="dish-side">' +
        '<div class="price"><span class="price-val">' + v.price + '</span><span class="price-cur">QAR</span></div>' +
        '<div class="dish-action">' + actionHTML(item, vi) + '</div>' +
      '</div>' +
      '</article>';
  }

  function quickHTML() {
    return '<div class="quick-label">' + esc(t('quickPicks')) + '</div>' +
      '<div class="quick">' + QUICK.map(function (q) {
        var word = state.lang === 'ar' ? q.ar : q.en;
        return '<button class="quick-chip" type="button" data-quick="' + esc(word) + '">' + esc(word) + '</button>';
      }).join('') + '</div>';
  }

  function renderList() {
    var isSearch = state.view === 'search';
    var cat = isSearch ? null : CAT_BY_ID[state.cat];
    var list = applyFilters(scopeItems());

    listHead.style.setProperty('--tint', rgba(cat ? cat.tint : '#1B7455', 0.26));
    listEmoji.textContent = isSearch ? '🔍' : (cat ? cat.icon : '🍽️');
    listTitle.textContent = isSearch ? t('searchResults') : (cat ? catName(cat) : '');
    listCount.textContent = list.length;
    if (isSearch) {
      var q = state.query.trim();
      listSub.textContent = q ? fmt(t('resultsFor'), { q: q }) : t('searchHint');
    } else {
      listSub.textContent = cat ? (state.lang === 'ar' ? cat.en : cat.ar) : '';
    }

    var n = activeFilterCount();
    filterCount.hidden = n === 0;
    filterCount.textContent = n;
    filterBtn.classList.toggle('on', n > 0);
    sortSelect.value = state.sort;

    renderActiveFilters();

    if (isSearch && !state.query.trim()) {
      listBody.innerHTML = quickHTML();
      return;
    }
    if (!list.length) {
      listBody.innerHTML = '<div class="empty">' +
        '<div class="empty-ico">🔍</div>' +
        '<p class="empty-t">' + esc(t('noResults')) + '</p>' +
        '<p class="empty-s">' + esc(t('noResultsSub')) + '</p>' +
        '<button class="btn btn-primary" type="button" data-clear-filters>' + esc(t('clearAll')) + '</button>' +
        '</div>';
      return;
    }
    listBody.innerHTML = '<div class="dishes">' + list.map(dishCard).join('') + '</div>';
  }

  function renderActiveFilters() {
    var chips = [];
    if (state.filters.price !== 'all') {
      PRICE_BANDS.forEach(function (b) { if (b.id === state.filters.price) chips.push({ k: 'price', label: state.lang === 'ar' ? b.ar : b.en }); });
    }
    if (state.filters.tag !== 'all') {
      TAGS.forEach(function (b) { if (b.id === state.filters.tag) chips.push({ k: 'tag', label: state.lang === 'ar' ? b.ar : b.en }); });
    }
    if (!chips.length) { activeFilters.innerHTML = ''; return; }

    activeFilters.innerHTML = chips.map(function (c) {
      return '<button class="afchip" type="button" data-clear-filter="' + c.k + '">' +
        '<span>' + esc(c.label) + '</span><svg class="ico"><use href="#i-x"/></svg></button>';
    }).join('') +
      (chips.length > 1 ? '<button class="afchip afchip-clear" type="button" data-clear-filters>' + esc(t('clearAll')) + '</button>' : '');
  }

  function renderFilterSheet() {
    function chips(list, current, attr) {
      return list.map(function (b) {
        return '<button class="fchip" type="button" ' + attr + '="' + b.id + '" aria-pressed="' + (b.id === current) + '">' +
          esc(state.lang === 'ar' ? b.ar : b.en) + '</button>';
      }).join('');
    }
    priceChips.innerHTML = chips(PRICE_BANDS, state.filters.price, 'data-price');
    tagChips.innerHTML = chips(TAGS, state.filters.tag, 'data-tag');
    filterPreview.textContent = applyFilters(scopeItems()).length;
  }

  function renderCartLines() {
    var empty = cart.size === 0;
    cartEmpty.hidden = !empty;
    cartForm.hidden = empty;
    cartFoot.hidden = empty;

    if (empty) { cartLines.innerHTML = ''; return; }

    var html = '';
    cart.forEach(function (e, key) {
      var it = BY_NUM[e.num];
      if (!it) return;
      var v = it.variants[e.v];
      var q = e.qty;
      html += '<div class="cart-line">' +
        '<div class="cl-main">' +
          '<div class="cl-name">' + esc(itemName(it)) + '</div>' +
          '<div class="cl-meta">#' + esc(it.num) + ' · ' + esc(vLabel(v)) + ' · ' + v.price + ' QAR</div>' +
          '<button class="cl-remove" type="button" data-rm="' + esc(key) + '">' + esc(t('remove')) + '</button>' +
        '</div>' +
        '<div class="cl-side">' +
          '<span class="cl-price">' + (v.price * q) + '<small>QAR</small></span>' +
          '<div class="stepper">' +
            '<button class="step" type="button" data-dec="' + esc(it.num) + '" data-vi="' + e.v + '" aria-label="-">' +
              '<svg class="ico"><use href="#i-minus"/></svg></button>' +
            '<span class="step-q">' + q + '</span>' +
            '<button class="step" type="button" data-inc="' + esc(it.num) + '" data-vi="' + e.v + '" aria-label="+">' +
              '<svg class="ico"><use href="#i-plus"/></svg></button>' +
          '</div>' +
        '</div>' +
        '</div>';
    });
    cartLines.innerHTML = html;
    renderSum();
  }

  function renderSum() {
    var total = cartTotal();
    cartSum.innerHTML =
      '<div class="sum-row"><span>' + esc(t('itemsCount')) + '</span><b>' + cartCount() + '</b></div>' +
      '<div class="sum-row"><span>' + esc(t('subtotal')) + '</span><b>' + total + ' QAR</b></div>' +
      '<div class="sum-row sum-row--total"><span>' + esc(t('total')) + '</span><b>' + total + ' QAR</b></div>' +
      '<div class="sum-row"><button class="sum-copy" type="button" data-copy>' +
        '<svg class="ico"><use href="#i-copy"/></svg>' + esc(t('copyOrder')) +
      '</button><span></span></div>';
  }

  function cartLabels() {
    var label = { delivery: 'addrDelivery', pickup: 'addrPickup', dinein: 'addrDinein' }[state.orderType];
    var ph = { delivery: 'phDelivery', pickup: 'phPickup', dinein: 'phDinein' }[state.orderType];
    addrLabel.textContent = t(label);
    addrInput.placeholder = t(ph);
    noteInput.placeholder = t('notesPh');
    renderCartBranch();
  }

  function renderDetail() {
    var d = state.detail;
    if (!d) return;
    var it = BY_NUM[d.num];
    if (!it) return;
    var cat = catOf(it);
    var vi = d.vi;
    var v = it.variants[vi];
    var badge = it.badge
      ? '<span class="tag"><svg class="ico"><use href="#i-star"/></svg>' + esc(state.lang === 'ar' ? it.badge.ar : it.badge.en) + '</span>'
      : '';
    var desc = it.desc
      ? '<p class="d-desc">' + esc(state.lang === 'ar' ? it.desc.ar : it.desc.en) + '</p>'
      : '';

    detailBody.innerHTML =
      '<div class="d-hero" style="background:' + tint(cat, 0.32) + '">' +
        photoHTML(it.num, itemName(it)) +
        '<span class="d-num">#' + esc(it.num) + '</span>' +
        '<span class="d-emoji">' + cat.icon + '</span>' +
      '</div>' +
      '<div class="d-body">' +
        (badge ? '<div class="dish-meta">' + badge + '</div>' : '') +
        '<h2 class="d-title">' + esc(itemName(it)) + '</h2>' +
        '<p class="d-en">' + esc(itemSub(it)) + '</p>' +
        desc +
        '<div class="d-opt-group">' +
          '<span class="d-opt-label">' + esc(t('chooseOption')) + '</span>' +
          '<div class="opts">' + it.variants.map(function (x, j) {
            return '<button class="opt" type="button" data-dv="' + j + '" role="radio" aria-checked="' + (j === vi) + '">' +
              '<span class="opt-dot"></span>' +
              '<span class="opt-name">' + esc(vLabel(x)) + '</span>' +
              '<span class="opt-price">' + x.price + ' QAR</span>' +
              '</button>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="qty-row">' +
          '<span class="d-opt-label">' + esc(t('qty')) + '</span>' +
          '<div class="qty-ctl">' +
            '<button type="button" data-dq="-1" aria-label="-"><svg class="ico"><use href="#i-minus"/></svg></button>' +
            '<span class="q" id="dQty">' + d.qty + '</span>' +
            '<button type="button" data-dq="1" aria-label="+"><svg class="ico"><use href="#i-plus"/></svg></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    detailFoot.innerHTML = '<div class="d-foot">' +
      '<div class="d-total"><span>' + esc(t('total')) + '</span><strong id="dTotal">' + (v.price * d.qty) + ' QAR</strong></div>' +
      '<button class="btn btn-primary" type="button" data-dadd>' + esc(t('addToOrder')) + '</button>' +
      '</div>';
  }

  function renderInfo() {
    branchList.innerHTML = BRANCHES.map(function (b) {
      var on = b.id === state.branch;
      return '<div class="info-branch' + (on ? ' on' : '') + '">' +
        '<div class="ib-main" data-branch="' + b.id + '">' +
          '<strong>' + esc(state.lang === 'ar' ? b.ar : b.en) + '</strong>' +
          '<span>' + esc(state.lang === 'ar' ? b.en : b.ar) + ' · ' + esc(b.tel) + '</span>' +
        '</div>' +
        '<div class="ib-actions">' +
          '<a class="mini" href="tel:' + b.tel.replace(/\s+/g, '') + '" aria-label="Call"><svg class="ico"><use href="#i-phone"/></svg></a>' +
          '<a class="mini wa" href="https://wa.me/' + b.wa + '" target="_blank" rel="noopener" aria-label="WhatsApp"><svg class="ico"><use href="#i-wa"/></svg></a>' +
          '<a class="mini" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Tea Day Cafeteria ' + b.en) + '" target="_blank" rel="noopener" aria-label="Map"><svg class="ico"><use href="#i-pin"/></svg></a>' +
        '</div>' +
        '</div>';
    }).join('');
  }

  function renderCartBranch() {
    var show = needsBranch();
    $('branchField').hidden = !show;
    if (!show) return;
    var placeholder = '<option value="" disabled' + (state.branch ? '' : ' selected') + '>' + esc(t('pickBranch')) + '</option>';
    cartBranch.innerHTML = placeholder + BRANCHES.map(function (b) {
      return '<option value="' + b.id + '"' + (b.id === state.branch ? ' selected' : '') + '>' +
        esc(state.lang === 'ar' ? b.ar : b.en) + ' — ' + esc(b.tel) +
        '</option>';
    }).join('');
  }


  function applyStatic() {
    docEl.lang = state.lang;
    docEl.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = state.lang === 'ar'
      ? 'يوم الشاي · Tea Day — منيو رقمي تفاعلي'
      : 'Tea Day · يوم الشاي — Interactive menu';

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));

    searchInput.placeholder = t('searchPh');
    searchClear.setAttribute('aria-label', state.lang === 'ar' ? 'مسح' : 'Clear');
    $('statItems').textContent = ITEMS.length;
    $('statBranches').textContent = BRANCHES.length;
    var y = $('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  function syncCart() {
    var c = cartCount(), total = cartTotal();
    cartbarCount.textContent = c;
    cartbarTotal.textContent = total;
    cartbar.classList.toggle('on', c > 0);
    tabBadge.textContent = c;
    tabBadge.hidden = c === 0;
    if (ovCart.classList.contains('open')) renderCartLines();
  }

  function updateCard(num) {
    var item = BY_NUM[num];
    if (!item) return;
    var vi = selOf(item);
    var v = item.variants[vi];
    var cards = document.querySelectorAll('.dish[data-item="' + num + '"]');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var pv = el.querySelector('.price-val');
      if (pv) pv.textContent = v.price;
      var act = el.querySelector('.dish-action');
      if (act) act.innerHTML = actionHTML(item, vi);
      var vs = el.querySelectorAll('[data-v]');
      for (var j = 0; j < vs.length; j++) {
        vs[j].setAttribute('aria-checked', String(Number(vs[j].getAttribute('data-vi')) === vi));
      }
      var single = el.querySelector('[data-single]');
      if (single) single.textContent = vLabel(v);
    }
  }

  /* --------------------------------------------------------- chrome & views */
  function renderChrome() {
    var mode = state.view;
    topbar.dataset.mode = mode;
    brand.hidden = mode !== 'home';
    backBtn.hidden = mode === 'home';
    topTitle.hidden = mode !== 'cat';
    searchWrap.hidden = mode !== 'search';
    topActions.hidden = mode === 'search';
    langBtn.textContent = state.lang === 'ar' ? 'EN' : 'ع';

    if (mode === 'cat') {
      var c = CAT_BY_ID[state.cat];
      topTitle.textContent = c ? catName(c) : '';
    }

    var tabs = document.querySelectorAll('.tab[data-tab]');
    for (var i = 0; i < tabs.length; i++) {
      var key = tabs[i].getAttribute('data-tab');
      tabs[i].classList.toggle('on', (key === 'home' && mode === 'home') || (key === 'cats' && mode === 'cat'));
    }

    if (mode === 'search' && state.focusSearch) {
      state.focusSearch = false;
      setTimeout(function () { try { searchInput.focus(); } catch (e) {} }, 60);
    }
  }

  function renderViews() {
    viewHome.hidden = state.view !== 'home';
    viewList.hidden = state.view === 'home';
    if (state.view === 'home') {
      renderRail();
      renderCatGrid();
    } else {
      renderList();
    }
  }

  function renderAll() {
    applyStatic();
    renderChrome();
    renderViews();
    syncCart();
    cartLabels();
  }

  /* ---------------------------------------------------------------- router */
  function applyRoute() {
    var h = location.hash || '#/';
    var prev = state.view;
    var m = h.match(/^#\/c\/([A-Za-z_]+)/);

    if (m && CAT_BY_ID[m[1]] && m[1] !== 'all') {
      state.view = 'cat';
      state.cat = m[1];
    } else if (h === '#/s') {
      state.view = 'search';
      state.cat = 'all';
    } else {
      state.view = 'home';
      state.cat = 'all';
    }

    if (prev === 'search' && state.view !== 'search') {
      state.query = '';
      searchInput.value = '';
      searchClear.hidden = true;
    }

    renderChrome();
    renderViews();
  }

  function onRouteChange() {
    applyRoute();
    var target = state.scrollTarget;
    state.scrollTarget = null;
    window.scrollTo(0, 0);
    if (target === 'cats') {
      requestAnimationFrame(function () {
        var el = $('catGrid');
        if (!el) return;
        var top = el.getBoundingClientRect().top + window.pageYOffset - 110;
        window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
      });
    }
  }

  function openSearch() {
    state.prevHash = (location.hash && location.hash !== '#/s') ? location.hash : '#/';
    if (location.hash === '#/s') { state.focusSearch = true; renderChrome(); return; }
    state.focusSearch = true;
    location.hash = '#/s';
  }

  function goBack() {
    if (state.view === 'search') {
      location.hash = state.prevHash || '#/';
    } else {
      location.hash = '#/';
    }
  }

  /* --------------------------------------------------------------- sheets */
  function sheetEl(kind) { return $('ov' + cap(kind)); }

  function openSheet(kind) {
    var ov = sheetEl(kind);
    if (!ov) return;
    ov.classList.add('open');
    document.body.classList.add('lock');
    var body = ov.querySelector('.sheet-body');
    if (body) body.scrollTop = 0;
    if (kind === 'cart') { cartLabels(); renderCartLines(); }
    if (kind === 'info') renderInfo();
    if (kind === 'filters') renderFilterSheet();
  }

  function closeSheet(kind) {
    var ov = sheetEl(kind);
    if (!ov) return;
    ov.classList.remove('open');
    if (!document.querySelector('.overlay.open')) document.body.classList.remove('lock');
  }

  var toastTimer;
  function toast(msg) {
    toastEl.innerHTML = '<svg class="ico"><use href="#i-check"/></svg><span>' + esc(msg) + '</span>';
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  /* ------------------------------------------------------------------ cart */
  function saveCart() {
    var arr = [];
    cart.forEach(function (e) { arr.push({ n: e.num, v: e.v, q: e.qty }); });
    LS.set('cart', arr);
  }

  function addToCart(num, vi, qty) {
    var it = BY_NUM[num];
    if (!it || !it.variants[vi]) return;
    var key = keyOf(num, vi);
    var e = cart.get(key);
    if (e) e.qty = Math.min(99, e.qty + qty);
    else cart.set(key, { num: num, v: vi, qty: Math.min(99, qty) });
    saveCart();
    syncCart();
    updateCard(num);
  }

  function changeQty(key, delta) {
    var e = cart.get(key);
    if (!e) return;
    var num = e.num;
    e.qty += delta;
    if (e.qty <= 0) cart.delete(key);
    else e.qty = Math.min(99, e.qty);
    saveCart();
    syncCart();
    updateCard(num);
  }

  /* ----------------------------------------------------------------- order */
  /* The order message is always English, whatever language the menu shows:
     the restaurant reads it. Plain text only, so it renders the same everywhere. */
  var ORDER_LABELS = {
    address: { delivery: 'Address', pickup: 'Name', dinein: 'Table' },
    type: { delivery: 'Delivery', pickup: 'Pickup', dinein: 'Dine-in' }
  };
  function buildMessage(addr, notes) {
    var id = 'TD-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    var rule = '--------------------';
    var lines = [];

    lines.push('*New order from Tea Day*');
    lines.push('Order no.: ' + id);
    if (needsBranch()) {
      var picked = chosenBranch();
      lines.push('Branch: ' + (picked ? picked.en : 'not selected'));
    } else {
      lines.push('Branch: Online');
    }
    lines.push('Type: ' + ORDER_LABELS.type[state.orderType]);
    if (addr) lines.push(ORDER_LABELS.address[state.orderType] + ': ' + addr);
    lines.push(rule);

    var i = 1;
    cart.forEach(function (e) {
      var it = BY_NUM[e.num];
      if (!it) return;
      var v = it.variants[e.v];
      var size = v.en ? ' (' + v.en + ')' : '';
      lines.push(i + '. ' + it.en + size + ' x ' + e.qty + ' = ' + (v.price * e.qty) + ' QAR');
      i++;
    });

    lines.push(rule);
    lines.push('*Total: ' + cartTotal() + ' QAR*');
    if (notes) lines.push('Notes: ' + notes);
    lines.push('Time: ' + new Date().toLocaleString('en-GB', {
      day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
    }));

    return lines.join('\n');
  }

  function openExternal(url) {
    var a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); }, 600);
  }

  function sendOrder() {
    if (!cart.size) return;
    if (needsBranch() && !chosenBranch()) {
      cartBranch.classList.remove('shake');
      void cartBranch.offsetWidth;
      cartBranch.classList.add('shake');
      cartBranch.focus();
      toast(t('needBranch'));
      return;
    }
    var addr = addrInput.value.trim();
    if (!addr) {
      addrInput.classList.remove('shake');
      void addrInput.offsetWidth;
      addrInput.classList.add('shake');
      addrInput.focus();
      toast(fmt(t('needField'), { f: addrLabel.textContent }));
      return;
    }
    var msg = buildMessage(addr, noteInput.value.trim());
    var target = (needsBranch() ? chosenBranch() : null) || mainBranch();
    openExternal('https://wa.me/' + target.wa + '?text=' + encodeURIComponent(msg));

    cart.clear();
    saveCart();
    syncCart();
    addrInput.value = '';
    noteInput.value = '';
    closeSheet('cart');
    toast(t('sentToast'));
  }

  function copyOrder() {
    if (!cart.size) return;
    var msg = buildMessage(addrInput.value.trim(), noteInput.value.trim());
    var done = function () { toast(t('copiedToast')); };
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = msg;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(done, fallback);
    } else { fallback(); }
  }

  /* -------------------------------------------------------------- controls */
  function setLang(l) {
    if (l !== 'ar' && l !== 'en') return;
    state.lang = l;
    LS.set('lang', l);
    renderAll();
    if (state.detail) renderDetail();
    if (ovCart.classList.contains('open')) renderCartLines();
    if (ovInfo.classList.contains('open')) renderInfo();
    if (ovFilters.classList.contains('open')) renderFilterSheet();
  }

  function setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    docEl.setAttribute('data-theme', state.theme);
    themeBtn.innerHTML = '<svg class="ico"><use href="#i-' + (state.theme === 'dark' ? 'sun' : 'moon') + '"/></svg>';
    var meta = $('metaTheme');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#08110D' : '#F6F2E9');
    LS.set('theme', state.theme);
  }

  function setBranch(id) {
    state.branch = id;
    LS.set('branch', id);
    renderCartBranch();
    if (ovInfo.classList.contains('open')) renderInfo();
  }

  function openDetail(num) {
    var it = BY_NUM[num];
    if (!it) return;
    state.detail = { num: num, vi: selOf(it), qty: 1 };
    renderDetail();
    openSheet('detail');
  }

  function resetFilters() {
    state.filters.price = 'all';
    state.filters.tag = 'all';
    state.sort = 'menu';
    renderFilterSheet();
    renderList();
  }

  /* --------------------------------------------------------------- events */
  document.addEventListener('click', function (ev) {
    var el;

    if ((el = ev.target.closest('[data-close]'))) { closeSheet(el.getAttribute('data-close')); return; }

    if ((el = ev.target.closest('[data-open-cart]'))) { openSheet('cart'); return; }
    if ((el = ev.target.closest('#cartbar'))) { openSheet('cart'); return; }
    if ((el = ev.target.closest('[data-open-info]'))) { openSheet('info'); return; }

    if ((el = ev.target.closest('[data-tab]'))) {
      var tab = el.getAttribute('data-tab');
      if (tab === 'home') {
        state.scrollTarget = null;
        if (location.hash === '#/' || !location.hash) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        else location.hash = '#/';
      } else if (tab === 'cats') {
        state.scrollTarget = 'cats';
        if (location.hash === '#/' || !location.hash) onRouteChange();
        else location.hash = '#/';
      }
      return;
    }

    if ((el = ev.target.closest('[data-quick]'))) {
      searchInput.value = el.getAttribute('data-quick');
      state.query = searchInput.value;
      searchClear.hidden = false;
      renderList();
      return;
    }

    if ((el = ev.target.closest('[data-price]'))) {
      state.filters.price = el.getAttribute('data-price');
      renderFilterSheet();
      renderList();
      return;
    }
    if ((el = ev.target.closest('[data-tag]'))) {
      state.filters.tag = el.getAttribute('data-tag');
      renderFilterSheet();
      renderList();
      return;
    }
    if ((el = ev.target.closest('[data-clear-filter]'))) {
      var k = el.getAttribute('data-clear-filter');
      if (k === 'price') state.filters.price = 'all';
      if (k === 'tag') state.filters.tag = 'all';
      renderList();
      return;
    }
    if ((el = ev.target.closest('[data-clear-filters]'))) {
      resetFilters();
      return;
    }

    if ((el = ev.target.closest('#filterBtn'))) { openSheet('filters'); return; }
    if ((el = ev.target.closest('#applyFilters'))) { closeSheet('filters'); return; }
    if ((el = ev.target.closest('#resetFilters'))) { resetFilters(); return; }

    if ((el = ev.target.closest('[data-browse-menu]'))) {
      closeSheet('cart');
      location.hash = '#/';
      return;
    }

    if ((el = ev.target.closest('[data-v]'))) {
      var vNum = el.getAttribute('data-v');
      state.sel[vNum] = Number(el.getAttribute('data-vi'));
      updateCard(vNum);
      return;
    }

    if ((el = ev.target.closest('[data-add]'))) {
      addToCart(el.getAttribute('data-add'), Number(el.getAttribute('data-vi')) || 0, 1);
      toast(t('addedToast'));
      return;
    }

    if ((el = ev.target.closest('[data-inc],[data-dec]'))) {
      var inc = el.hasAttribute('data-inc');
      var num = inc ? el.getAttribute('data-inc') : el.getAttribute('data-dec');
      var vi = Number(el.getAttribute('data-vi')) || 0;
      changeQty(keyOf(num, vi), inc ? 1 : -1);
      return;
    }

    if ((el = ev.target.closest('[data-rm]'))) {
      var rk = el.getAttribute('data-rm');
      var e2 = cart.get(rk);
      if (e2) {
        var rmNum = e2.num;
        cart.delete(rk);
        saveCart();
        syncCart();
        updateCard(rmNum);
      }
      return;
    }

    if ((el = ev.target.closest('[data-dv]'))) {
      if (!state.detail) return;
      state.detail.vi = Number(el.getAttribute('data-dv'));
      state.sel[state.detail.num] = state.detail.vi;
      updateCard(state.detail.num);
      renderDetail();
      return;
    }

    if ((el = ev.target.closest('[data-dq]'))) {
      if (!state.detail) return;
      var it2 = BY_NUM[state.detail.num];
      state.detail.qty = Math.max(1, Math.min(99, state.detail.qty + Number(el.getAttribute('data-dq'))));
      var qEl = $('dQty'), tEl = $('dTotal');
      if (qEl) qEl.textContent = state.detail.qty;
      if (tEl && it2) tEl.textContent = (it2.variants[state.detail.vi].price * state.detail.qty) + ' QAR';
      return;
    }

    if ((el = ev.target.closest('[data-dadd]'))) {
      if (!state.detail) return;
      addToCart(state.detail.num, state.detail.vi, state.detail.qty);
      closeSheet('detail');
      toast(t('addedToast'));
      return;
    }

    if ((el = ev.target.closest('[data-branch]'))) {
      setBranch(el.getAttribute('data-branch'));
      toast(t('branchChanged'));
      return;
    }

    if ((el = ev.target.closest('[data-copy]'))) { copyOrder(); return; }

    if ((el = ev.target.closest('[data-clear-cart]'))) {
      cart.clear();
      saveCart();
      syncCart();
      renderCartLines();
      toast(t('clearedToast'));
      return;
    }

    if ((el = ev.target.closest('[data-open-item]'))) { openDetail(el.getAttribute('data-open-item')); return; }

    var card = ev.target.closest('.dish');
    if (card && !ev.target.closest('.dish-vars, .dish-action, .cl-remove')) {
      openDetail(card.getAttribute('data-item'));
    }
  });

  backBtn.addEventListener('click', goBack);
  brand.addEventListener('click', function (ev) {
    if (state.view === 'home') {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  searchBtn.addEventListener('click', openSearch);
  $('heroSearch').addEventListener('click', openSearch);

  searchInput.addEventListener('input', function () {
    state.query = searchInput.value;
    searchClear.hidden = !state.query;
    renderList();
  });

  searchClear.addEventListener('click', function () {
    searchInput.value = '';
    state.query = '';
    searchClear.hidden = true;
    searchInput.focus();
    renderList();
  });

  sortSelect.addEventListener('change', function () {
    state.sort = sortSelect.value;
    renderList();
  });

  cartBranch.addEventListener('change', function () { setBranch(cartBranch.value); });
  themeBtn.addEventListener('click', function () { setTheme(state.theme === 'dark' ? 'light' : 'dark'); });
  langBtn.addEventListener('click', function () { setLang(state.lang === 'ar' ? 'en' : 'ar'); });
  $('sendBtn').addEventListener('click', sendOrder);

  var seg = $('orderTypeSeg');
  seg.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-type]');
    if (!b) return;
    state.orderType = b.getAttribute('data-type');
    var btns = seg.querySelectorAll('.seg-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i] === b);
    cartLabels();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      var open = document.querySelector('.overlay.open');
      if (open) closeSheet(open.id.replace('ov', '').toLowerCase());
    }
    if (ev.key === '/' && !document.querySelector('.overlay.open') && document.activeElement !== searchInput && !/input|textarea/i.test(document.activeElement.tagName)) {
      ev.preventDefault();
      openSearch();
    }
  });

  window.addEventListener('hashchange', onRouteChange);

  /* ------------------------------------------------------------------ init */
  function init() {
    state.lang = LS.get('lang', 'ar') === 'en' ? 'en' : 'ar';
    state.theme = LS.get('theme', 'light') === 'dark' ? 'dark' : 'light';
    var savedBranch = LS.get('branch', state.branch);
    if (BRANCHES.some(function (b) { return b.id === savedBranch; })) state.branch = savedBranch;

    var saved = LS.get('cart', []);
    if (Object.prototype.toString.call(saved) === '[object Array]') {
      saved.forEach(function (e) {
        if (!e) return;
        var it = BY_NUM[e.n];
        if (!it || !it.variants[e.v]) return;
        cart.set(keyOf(e.n, e.v), { num: e.n, v: e.v, qty: Math.max(1, Math.min(99, Number(e.q) || 1)) });
      });
    }

    setTheme(state.theme);
    applyRoute();
    renderAll();
    syncCart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
