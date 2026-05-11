// Sample Menu Data
let defaultMenuData = [
  { id: 1, name: "Spicy Arrabbiata", price: 450, category: "Veg", image: "https://images.unsplash.com/photo-1550461716-dbf266b2a8a7?auto=format&fit=crop&w=400&q=80", cal: 400, isRecommended: true },
  { id: 2, name: "Chicken Teriyaki", price: 580, category: "Non-Veg", image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=400&q=80", cal: 600, isRecommended: false },
  { id: 3, name: "Spring Rolls", price: 250, category: "Starters", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80", cal: 300, isRecommended: false },
  { id: 4, name: "Margherita Pizza", price: 390, category: "Veg", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80", cal: 800, isRecommended: true },
  { id: 5, name: "Truffle Fries", price: 220, category: "Starters", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80", cal: 450, isRecommended: false },
  { id: 6, name: "Grilled Salmon", price: 750, category: "Non-Veg", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80", cal: 500, isRecommended: true }
];

let menuData = JSON.parse(localStorage.getItem('menuData')) || defaultMenuData;

// State
let cart = [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let currentOrderId = localStorage.getItem('currentOrderId') || null;

function saveOrders() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

function saveMenu() {
  localStorage.setItem('menuData', JSON.stringify(menuData));
}

// DOM Elements
const views = document.querySelectorAll('.view');
const navBtns = document.querySelectorAll('.nav-btn');
const menuGrid = document.getElementById('menuGrid');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartBadge = document.getElementById('cartBadge');
const cartTotalValue = document.getElementById('cartTotalValue');
const goToCheckoutBtn = document.getElementById('goToCheckoutBtn');
const catBtns = document.querySelectorAll('.cat-btn');

// --- Translations ---
const translations = {
  en: {
    heroTitle: "Gourmet Digital",
    heroSub: "Exquisite Flavors • Unmatched Experience",
    searchPlaceholder: "Search for flavors...",
    catAll: "All",
    catStarters: "Starters",
    catVeg: "Vegetarian",
    catNonVeg: "Non-Veg",
    addToTray: "Add to Tray",
    chefsChoice: "✨ CHEF'S CHOICE",
    "Spicy Arrabbiata": "Spicy Arrabbiata",
    "Chicken Teriyaki": "Chicken Teriyaki",
    "Spring Rolls": "Spring Rolls",
    "Margherita Pizza": "Margherita Pizza",
    "Truffle Fries": "Truffle Fries",
    "Grilled Salmon": "Grilled Salmon",
    navMenu: "Menu",
    navTrack: "Tracking",
    navKitchen: "Kitchen",
    navAdmin: "Admin",
    themeToggle: "Toggle Theme"
  },
  es: {
    heroTitle: "Gourmet Digital",
    heroSub: "Sabores Exquisitos • Experiencia Inigualable",
    searchPlaceholder: "Buscar sabores...",
    catAll: "Todo",
    catStarters: "Entrantes",
    catVeg: "Vegetariano",
    catNonVeg: "No Vegetariano",
    addToTray: "Añadir a la Bandeja",
    chefsChoice: "✨ ELECCIÓN DEL CHEF",
    "Spicy Arrabbiata": "Arrabbiata Picante",
    "Chicken Teriyaki": "Pollo Teriyaki",
    "Spring Rolls": "Rollitos de Primavera",
    "Margherita Pizza": "Pizza Margarita",
    "Truffle Fries": "Papas Fritas con Trufa",
    "Grilled Salmon": "Salmón a la Parrilla",
    navMenu: "Menú",
    navTrack: "Rastreo",
    navKitchen: "Cocina",
    navAdmin: "Admin",
    themeToggle: "Cambiar Tema"
  },
  fr: {
    heroTitle: "Gourmet Digital",
    heroSub: "Saveurs Exquises • Expérience Inégalée",
    searchPlaceholder: "Rechercher des saveurs...",
    catAll: "Tout",
    catStarters: "Entrées",
    catVeg: "Végétarien",
    catNonVeg: "Non-Végé",
    addToTray: "Ajouter au Plateau",
    chefsChoice: "✨ CHOIX DU CHEF",
    "Spicy Arrabbiata": "Arrabbiata Épicée",
    "Chicken Teriyaki": "Poulet Teriyaki",
    "Spring Rolls": "Rouleaux de Printemps",
    "Margherita Pizza": "Pizza Margherita",
    "Truffle Fries": "Frites à la Truffe",
    "Grilled Salmon": "Saumon Grillé",
    navMenu: "Menu",
    navTrack: "Suivi",
    navKitchen: "Cuisine",
    navAdmin: "Admin",
    themeToggle: "Changer le Thème"
  },
  hi: {
    heroTitle: "Gourmet Digital",
    heroSub: "उत्कृष्ट स्वाद • बेजोड़ अनुभव",
    searchPlaceholder: "स्वाद खोजें...",
    catAll: "सभी",
    catStarters: "स्टार्टर्स",
    catVeg: "शाकाहारी",
    catNonVeg: "मांसाहारी",
    addToTray: "ट्रे में जोड़ें",
    chefsChoice: "✨ शेफ की पसंद",
    "Spicy Arrabbiata": "मसालेदार अररबियाटा",
    "Chicken Teriyaki": "चिकन तेरियाकी",
    "Spring Rolls": "स्प्रिंग रोल",
    "Margherita Pizza": "मार्गेरिटा पिज्जा",
    "Truffle Fries": "ट्रफल फ्राइज़",
    "Grilled Salmon": "ग्रिल्ड सैल्मन",
    navMenu: "मेनू",
    navTrack: "ट्रैकिंग",
    navKitchen: "रसोई",
    navAdmin: "एडमिन",
    themeToggle: "थीम बदलें"
  },
  kn: {
    heroTitle: "Gourmet Digital",
    heroSub: "ಅತ್ಯುತ್ತಮ ರುಚಿ • ಸಾಟಿಯಿಲ್ಲದ ಅನುಭವ",
    searchPlaceholder: "ರುಚಿಗಳನ್ನು ಹುಡುಕಿ...",
    catAll: "ಎಲ್ಲಾ",
    catStarters: "ಸ್ಟಾರ್ಟರ್ಸ್",
    catVeg: "ಸಸ್ಯಾಹಾರಿ",
    catNonVeg: "ಮಾಂಸಾಹಾರಿ",
    addToTray: "ಟ್ರೇಗೆ ಸೇರಿಸಿ",
    chefsChoice: "✨ ಬಾಣಸಿಗರ ಆಯ್ಕೆ",
    "Spicy Arrabbiata": "ಸ್ಪೈಸಿ ಅರ್ರಾಬಿಯಾಟ್ಟಾ",
    "Chicken Teriyaki": "ಚಿಕನ್ ತೆರಿಯಾಕಿ",
    "Spring Rolls": "ಸ್ಪ್ರಿಂಗ್ ರೋಲ್ಸ್",
    "Margherita Pizza": "ಮಾರ್ಗೆರಿಟಾ ಪಿಜ್ಜಾ",
    "Truffle Fries": "ಟ್ರಫಲ್ ಫ್ರೈಸ್",
    "Grilled Salmon": "ಗ್ರಿಲ್ಡ್ ಸ್ಯಾಲ್ಮನ್",
    navMenu: "ಮೆನು",
    navTrack: "ಟ್ರ್ಯಾಕಿಂಗ್",
    navKitchen: "ಅಡುಗೆಮನೆ",
    navAdmin: "ನಿರ್ವಾಹಕ",
    themeToggle: "ಥೀಮ್ ಬದಲಾಯಿಸಿ"
  },
  te: {
    heroTitle: "Gourmet Digital",
    heroSub: "అద్భుతమైన రుచులు • సాటిలేని అనుభవం",
    searchPlaceholder: "రుచులను వెతకండి...",
    catAll: "అన్నీ",
    catStarters: "స్టార్టర్స్",
    catVeg: "శాకాహారి",
    catNonVeg: "మాంసాహారి",
    addToTray: "ట్రేలో జోడించండి",
    chefsChoice: "✨ చెఫ్ ఎంపిక",
    "Spicy Arrabbiata": "స్పైసీ అరాబియాటా",
    "Chicken Teriyaki": "చికెన్ టెరియాకి",
    "Spring Rolls": "స్ప్రింగ్ రోల్స్",
    "Margherita Pizza": "మార్గెరిటా పిజ్జా",
    "Truffle Fries": "ట్రఫుల్ ఫ్రైస్",
    "Grilled Salmon": "గ్రిల్డ్ సాల్మన్",
    navMenu: "మెనూ",
    navTrack: "ట్రాకింగ్",
    navKitchen: "వంటగది",
    navAdmin: "అడ్మిన్",
    themeToggle: "థీమ్ మార్చండి"
  },
  ta: {
    heroTitle: "Gourmet Digital",
    heroSub: "சிறந்த சுவை • இணையற்ற அனுபவம்",
    searchPlaceholder: "சுவைகளைத் தேடுங்கள்...",
    catAll: "அனைத்தும்",
    catStarters: "தொடக்க உணவுகள்",
    catVeg: "சைவம்",
    catNonVeg: "அசைவம்",
    addToTray: "தட்டில் சேர்க்க",
    chefsChoice: "✨ சமையல்காரரின் தேர்வு",
    "Spicy Arrabbiata": "காரமான அராபியாட்டா",
    "Chicken Teriyaki": "சிக்கன் டெரியாகி",
    "Spring Rolls": "ஸ்பிரிங் ரோల్ஸ்",
    "Margherita Pizza": "மார்கெரிட்டா பீட்சா",
    "Truffle Fries": "ட்ரஃபிள் ஃப்ரைஸ்",
    "Grilled Salmon": "கிரில்ட் சால்மன்",
    navMenu: "மெனு",
    navTrack: "கண்காணிப்பு",
    navKitchen: "சமையலறை",
    navAdmin: "நிர்வாகி",
    themeToggle: "தீம் மாற்றவும்"
  },
  de: {
    heroTitle: "Gourmet Digital",
    heroSub: "Erlesene Aromen • Unvergleichliches Erlebnis",
    searchPlaceholder: "Suche nach Aromen...",
    catAll: "Alle",
    catStarters: "Vorspeisen",
    catVeg: "Vegetarisch",
    catNonVeg: "Nicht-Veg",
    addToTray: "Zum Tablett hinzufügen",
    chefsChoice: "✨ EMPFEHLUNG DES CHEFKOCHS",
    "Spicy Arrabbiata": "Pikante Arrabbiata",
    "Chicken Teriyaki": "Hähnchen-Teriyaki",
    "Spring Rolls": "Frühlingsrollen",
    "Margherita Pizza": "Pizza Margherita",
    "Truffle Fries": "Trüffel-Pommes",
    "Grilled Salmon": "Gegrillter Lachs",
    navMenu: "Menü",
    navTrack: "Verfolgung",
    navKitchen: "Küche",
    navAdmin: "Admin",
    themeToggle: "Thema wechseln"
  },
  ru: {
    heroTitle: "Gourmet Digital",
    heroSub: "Изысканные вкусы • Непревзойденный опыт",
    searchPlaceholder: "Поиск вкусов...",
    catAll: "Все",
    catStarters: "Закуски",
    catVeg: "Вегетарианское",
    catNonVeg: "Мясное",
    addToTray: "Добавить в поднос",
    chefsChoice: "✨ ВЫБОР ШЕФ-ПОВАРА",
    "Spicy Arrabbiata": "Острая Аррабиата",
    "Chicken Teriyaki": "Курица Терияки",
    "Spring Rolls": "Спринг-роллы",
    "Margherita Pizza": "Пицца Маргарита",
    "Truffle Fries": "Трюфельный картофель",
    "Grilled Salmon": "Лосось на гриле",
    navMenu: "Меню",
    navTrack: "Отслеживание",
    navKitchen: "Кухня",
    navAdmin: "Админ",
    themeToggle: "Сменить тему"
  },
  zh: {
    heroTitle: "Gourmet Digital",
    heroSub: "绝妙风味 • 无与伦比的体验",
    searchPlaceholder: "搜索风味...",
    catAll: "全部",
    catStarters: "开胃菜",
    catVeg: "素食",
    catNonVeg: "非素食",
    addToTray: "添加到托盘",
    chefsChoice: "✨ 厨师推荐",
    "Spicy Arrabbiata": "香辣阿拉比亚塔",
    "Chicken Teriyaki": "照烧鸡肉",
    "Spring Rolls": "春卷",
    "Margherita Pizza": "玛格丽塔比萨",
    "Truffle Fries": "松露薯条",
    "Grilled Salmon": "烤鲑鱼",
    navMenu: "菜单",
    navTrack: "追踪",
    navKitchen: "厨房",
    navAdmin: "管理",
    themeToggle: "切换主题"
  },
  ja: {
    heroTitle: "Gourmet Digital",
    heroSub: "極上の味 • 比類なき体験",
    searchPlaceholder: "フレーバーを検索...",
    catAll: "すべて",
    catStarters: "前菜",
    catVeg: "ベジタリアン",
    catNonVeg: "ノンベジ",
    addToTray: "トレイに追加",
    chefsChoice: "✨ シェフのおすすめ",
    "Spicy Arrabbiata": "スパイシー・アラビアータ",
    "Chicken Teriyaki": "チキン照り焼き",
    "Spring Rolls": "春巻き",
    "Margherita Pizza": "マルゲリータ・ピザ",
    "Truffle Fries": "トリュフフライ",
    "Grilled Salmon": "鮭のグリル",
    navMenu: "メニュー",
    navTrack: "追跡",
    navKitchen: "キッチン",
    navAdmin: "管理者",
    themeToggle: "テーマ切替"
  },
  ar: {
    heroTitle: "Gourmet Digital",
    heroSub: "نكهات رائعة • تجربة لا مثيل لها",
    searchPlaceholder: "ابحث عن النكهات...",
    catAll: "الكل",
    catStarters: "مقبلات",
    catVeg: "نباتي",
    catNonVeg: "غير نباتي",
    addToTray: "أضف إلى الصينية",
    chefsChoice: "✨ اختيار الشيف",
    "Spicy Arrabbiata": "أرابياتا حارة",
    "Chicken Teriyaki": "دجاج ترياكي",
    "Spring Rolls": "سبرينغ رول",
    "Margherita Pizza": "بيتزا مارغريتا",
    "Truffle Fries": "بطاطس ترافل",
    "Grilled Salmon": "سلمون مشوي",
    navMenu: "القائمة",
    navTrack: "تتبع",
    navKitchen: "المطبخ",
    navAdmin: "المشرف",
    themeToggle: "تبديل المظهر"
  }
};

let currentLang = localStorage.getItem('lang') || 'en';

function applyTranslations() {
  const t = translations[currentLang] || translations['en'];
  
  const heroTitle = document.querySelector('.hero h1');
  if (heroTitle) heroTitle.innerText = t.heroTitle;
  const heroSub = document.querySelector('.hero p');
  if (heroSub) heroSub.innerText = t.heroSub;
  
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;
  
  const catBtns = document.querySelectorAll('.cat-btn');
  catBtns.forEach(btn => {
    const cat = btn.getAttribute('data-cat');
    if (cat === 'All') btn.innerText = t.catAll;
    if (cat === 'Starters') btn.innerText = t.catStarters;
    if (cat === 'Veg') btn.innerText = t.catVeg;
    if (cat === 'Non-Veg') btn.innerText = t.catNonVeg;
  });
  
  const sideNavBtns = document.querySelectorAll('.sidebar-nav .nav-btn');
  if(sideNavBtns.length >= 4) {
      sideNavBtns[0].innerHTML = `<i class="fa-solid fa-book-open"></i> ${t.navMenu}`;
      sideNavBtns[1].innerHTML = `<i class="fa-solid fa-route"></i> ${t.navTrack}`;
      sideNavBtns[2].innerHTML = `<i class="fa-solid fa-fire-burner"></i> ${t.navKitchen}`;
      sideNavBtns[3].innerHTML = `<i class="fa-solid fa-chart-line"></i> ${t.navAdmin}`;
  }
  
  const bottomNavBtns = document.querySelectorAll('.bottom-nav .nav-btn span');
  if(bottomNavBtns.length >= 4) {
      bottomNavBtns[0].innerText = t.navMenu;
      bottomNavBtns[1].innerText = t.navTrack;
      bottomNavBtns[2].innerText = t.navKitchen;
      bottomNavBtns[3].innerText = t.navAdmin;
  }
  
  const themeLabel = document.querySelector('.theme-label');
  if(themeLabel) themeLabel.innerText = t.themeToggle;
  
  const activeCat = document.querySelector('.cat-btn.active')?.getAttribute('data-cat') || 'All';
  renderMenu(activeCat);
}

function setupLangToggle() {
  const langSwitch = document.getElementById('langSwitch');
  if (langSwitch) {
    langSwitch.value = currentLang;
    langSwitch.addEventListener('change', (e) => {
      currentLang = e.target.value;
      localStorage.setItem('lang', currentLang);
      applyTranslations();
    });
  }
}

// --- Initialization ---
function init() {
  setupEventListeners();
  setupThemeToggle();
  setupLangToggle();
  applyTranslations();
}

function setupEventListeners() {
  // Navigation
  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      navBtns.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const target = e.currentTarget.getAttribute('data-target');
      showView(target);
    });
  });

  // Category Filter
  catBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      catBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderMenu(e.target.getAttribute('data-cat'));
    });
  });

  // Cart Overlay
  cartToggleBtn.addEventListener('click', () => cartOverlay.classList.add('active'));
  closeCartBtn.addEventListener('click', () => cartOverlay.classList.remove('active'));
  
  goToCheckoutBtn.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
    showView('checkout-view');
    renderCheckout();
  });

  // Checkout Form
  document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);

  // Admin & Kitchen Login
  document.getElementById('adminLoginBtn').addEventListener('click', handleAdminLogin);
  document.getElementById('kitchenLoginBtn').addEventListener('click', handleKitchenLogin);
}

