const menuItems = [
  // قهوه
  {
    name: "اسپرسو",
    description: "یک شات قهوهٔ غلیظ با عطر ماندگار.",
    category: "coffee",
    categoryLabel: "قهوه",
    price: "90T",
    badge: "کلاسیک"
  },
  {
    name: "آمریکانو",
    description: "اسپرسو و آب داغ؛ ساده و متعادل.",
    category: "coffee",
    categoryLabel: "قهوه",
    price: "120T",
    badge: ""
  },
  {
    name: "کاپوچینو",
    description: "اسپرسو با شیر گرم و فوم لطیف.",
    category: "coffee",
    categoryLabel: "قهوه",
    price: "160T",
    badge: "محبوب"
  },
  {
    name: "لاته",
    description: "ترکیب ملایم اسپرسو و شیر بخارداده.",
    category: "coffee",
    categoryLabel: "قهوه",
    price: "170T",
    badge: ""
  },
  {
    name: "لاته کارامل",
    description: "لاتهٔ نرم با شیرینی دلنشین کارامل.",
    category: "coffee",
    categoryLabel: "قهوه",
    price: "190T",
    badge: "محبوب"
  },
  {
    name: "موکا",
    description: "قهوه، شیر و شکلات؛ یک ترکیب دلچسب.",
    category: "coffee",
    categoryLabel: "قهوه",
    price: "185T",
    badge: ""
  },

  // نوشیدنی سرد
  {
    name: "آیس آمریکانو",
    description: "اسپرسو و آب سرد، با یخ فراوان.",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: "130T",
    badge: ""
  },
  {
    name: "آیس لاته",
    description: "اسپرسو و شیر خنک روی یخ.",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: "180T",
    badge: "محبوب"
  },
  {
    name: "آیس موکا",
    description: "موکای خنک با طعم شکلات.",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: "195T",
    badge: ""
  },
  {
    name: "لیموناد",
    description: "لیموترش تازه با مزه‌ای ترش و خنک.",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: "145T",
    badge: "تازه"
  },
  {
    name: "آیس تی هلو",
    description: "چای سرد با عطر میوه‌ای هلو.",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: "155T",
    badge: ""
  },
  {
    name: "کولد برو",
    description: "قهوهٔ دم‌آوری‌شده با آب سرد و زمان.",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: "175T",
    badge: "جدید"
  },

  // چای و ماچا
  {
    name: "چای سیاه",
    description: "چای خوش‌عطر، دم‌کشیده و تازه.",
    category: "tea",
    categoryLabel: "چای و ماچا",
    price: "75T",
    badge: "کلاسیک"
  },
  {
    name: "چای ماسالا",
    description: "چای ادویه‌ای با شیر و عطر گرم.",
    category: "tea",
    categoryLabel: "چای و ماچا",
    price: "145T",
    badge: ""
  },
  {
    name: "چای سبز",
    description: "نوشیدنی سبک با طعمی ملایم.",
    category: "tea",
    categoryLabel: "چای و ماچا",
    price: "95T",
    badge: ""
  },
  {
    name: "ماچا لاته",
    description: "ماچای لطیف همراه با شیر گرم.",
    category: "tea",
    categoryLabel: "چای و ماچا",
    price: "185T",
    badge: "محبوب"
  },
  {
    name: "آیس ماچا",
    description: "ماچا و شیر خنک، مناسب یک روز گرم.",
    category: "tea",
    categoryLabel: "چای و ماچا",
    price: "195T",
    badge: "جدید"
  },
  {
    name: "دمنوش به‌لیمو",
    description: "دمنوش گیاهی خوش‌عطر و آرام.",
    category: "tea",
    categoryLabel: "چای و ماچا",
    price: "110T",
    badge: "گیاهی"
  },

  // خوراکی
  {
    name: "کیک شکلاتی",
    description: "کیک نرم و شکلاتی، مناسب کنار قهوه.",
    category: "food",
    categoryLabel: "خوراکی",
    price: "160T",
    badge: "محبوب"
  },
  {
    name: "چیزکیک",
    description: "چیزکیک خامه‌ای با بافت لطیف.",
    category: "food",
    categoryLabel: "خوراکی",
    price: "175T",
    badge: ""
  },
  {
    name: "کوکی شکلاتی",
    description: "کوکی تازه با تکه‌های شکلات.",
    category: "food",
    categoryLabel: "خوراکی",
    price: "95T",
    badge: "تازه"
  },
  {
    name: "کروسان کره‌ای",
    description: "لایه‌لایه، سبک و تازه از فر.",
    category: "food",
    categoryLabel: "خوراکی",
    price: "135T",
    badge: ""
  },
  {
    name: "ساندویچ مرغ",
    description: "مرغ، سبزیجات تازه و سس مخصوص.",
    category: "food",
    categoryLabel: "خوراکی",
    price: "240T",
    badge: "پیشنهاد ویژه"
  },
  {
    name: "تست آووکادو",
    description: "نان تست با آووکادو و چاشنی تازه.",
    category: "food",
    categoryLabel: "خوراکی",
    price: "220T",
    badge: "گیاهی"
  }
];

const menuGrid = document.querySelector("#menu-grid");
const searchInput = document.querySelector("#search-input");
const clearSearchButton = document.querySelector("#clear-search");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const categoryButtons = document.querySelectorAll(".category-button");

let activeCategory = "all";

function createMenuCard(item) {
  const card = document.createElement("article");
  card.className = "menu-card";

  const topLine = document.createElement("div");
  topLine.className = "card-topline";

  const title = document.createElement("h3");
  title.textContent = item.name;
  topLine.append(title);

  if (item.badge) {
    const badge = document.createElement("span");
    badge.className = item.badge === "پیشنهاد ویژه"
      ? "badge is-brick"
      : "badge";
    badge.textContent = item.badge;
    topLine.append(badge);
  }

  const description = document.createElement("p");
  description.textContent = item.description;

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const category = document.createElement("span");
  category.className = "item-category";
  category.textContent = item.categoryLabel;

  const price = document.createElement("span");
  price.className = "item-price";
  price.lang = "en";
  price.textContent = item.price;

  footer.append(category, price);
  card.append(topLine, description, footer);

  return card;
}

function renderMenu() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("fa");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const searchableText = [
      item.name,
      item.description,
      item.categoryLabel,
      item.badge
    ].join(" ").toLocaleLowerCase("fa");

    return matchesCategory && searchableText.includes(searchTerm);
  });

  menuGrid.replaceChildren(...filteredItems.map(createMenuCard));
  emptyState.hidden = filteredItems.length > 0;
  resultCount.textContent =
    `نمایش ${filteredItems.length} از ${menuItems.length} محصول`;
  clearSearchButton.hidden = searchInput.value.length === 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    categoryButtons.forEach((categoryButton) => {
      const isActive = categoryButton === button;
      categoryButton.classList.toggle("is-active", isActive);
      categoryButton.setAttribute("aria-pressed", String(isActive));
    });

    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  renderMenu();
});

renderMenu();