function showView(viewId) {
  views.forEach(v => v.classList.remove('active'));
  document.getElementById(viewId).classList.add('active');
  
  // Specific view logic
  if(viewId === 'tracking-view') renderTracking();
}

// --- Theme Toggling ---
function setupThemeToggle() {
  const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
  const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : null;

  if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') toggleSwitch.checked = true;
  }

  toggleSwitch.addEventListener('change', function(e) {
    if (e.target.checked) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }    
  });
}

// --- Menu Logic ---
function renderMenu(category) {
  menuGrid.innerHTML = '';
  const filtered = category === 'All' ? menuData : menuData.filter(d => d.category === category);
  
  filtered.forEach(dish => {
    const t = translations[currentLang] || translations['en'];
    const dishName = t[dish.name] || dish.name;
    let badgeText = t.chefsChoice || "✨ CHEF'S CHOICE";
    let catText = dish.category;
    if (catText === 'Veg') catText = t.catVeg || catText;
    else if (catText === 'Non-Veg') catText = t.catNonVeg || catText;
    else if (catText === 'Starters') catText = t.catStarters || catText;

    const badgeHtml = dish.isRecommended ? `<span style="background:#ffd700; color:#000; padding:2px 8px; border-radius:10px; font-size:10px; font-weight:bold; position:absolute; top:10px; right:10px; z-index:1;">${badgeText}</span>` : '';

    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <div style="position:relative;">
        ${badgeHtml}
        <img src="${dish.image}" class="menu-img" alt="${dishName}">
      </div>
      <div class="menu-content">
        <div class="menu-header">
          <div class="menu-title">${dishName}</div>
          <div class="menu-price">₹${dish.price}</div>
        </div>
        <div class="menu-meta">🔥 ${dish.cal} kcal • ${catText}</div>
        <button class="add-btn" onclick="addToCart(${dish.id})">${t.addToTray || "Add to Tray"}</button>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// --- Cart Logic ---
window.addToCart = function(id) {
  const item = menuData.find(d => d.id === id);
  cart.push(item);
  updateCartUI();
  
  // Create a small float notification (Toast equivalent)
  const toast = document.createElement('div');
  toast.innerText = `Added ${item.name}!`;
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.right = '20px';
  toast.style.background = 'var(--primary)';
  toast.style.color = 'white';
  toast.style.padding = '10px 20px';
  toast.style.borderRadius = '20px';
  toast.style.zIndex = '1000';
  toast.style.boxShadow = 'var(--shadow-md)';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

function updateCartUI() {
  cartBadge.innerText = cart.length;
  cartItemsList.innerHTML = '';
  let total = 0;
  
  if (cart.length === 0) {
    cartItemsList.innerHTML = '<p style="text-align:center; color:var(--text-muted); margin-top:20px;">Your tray is empty.</p>';
    goToCheckoutBtn.disabled = true;
  } else {
    goToCheckoutBtn.disabled = false;
    cart.forEach((item, index) => {
      total += item.price;
      cartItemsList.innerHTML += `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>₹${item.price}</p>
          </div>
          <button class="icon-btn" style="color:var(--primary); font-size:14px;" onclick="removeFromCart(${index})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
    });
  }
  cartTotalValue.innerText = `₹${total}`;
}

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// --- Checkout Logic ---
function renderCheckout() {
  const list = document.getElementById('checkoutItems');
  list.innerHTML = '';
  let total = 0;
  
  if(cart.length === 0) {
    list.innerHTML = '<li>Tray is empty.</li>';
  } else {
    cart.forEach(item => {
      total += item.price;
      list.innerHTML += `<li><span>${item.name}</span> <span>₹${item.price}</span></li>`;
    });
  }
  document.getElementById('checkoutTotal').innerText = `₹${total}`;
}

function handleCheckout(e) {
  e.preventDefault();
  if (cart.length === 0) return alert("Your tray is empty!");

  const name = document.getElementById('custName').value;
  const table = document.getElementById('custTable').value;
  const method = document.getElementById('payMethod').value;
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const order = {
    id: 'ORD-' + Math.floor(Date.now() / 1000),
    name, table, method, total, items: [...cart],
    status: 'Pending', time: new Date().toLocaleTimeString(), promo: 'None'
  };

  orders.push(order);
  saveOrders();
  
  currentOrderId = order.id;
  localStorage.setItem('currentOrderId', currentOrderId);
  
  cart = []; // clear cart
  updateCartUI();
  document.getElementById('checkoutForm').reset();
  
  // Switch to tracking and activate sidebar nav
  navBtns.forEach(b => b.classList.remove('active'));
  document.querySelector('[data-target="tracking-view"]').classList.add('active');
  showView('tracking-view');
}

// --- Tracking & Entertainment Logic ---
const triviaQuestions = [
  { q: "Which country invented pizza?", opts: ["Italy", "USA", "France", "Greece"], ans: "Italy" },
  { q: "What is the main ingredient in hummus?", opts: ["Lentils", "Chickpeas", "Beans", "Peas"], ans: "Chickpeas" },
  { q: "Which spice is the most expensive in the world?", opts: ["Vanilla", "Saffron", "Cardamom", "Cinnamon"], ans: "Saffron" }
];
let currentTrivia = 0;
let score = 0;

function renderTracking() {
  if (!currentOrderId) {
    document.getElementById('noOrderMsg').style.display = 'block';
    document.getElementById('trackingContent').style.display = 'none';
    document.getElementById('trackOrderId').innerText = '';
    return;
  }

  const o = orders.find(ord => ord.id === currentOrderId);
  if(!o) return;

  document.getElementById('noOrderMsg').style.display = 'none';
  document.getElementById('trackingContent').style.display = 'block';
  document.getElementById('trackOrderId').innerText = `#${currentOrderId}`;

  // Simple simulated animation linked to real order status
  const steps = document.querySelectorAll('.timeline-step');
  steps.forEach(s => s.classList.remove('active'));
  
  if (o.status === 'Pending') {
    steps[0].classList.add('active'); // Received
    steps[1].classList.add('active'); // Cooking
  } else if (o.status === 'Ready to Serve') {
    steps[0].classList.add('active');
    steps[1].classList.add('active');
    steps[2].classList.add('active'); // Plating & Ready
  } else if (o.status === 'Served' || o.status === 'Completed') {
    steps[0].classList.add('active');
    steps[1].classList.add('active');
    steps[2].classList.add('active');
    document.getElementById('trackOrderId').innerText += ' (Delivered)';
  }

  // Init Trivia
  if (!document.getElementById('triviaSuccess').style.display || document.getElementById('triviaSuccess').style.display === 'none') {
      currentTrivia = 0;
      score = 0;
      document.getElementById('triviaSuccess').style.display = 'none';
      document.getElementById('triviaContainer').style.display = 'block';
      document.getElementById('triviaFeedback').innerText = '';
      loadTrivia();
  }
}

function loadTrivia() {
  if (currentTrivia >= triviaQuestions.length) {
    document.getElementById('triviaContainer').style.display = 'none';
    if (score === triviaQuestions.length) {
      document.getElementById('triviaSuccess').style.display = 'block';
      // Attach promo code to the order
      const ord = orders.find(o => o.id === currentOrderId);
      if(ord) {
        ord.promo = 'SWEET-WAIT';
        saveOrders();
      }
    }
    return;
  }

  const q = triviaQuestions[currentTrivia];
  document.getElementById('triviaQuestion').innerText = `Q${currentTrivia+1}: ${q.q}`;
  
  const optsDiv = document.getElementById('triviaOptions');
  optsDiv.innerHTML = '';
  
  q.opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.innerText = opt;
    btn.onclick = () => {
      if (opt === q.ans) {
        score++;
        document.getElementById('triviaFeedback').innerText = "✅ Correct!";
        document.getElementById('triviaFeedback').style.color = "var(--primary)";
      } else {
        document.getElementById('triviaFeedback').innerText = `❌ Oops! The answer was ${q.ans}`;
        document.getElementById('triviaFeedback').style.color = "var(--text-muted)";
      }
      currentTrivia++;
      setTimeout(loadTrivia, 1000);
    };
    optsDiv.appendChild(btn);
  });
}

// --- Kitchen Logic ---
function handleKitchenLogin() {
  const pin = document.getElementById('kitchenPin').value;
  if (pin === '1234') {
    document.getElementById('kitchenLogin').style.display = 'none';
    document.getElementById('kitchenDashboard').style.display = 'block';
    renderKitchenDashboard();
  } else {
    document.getElementById('kitchenError').innerText = "Incorrect PIN. (Hint: 1234)";
  }
}

function renderKitchenDashboard() {
  const tbody = document.getElementById('kitchenOrdersList');
  const hbody = document.getElementById('kitchenHistoryList');
  tbody.innerHTML = '';
  hbody.innerHTML = '';
  
  const pendingOrders = orders.filter(o => o.status === 'Pending');
  const historyOrders = orders.filter(o => o.status !== 'Pending');
  
  if(pendingOrders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="padding:15px; text-align:center; color:var(--text-muted);">No pending orders to prepare.</td></tr>';
  } else {
    pendingOrders.forEach(o => {
      let itemsStr = o.items.map(i => i.name).join(', ');
      tbody.innerHTML += `
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px 10px;"><strong>${o.id}</strong></td>
          <td style="padding: 15px 10px;"><span class="badge badge-purple">${o.table}</span></td>
          <td style="padding: 15px 10px; max-width: 200px;">${itemsStr}</td>
          <td style="padding: 15px 10px;"><small style="color:var(--text-muted);">${o.time}</small></td>
          <td style="padding: 15px 10px;">
            <button class="btn-primary" style="padding: 6px 12px; font-size: 14px; background-color: var(--primary);" onclick="markReady('${o.id}')">Ready to Serve</button>
          </td>
        </tr>
      `;
    });
  }

  if(historyOrders.length === 0) {
    hbody.innerHTML = '<tr><td colspan="5" style="padding:15px; text-align:center; color:var(--text-muted);">No history.</td></tr>';
  } else {
    [...historyOrders].reverse().forEach(o => {
      let itemsStr = o.items.map(i => i.name).join(', ');
      let badge = o.status === 'Ready to Serve' ? `<span class="badge badge-blue">Ready</span>` : `<span class="badge badge-green">${o.status}</span>`;
      hbody.innerHTML += `
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px 10px;"><strong>${o.id}</strong></td>
          <td style="padding: 15px 10px;">${o.table}</td>
          <td style="padding: 15px 10px; max-width: 200px;"><small>${itemsStr}</small></td>
          <td style="padding: 15px 10px;"><small style="color:var(--text-muted);">${o.time}</small></td>
          <td style="padding: 15px 10px;">${badge}</td>
        </tr>
      `;
    });
  }
}

window.toggleKitchenHistory = function() {
  const container = document.getElementById('kitchenHistoryContainer');
  if(container.style.display === 'none') {
    container.style.display = 'block';
  } else {
    container.style.display = 'none';
  }
}

window.markReady = function(orderId) {
  const o = orders.find(ord => ord.id === orderId);
  if(o) {
    o.status = 'Ready to Serve';
    saveOrders();
    renderKitchenDashboard();
    renderAdminDashboard(); // Update admin view if active
    if (document.getElementById('tracking-view').classList.contains('active')) {
        renderTracking(); // Update tracking view if customer is looking
    }
  }
}

// --- Admin Logic ---
function handleAdminLogin() {
  const pin = document.getElementById('adminPin').value;
  if (pin === '1234') {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    renderAdminDashboard();
  } else {
    document.getElementById('adminError').innerText = "Incorrect PIN. (Hint: 1234)";
  }
}

function renderAdminDashboard() {
  // Metrics
  let revenue = 0;
  let active = 0;
  orders.forEach(o => {
    revenue += o.total;
    if(o.status === 'Pending') active++;
  });
  
  document.getElementById('adminRevenue').innerText = `₹${revenue}`;
  document.getElementById('adminActiveOrders').innerText = active;
  document.getElementById('adminTotalOrders').innerText = orders.length;

  renderAdminOrdersTable();
  renderAdminMenuInventory();
  renderAIDashboard();
  populateBlockchainSelect();
}

function renderAdminOrdersTable() {
  const tbody = document.getElementById('adminOrdersList');
  tbody.innerHTML = '';
  
  if(orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="padding:15px; text-align:center; color:var(--text-muted);">No orders yet.</td></tr>';
    return;
  }

  [...orders].reverse().forEach(o => {
    let itemsStr = o.items.map(i => i.name).join(', ');
    let actionBtn = '';
    let statusBadge = '';
    
    if (o.status === 'Pending') {
      statusBadge = `<span class="badge badge-purple">Cooking...</span>`;
      actionBtn = `<span style="color: var(--text-muted)"><i class="fa-solid fa-fire-burner"></i> In Kitchen</span>`;
    } else if (o.status === 'Ready to Serve') {
      statusBadge = `<span class="badge badge-blue">Ready to Serve</span>`;
      actionBtn = `<button class="btn-primary" style="padding: 6px 12px; font-size: 14px; background-color: #3b82f6;" onclick="markServed('${o.id}')">Mark Served</button>`;
    } else if (o.status === 'Served') {
      statusBadge = `<span class="badge badge-purple" style="background-color:rgba(234, 179, 8, 0.1); color:#eab308;">Served</span>`;
      actionBtn = `<button class="btn-primary" style="padding: 6px 12px; font-size: 14px; background-color: #22c55e;" onclick="markPaid('${o.id}')">Mark Paid</button>`;
    } else {
      statusBadge = `<span class="badge badge-green">Completed</span>`;
      actionBtn = `<span style="color: var(--text-muted)"><i class="fa-solid fa-check-double"></i> Closed</span>`;
    }

    let promoBadge = o.promo !== 'None' 
      ? `<span class="badge badge-blue">${o.promo}</span>` 
      : `-`;

    tbody.innerHTML += `
      <tr style="border-bottom: 1px solid var(--border-color);">
        <td style="padding: 15px 10px;"><strong>${o.id}</strong><br><small style="color:var(--text-muted);">${o.time}</small></td>
        <td style="padding: 15px 10px;">${o.name} <br><small>${o.table}</small></td>
        <td style="padding: 15px 10px; max-width: 200px;">${itemsStr}</td>
        <td style="padding: 15px 10px;">${promoBadge}</td>
        <td style="padding: 15px 10px;">₹${o.total} <br><small>${o.method}</small></td>
        <td style="padding: 15px 10px;">${statusBadge}</td>
        <td style="padding: 15px 10px;">${actionBtn}</td>
      </tr>
    `;
  });
}

function renderAdminMenuInventory() {
  const tbody = document.getElementById('adminMenuList');
  tbody.innerHTML = '';
  
  menuData.forEach(item => {
    let choiceBadge = item.isRecommended ? `<span class="badge badge-purple">Yes</span>` : `<span style="color:var(--text-muted);">No</span>`;
    
    tbody.innerHTML += `
      <tr style="border-bottom: 1px solid var(--border-color);">
        <td style="padding: 10px;"><img src="${item.image}" alt="${item.name}" style="width:50px; height:50px; object-fit:cover; border-radius:8px;"></td>
        <td style="padding: 10px;"><strong>${item.name}</strong></td>
        <td style="padding: 10px;">${item.category}</td>
        <td style="padding: 10px;">₹${item.price}</td>
        <td style="padding: 10px;">${item.cal}</td>
        <td style="padding: 10px;">${choiceBadge}</td>
        <td style="padding: 10px;">
          <button class="icon-btn" style="color:var(--primary); margin-right:10px;" onclick="openMenuForm(${item.id})"><i class="fa-solid fa-pen-to-square"></i></button>
          <button class="icon-btn" style="color:var(--text-muted);" onclick="deleteMenuItem(${item.id})"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `;
  });
}

// Menu Management Functions
window.openMenuForm = function(id = null) {
  const form = document.getElementById('menuItemForm');
  form.reset();
  
  if (id) {
    document.getElementById('menuFormTitle').innerText = 'Edit Menu Item';
    const item = menuData.find(i => i.id === id);
    if (item) {
      document.getElementById('menuItemId').value = item.id;
      document.getElementById('menuItemName').value = item.name;
      document.getElementById('menuItemCat').value = item.category;
      document.getElementById('menuItemPrice').value = item.price;
      document.getElementById('menuItemCal').value = item.cal;
      document.getElementById('menuItemImage').value = item.image;
      document.getElementById('menuItemChoice').checked = item.isRecommended;
    }
  } else {
    document.getElementById('menuFormTitle').innerText = 'Add New Item';
    document.getElementById('menuItemId').value = '';
  }
  
  document.getElementById('menuFormOverlay').classList.add('active');
}

window.closeMenuForm = function() {
  document.getElementById('menuFormOverlay').classList.remove('active');
}

window.handleMenuFormSubmit = function(e) {
  e.preventDefault();
  
  const idStr = document.getElementById('menuItemId').value;
  const newItem = {
    name: document.getElementById('menuItemName').value,
    category: document.getElementById('menuItemCat').value,
    price: parseInt(document.getElementById('menuItemPrice').value),
    cal: parseInt(document.getElementById('menuItemCal').value),
    image: document.getElementById('menuItemImage').value,
    isRecommended: document.getElementById('menuItemChoice').checked
  };

  if (idStr) {
    // Edit
    const id = parseInt(idStr);
    const index = menuData.findIndex(i => i.id === id);
    if (index !== -1) {
      newItem.id = id;
      menuData[index] = newItem;
    }
  } else {
    // Add new
    newItem.id = Date.now(); // generate unique ID
    menuData.push(newItem);
  }

  saveMenu();
  closeMenuForm();
  renderAdminMenuInventory();
  
  // Re-render frontend menu so the new item shows immediately for customers
  // Determine which category is currently active in the UI
  const activeCat = document.querySelector('.cat-btn.active').getAttribute('data-cat') || 'All';
  renderMenu(activeCat);
}

window.deleteMenuItem = function(id) {
  if(confirm("Are you sure you want to delete this item?")) {
    menuData = menuData.filter(i => i.id !== id);
    saveMenu();
    renderAdminMenuInventory();
    
    const activeCat = document.querySelector('.cat-btn.active').getAttribute('data-cat') || 'All';
    renderMenu(activeCat);
  }
}

window.markServed = function(orderId) {
  const o = orders.find(ord => ord.id === orderId);
  if(o) {
    o.status = 'Served';
    saveOrders();
    renderAdminDashboard();
    if (document.getElementById('tracking-view').classList.contains('active')) {
        renderTracking();
    }
  }
}

window.markPaid = function(orderId) {
  const o = orders.find(ord => ord.id === orderId);
  if(o) {
    o.status = 'Completed';
    saveOrders();
    renderAdminDashboard();
  }
}

// --- AI & Blockchain Logic ---
function renderAIDashboard() {
  const container = document.getElementById('aiAlertsContainer');
  container.innerHTML = '';
  
  if (orders.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted); text-align:center;">Need more order data for AI analysis.</p>';
    return;
  }

  let freq = {};
  orders.forEach(o => {
    o.items.forEach(i => { freq[i.name] = (freq[i.name] || 0) + 1; });
  });

  let itemsArray = Object.entries(freq).sort((a,b) => a[1] - b[1]);
  
  if (itemsArray.length > 0) {
    let lowest = itemsArray[0];
    container.innerHTML += `
      <div class="ai-alert warning">
        <div class="alert-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <div class="alert-content">
          <h4>Prep Reduction Alert</h4>
          <p><strong>${lowest[0]}:</strong> Demand is critically low (${lowest[1]} orders). Reduce prep.</p>
        </div>
      </div>
    `;
    window._aiTargetDiscount = lowest[0];
  }

  if (itemsArray.length > 1) {
    let highest = itemsArray[itemsArray.length - 1];
    container.innerHTML += `
      <div class="ai-alert success mt-2">
        <div class="alert-icon"><i class="fa-solid fa-check"></i></div>
        <div class="alert-content">
          <h4>Ingredient Optimized</h4>
          <p><strong>${highest[0]}:</strong> High velocity (${highest[1]} orders). Inventory levels optimal.</p>
        </div>
      </div>
    `;
  }
}

window.applyAIRecommendations = function() {
  if (window._aiTargetDiscount) {
    const dish = menuData.find(d => d.name === window._aiTargetDiscount);
    if(dish) {
      dish.price = Math.max(10, Math.floor(dish.price * 0.8)); // 20% discount
      dish.isRecommended = true;
      saveMenu();
      renderAdminMenuInventory();
      alert(`AI Strategy Applied! ${dish.name} has been discounted to ₹${dish.price} and flagged as Chef's Choice to clear inventory and prevent food waste.`);
      const activeCat = document.querySelector('.cat-btn.active')?.getAttribute('data-cat') || 'All';
      if (document.getElementById('menu-view').classList.contains('active')) renderMenu(activeCat);
    }
  } else {
    alert("Not enough data to apply strategies.");
  }
}

function populateBlockchainSelect() {
  const select = document.getElementById('blockchainOrderSelect');
  const currentVal = select.value;
  select.innerHTML = '<option value="">Select Order...</option>';
  [...orders].reverse().slice(0, 10).forEach(o => {
    select.innerHTML += `<option value="${o.id}">${o.id} (${o.customer})</option>`;
  });
  if(currentVal) select.value = currentVal;
}

window.renderBlockchainTrace = function() {
  const select = document.getElementById('blockchainOrderSelect');
  const content = document.getElementById('blockchainContent');
  const id = select.value;
  
  if(!id) {
    content.innerHTML = '<p style="text-align:center; color:var(--text-muted); margin-top:20px;">Select an order to view its immutable ingredient trace.</p>';
    return;
  }

  const o = orders.find(ord => ord.id === id);
  if(!o) return;

  const itemNames = o.items.map(i => i.name).join(', ');
  const txnHash = "0x" + Math.random().toString(16).substr(2, 8) + Math.random().toString(16).substr(2, 8);
  const block = Math.floor(Math.random() * 1000000) + 14000000;

  let html = `<div style="background: rgba(59, 130, 246, 0.05); padding:10px; border-radius:8px; margin-bottom:15px; font-size:12px; font-family:monospace; word-break:break-all; border:1px solid rgba(59, 130, 246, 0.2); color: #3b82f6;">
    TXN HASH: ${txnHash}...<br>
    BLOCK: #${block}
  </div>
  <ul class="trace-list">
    <li><i class="fa-solid fa-box"></i> <div><strong>Item(s):</strong> ${itemNames}</div></li>
  `;

  const sources = [
    {icon: 'fa-seedling', desc: 'Sourced from Organic Farms'},
    {icon: 'fa-truck-fast', desc: 'Cold Chain Transit Verified (4°C)'},
    {icon: 'fa-shield-halved', desc: 'Quality & Safety Check Passed'},
    {icon: 'fa-fire-burner', desc: 'Kitchen Preparation Authenticated'}
  ];

  sources.forEach((s, idx) => {
    let timeOffset = 24 - (idx * 6);
    let timeStr = new Date(Date.now() - timeOffset * 3600000).toLocaleString([], {month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'});
    html += `
      <li><i class="fa-solid ${s.icon}"></i> <div><strong>${s.desc}</strong><br><small style="color:var(--text-muted);">${timeStr}</small></div></li>
    `;
  });

  html += `</ul>`;
  content.innerHTML = html;
}

// Sync across tabs
window.addEventListener('storage', (e) => {
  if (e.key === 'orders') {
    orders = JSON.parse(e.newValue) || [];
    if (document.getElementById('adminDashboard').style.display === 'block') renderAdminDashboard();
    if (document.getElementById('kitchenDashboard').style.display === 'block') renderKitchenDashboard();
    if (document.getElementById('tracking-view').classList.contains('active')) renderTracking();
  } else if (e.key === 'menuData') {
    menuData = JSON.parse(e.newValue) || defaultMenuData;
    const activeCat = document.querySelector('.cat-btn.active')?.getAttribute('data-cat') || 'All';
    if (document.getElementById('menu-view').classList.contains('active')) renderMenu(activeCat);
    if (document.getElementById('adminDashboard').style.display === 'block') renderAdminMenuInventory();
  }
});

// Initialize the app
init();
