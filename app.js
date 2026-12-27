/* Поведение сайта: язык, показ меню, подсчёт заказа. Цены лежат в menu.js. */
(function () {
  "use strict";

  // Надписи сайта на трёх языках (названия блюд лежат в menu.js)
  const TEXT = {
    ru: {
      title: "Han Dürüm — шаурма в Стамбуле",
      heroLine: "Ваша шаурма, ваши правила",
      cta: "Собрать заказ",
      menu: "Меню",
      contacts: "Контакты",
      address: "Адрес",
      city: "Стамбул",
      hours: "Часы работы",
      map: "Открыть на карте",
      study: "Учебный проект",
      photos: "Изображения блюд созданы с помощью ИИ.",
      cart: "Корзина",
      extras: "Добавки, можно выбрать несколько",
      drink: "Выберите напиток, он входит в цену",
      builderBadge: "Фишка Han Dürüm",
      builder: "Соберите свою шаурму",
      builderNote: "Выберите мясо, уберите лишнее, добавьте любимое. Приготовим ровно под ваш вкус.",
      meat: "Мясо",
      filling: "Начинка",
      saving: "Выгода до 20%",
      cheaper: "Выгодное предложение",
      toCart: "В корзину",
      erase: "Удалить",
      close: "Закрыть",
      empty: "Корзина пуста. Добавьте что-нибудь из меню.",
      total: "Итого",
      clear: "Очистить корзину",
      open: "Сейчас открыто",
      closed: "Откроемся в 08:00",
      add: "Добавить",
      remove: "Убрать",
      lines: { one: "позиция", few: "позиции", many: "позиций", other: "позиции" },
      count: "шт.",
      checkout: "Оформление заказа",
      name: "Имя",
      way: "Как получить",
      pickup: "Самовывоз",
      delivery: "Доставка",
      place: "Адрес доставки",
      comment: "Комментарий (необязательно)",
      send: "Заказать",
      copy: "Скопировать заказ",
      noName: "Напишите имя",
      noPlace: "Напишите адрес, чтобы мы знали, куда везти",
      noItems: "Корзина пуста. Сначала добавьте что-нибудь из меню.",
      noNick: "Telegram пока не подключён. Скопируйте заказ кнопкой «Скопировать заказ».",
      sent: "Нажмите \"Отправить\" в Telegram. Если Telegram не открылся, скопируйте заказ.",
      sentLong: "Заказ большой и не поместился в ссылку, поэтому мы его скопировали. Вставьте его в чат и нажмите \"Отправить\" в Telegram.",
      copied: "Заказ скопирован. Вставьте его в сообщение.",
      notCopied: "Не получилось скопировать. Выделите текст ниже и скопируйте его сами.",
      msgTitle: "Заказ Han Dürüm",
      msgWay: "Получение",
      msgPlace: "Адрес",
      msgComment: "Комментарий"
    },
    tr: {
      title: "Han Dürüm — İstanbul'da dürüm",
      heroLine: "Her damak zevkine göre dürüm",
      cta: "Sipariş oluştur",
      menu: "Menü",
      contacts: "İletişim",
      address: "Adres",
      city: "İstanbul",
      hours: "Çalışma saatleri",
      map: "Haritada aç",
      study: "Eğitim amaçlı proje",
      photos: "Yemek görselleri yapay zekâ ile oluşturulmuştur.",
      cart: "Sepet",
      extras: "Ekstralar, birden fazla seçebilirsiniz",
      drink: "İçeceğinizi seçin, fiyata dahildir",
      builderBadge: "Han Dürüm imzası",
      builder: "Kendi dürümünüzü yapın",
      builderNote: "Eti seçin, istemediğinizi çıkarın, sevdiğinizi ekleyin. Tam damak zevkinize göre hazırlayalım.",
      meat: "Et",
      filling: "Malzemeler",
      saving: "Maksimum %20 avantaj",
      cheaper: "Avantajlı teklif",
      toCart: "Sepete ekle",
      erase: "Sil",
      close: "Kapat",
      empty: "Sepetiniz boş. Menüden bir şey ekleyin.",
      total: "Toplam",
      clear: "Sepeti boşalt",
      open: "Şu an açık",
      closed: "08:00'de açılıyoruz",
      add: "Ekle",
      remove: "Çıkar",
      lines: { one: "çeşit", other: "çeşit" },
      count: "adet",
      checkout: "Sipariş bilgileri",
      name: "Ad",
      way: "Teslim şekli",
      pickup: "Gel al",
      delivery: "Adrese teslim",
      place: "Teslimat adresi",
      comment: "Not (isteğe bağlı)",
      send: "Sipariş ver",
      copy: "Siparişi kopyala",
      noName: "Adınızı yazın",
      noPlace: "Siparişin geleceği adresi yazın",
      noItems: "Sepetiniz boş. Önce menüden bir şey ekleyin.",
      noNick: "Telegram henüz bağlı değil. Siparişi «Siparişi kopyala» düğmesiyle kopyalayın.",
      sent: "Telegram'da \"Gönder\"e basın. Telegram açılmadıysa siparişi kopyalayın.",
      sentLong: "Sipariş uzun olduğu için bağlantıya sığmadı, biz de kopyaladık. Sohbete yapıştırın ve Telegram'da \"Gönder\"e basın.",
      copied: "Sipariş kopyalandı. Mesaja yapıştırın.",
      notCopied: "Kopyalanamadı. Aşağıdaki metni seçip kendiniz kopyalayın.",
      msgTitle: "Han Dürüm siparişi",
      msgWay: "Teslim şekli",
      msgPlace: "Adres",
      msgComment: "Not"
    },
    en: {
      title: "Han Dürüm — dürüm in Istanbul",
      heroLine: "A dürüm for every taste",
      cta: "Start your order",
      menu: "Menu",
      contacts: "Contacts",
      address: "Address",
      city: "Istanbul",
      hours: "Opening hours",
      map: "Open in Maps",
      study: "Study project",
      photos: "Food images were created with AI.",
      cart: "Cart",
      extras: "Extras, choose as many as you like",
      drink: "Choose a drink, it is included in the price",
      builderBadge: "Han Dürüm signature",
      builder: "Build your own dürüm",
      builderNote: "Pick the meat, drop what you don't want, add what you love. We'll make it exactly to your taste.",
      meat: "Meat",
      filling: "Fillings",
      saving: "Save up to 20%",
      cheaper: "Great value",
      toCart: "Add to cart",
      erase: "Delete",
      close: "Close",
      empty: "Your cart is empty. Add something from the menu.",
      total: "Total",
      clear: "Empty the cart",
      open: "Open now",
      closed: "Opens at 08:00",
      add: "Add",
      remove: "Remove",
      lines: { one: "item", other: "items" },
      count: "pcs",
      checkout: "Your details",
      name: "Name",
      way: "How to get it",
      pickup: "Pickup",
      delivery: "Delivery",
      place: "Delivery address",
      comment: "Comment (optional)",
      send: "Order",
      copy: "Copy the order",
      noName: "Enter your name",
      noPlace: "Enter the address so we know where to deliver",
      noItems: "Your cart is empty. Add something from the menu first.",
      noNick: "Telegram is not connected yet. Use the “Copy the order” button.",
      sent: "Press \"Send\" in Telegram. If Telegram did not open, copy the order.",
      sentLong: "The order is too long for a link, so we copied it. Paste it into the chat and press \"Send\" in Telegram.",
      copied: "Order copied. Paste it into a message.",
      notCopied: "Could not copy. Select the text below and copy it yourself.",
      msgTitle: "Han Dürüm order",
      msgWay: "Method",
      msgPlace: "Address",
      msgComment: "Comment"
    }
  };

  const MAX = 20; // не больше 20 штук в одной строке корзины
  const $ = (id) => document.getElementById(id);
  // У добавки может быть своя цена для отдельных блюд (priceFor в menu.js)
  const extraPrice = (extra, item) => extra.priceFor?.[item.id] ?? extra.price;
  const DISHES = MENU.flatMap((group) => group.items);

  // Внутри фразы названия пишем с маленькой буквы, кроме английских
  const inner = (text, language) => (language === "en" ? text : text.toLocaleLowerCase(language));

  // Своя шаурма: каждое мясо становится отдельным блюдом, поэтому корзина работает с ним как с обычным
  const MINE = BUILDER.meats.flatMap((meat) => {
    const like = DISHES.find((dish) => dish.id === meat.like);
    if (!like) return []; // такую шаурму убрали из меню
    const name = {};
    Object.keys(TEXT).forEach((key) => { name[key] = BUILDER.name[key] + ", " + inner(meat.name[key], key); });
    return [{ id: "kendin-" + meat.id, price: like.price, name, meat, like }];
  });
  const ITEMS = [...DISHES, ...MINE];

  // Что выбирают к блюду: к шаурме добавки (сколько угодно), к сету один напиток и добавки
  const OPTIONS = new Map();
  MENU.forEach((group) => {
    const drinks = MENU.find((one) => one.id === group.choose);
    const drinkOptions = drinks ? drinks.items.map(({ id, name }) => ({ id, name, price: 0, drink: true })) : [];
    group.items.forEach((item) => {
      const extras = group.extras ? EXTRAS.filter((extra) => !item.without?.includes(extra.id)) : [];
      OPTIONS.set(item, { options: [...drinkOptions, ...extras], one: Boolean(drinks) });
    });
  });
  MINE.forEach((item) => {
    const options = BUILDER.fillings.flatMap(({ id, extra, price, name }) => {
      if (!extra) return [{ id, price, name }];
      const known = EXTRAS.find((one) => one.id === id);
      return known ? [{ id, name: known.name, price: extraPrice(known, item.like) }] : [];
    });
    OPTIONS.set(item, { options, one: false });
  });
  const hasOptions = (item) => OPTIONS.get(item).options.length > 0;
  // Если в настройках устройства отключена анимация, сайт её не показывает
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // Память браузера: язык и заказ не пропадают при обновлении страницы
  function load(key) {
    try { return localStorage.getItem("handurum-" + key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem("handurum-" + key, value); } catch { /* память недоступна */ }
  }

  let lang = load("lang");
  // При первом заходе берём язык телефона, а если его нет среди трёх, показываем английский
  if (!TEXT[lang]) lang = (navigator.language || "ru").slice(0, 2).toLowerCase();
  if (!TEXT[lang]) lang = "en";

  /*
    КОРЗИНА: список строк { item, extras, n }.
    Одно и то же блюдо с разными добавками лежит в разных строках.
    Цены в память браузера не пишем, они всегда берутся из menu.js.
  */
  let cart = readCart();

  const lineKey = (item, extras) => [item.id, ...extras.map((extra) => extra.id)].join("+");
  const linePrice = ({ item, extras }) => extras.reduce((sum, extra) => sum + extraPrice(extra, item), item.price);

  // На сколько процентов сет с этим напитком дешевле, чем всё по отдельности (округляем вниз)
  function saving(item, drinkId) {
    if (!item.includes) return 0;
    const parts = [...item.includes, { id: drinkId }].map(({ id, extras = [] }) => (
      { item: ITEMS.find((dish) => dish.id === id), extras: EXTRAS.filter((extra) => extras.includes(extra.id)) }
    ));
    if (parts.some((part) => !part.item)) return 0; // блюдо убрали из меню
    const apart = parts.reduce((sum, part) => sum + linePrice(part), 0);
    return Math.floor((apart - item.price) * 100 / apart);
  }
  // Одна цифра для всех сетов: такой выгоды достигает каждый из них (шаг 5%). 0 значит не показывать
  const SETS = DISHES.filter((dish) => dish.includes);
  const TOP_SAVING = SETS.length === 0 ? 0 : Math.max(0, 5 * Math.floor(Math.min(...SETS.map((item) => (
    Math.max(0, ...OPTIONS.get(item).options.filter((one) => one.drink).map((drink) => saving(item, drink.id)))
  ))) / 5));

  const findLine = (key) => cart.find((line) => lineKey(line.item, line.extras) === key);

  function readCart() {
    try {
      const saved = JSON.parse(load("order"));
      if (!Array.isArray(saved)) return [];
      const lines = new Map();
      for (const { id, extras, n } of saved) {
        // Данные испорчены: начинаем с пустой корзины
        if (typeof id !== "string" || !Array.isArray(extras) || !Number.isInteger(n) || n < 1) return [];
        // Блюдо или добавку убрали из меню: пропускаем только эту строку
        const item = ITEMS.find((dish) => dish.id === id);
        if (!item) continue;
        const { options, one } = OPTIONS.get(item);
        const chosen = options.filter((extra) => extras.includes(extra.id));
        if (chosen.length !== extras.length || (one && chosen.filter((extra) => extra.drink).length !== 1)) continue;
        const key = [id, ...chosen.map((extra) => extra.id)].join("+");
        const before = lines.has(key) ? lines.get(key).n : 0;
        lines.set(key, { item, extras: chosen, n: Math.min(before + n, MAX) });
      }
      return [...lines.values()];
    } catch {
      return [];
    }
  }

  function saveCart() {
    save("order", JSON.stringify(cart.map(({ item, extras, n }) => (
      { id: item.id, extras: extras.map((extra) => extra.id), n }
    ))));
  }

  // Прибавить или убавить; если стало 0, строка исчезает
  function change(item, extras, step) {
    const line = findLine(lineKey(item, extras));
    if (!line) {
      if (step > 0) cart.push({ item, extras, n: step });
    } else {
      line.n = Math.min(line.n + step, MAX);
      if (line.n < 1) cart = cart.filter((one) => one !== line);
    }
    cartChanged();
  }

  const money = (n) => n.toLocaleString({ ru: "ru-RU", tr: "tr-TR", en: "en-US" }[lang]) + "\u00a0₺";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function picture(src, width, height) {
    const img = el("img");
    img.width = width;
    img.height = height;
    img.alt = ""; // название блюда написано рядом
    img.loading = "lazy";
    img.src = src;
    return img;
  }

  // Кнопки «− 1 +». Со строкой корзины меняют её, без строки стоят на карточке меню
  function stepper(item, line) {
    const box = el("div", "stepper");
    box.dataset.id = item.id;
    if (line) box.dataset.key = lineKey(line.item, line.extras);
    const minus = el("button", "minus", "−");
    const plus = el("button", "plus", "+");
    minus.type = plus.type = "button";
    const name = lineName(item, line ? line.extras : [], lang);
    minus.setAttribute("aria-label", TEXT[lang].remove + ": " + name);
    plus.setAttribute("aria-label", TEXT[lang].add + ": " + name);
    box.append(minus, el("output"), plus);
    updateStepper(box);
    return box;
  }

  function updateStepper(box) {
    const { id, key } = box.dataset;
    const n = key
      ? findLine(key).n
      : cart.reduce((sum, line) => sum + (line.item.id === id ? line.n : 0), 0);
    const choose = !key && hasOptions(ITEMS.find((item) => item.id === id));
    const [minus, output, plus] = box.children;
    output.hidden = n === 0;
    // У шаурмы и сетов на карточке минуса нет: неясно, какой из вариантов убирать
    minus.hidden = n === 0 || choose;
    output.textContent = n;
    plus.disabled = !choose && n >= MAX;
  }

  function lineName(item, extras, language) {
    const list = extras.map((extra) => inner(extra.name[language], language)).join(", ");
    return item.name[language] + (list ? ": " + list : "");
  }

  function drawMenu() {
    $("tabs").replaceChildren(...MENU.map((group) => {
      const link = el("a", "", group.title[lang]);
      link.href = "#" + group.id;
      return link;
    }));

    $("menu-list").replaceChildren(...MENU.flatMap((group, index) => {
      const section = el("section", "group" + (group.extras || group.choose ? " group-main" : "") + (group.choose ? " group-sets" : ""));
      section.id = group.id;
      const list = el("ul", "cards");
      list.style.setProperty("--count", group.items.length);
      group.items.forEach((item) => {
        const card = el("li", "card");
        const photo = el("div", "photo");
        photo.append(picture(item.photo, 800, 600), stepper(item));
        card.append(
          photo,
          el("h4", "", item.name[lang]),
          el("p", "price", money(item.price)),
          el("p", "text", item.text[lang])
        );
        if (item.includes && TOP_SAVING) card.append(el("p", "saving", TEXT[lang].saving.replace("20", TOP_SAVING)));
        list.append(card);
      });
      section.append(el("h3", "", group.title[lang]));
      if (group.choose && TOP_SAVING) section.append(el("p", "deal", TEXT[lang].cheaper));
      section.append(list);
      if (index !== 0) return [section];

      // После первого раздела идёт широкое фото мангала
      const band = el("div", "band");
      band.append(picture("img/grill.jpg", 1536, 864));
      return MINE.length ? [section, drawBuilder(), band] : [section, band];
    }));
    markTab();
  }

  /* ---------- СВОЯ ШАУРМА ---------- */

  const mine = {
    item: MINE[0],
    fillings: new Set(BUILDER.fillings.filter((one) => one.on).map((one) => one.id))
  };
  const mineExtras = () => OPTIONS.get(mine.item).options.filter((one) => mine.fillings.has(one.id));

  function layer(id, photo) {
    const img = picture(photo, 900, 200);
    img.className = "layer";
    img.dataset.layer = id;
    return img;
  }

  function chip(type, name, value, text) {
    const label = el("label", "chip");
    const box = el("input");
    box.type = type;
    box.name = name;
    box.value = value;
    label.append(box, el("span", "chip-name", text), el("span", "chip-price"));
    return label;
  }

  function chips(title, list) {
    const set = el("fieldset", "chips");
    set.append(el("legend", "", title), ...list);
    return set;
  }

  function drawBuilder() {
    const section = el("section", "group builder");
    section.id = "kendin";

    // Лаваш, на котором лежат слои: овощи, мясо, сыр, соусы
    const stage = el("div", "stage");
    const inner = el("div", "stage-in");
    const bread = picture("img/lavas/lavas.webp", 1200, 800);
    bread.className = "bread";
    inner.append(bread);
    MINE.forEach(({ id, meat }) => {
      const double = layer(id, meat.photo);
      double.classList.add("double");
      inner.append(double, layer(id, meat.photo));
    });
    BUILDER.fillings.filter((one) => one.photo).forEach((one) => inner.append(layer(one.id, one.photo)));
    stage.append(inner);

    const add = el("button", "button builder-add");
    add.type = "button";
    const controls = el("div", "builder-controls");
    controls.append(
      chips(TEXT[lang].meat, MINE.map((item) => chip("radio", "meat", item.id, item.meat.name[lang]))),
      chips(TEXT[lang].filling, OPTIONS.get(mine.item).options.map((one) => chip("checkbox", "filling", one.id, one.name[lang]))),
      add
    );
    const box = el("div", "builder-in");
    box.append(stage, controls);
    section.append(el("p", "builder-badge", TEXT[lang].builderBadge), el("h3", "", TEXT[lang].builder), el("p", "group-note", TEXT[lang].builderNote), box);

    controls.addEventListener("change", ({ target }) => {
      if (target.name === "meat") mine.item = MINE.find((item) => item.id === target.value);
      else if (target.checked) mine.fillings.add(target.value);
      else mine.fillings.delete(target.value);
      updateBuilder(section, true);
    });
    add.addEventListener("click", () => {
      change(mine.item, mineExtras(), 1);
      rollUp(inner);
    });
    updateBuilder(section, false);
    return section;
  }

  // Показать на лаваше ровно то, что выбрано, и пересчитать цену
  function updateBuilder(section, animate) {
    const { options } = OPTIONS.get(mine.item);
    section.querySelectorAll(".chip").forEach((label) => {
      const [box, , price] = label.children;
      const meat = box.name === "meat";
      box.checked = meat ? box.value === mine.item.id : mine.fillings.has(box.value);
      const cost = meat
        ? MINE.find((item) => item.id === box.value).price
        : options.find((one) => one.id === box.value).price;
      price.textContent = meat ? money(cost) : cost ? "+" + money(cost) : "";
    });
    section.querySelectorAll(".layer").forEach((img) => {
      const id = img.dataset.layer;
      const show = img.classList.contains("double")
        ? id === mine.item.id && mine.fillings.has("duble-et")
        : id === mine.item.id || mine.fillings.has(id);
      if (show !== img.classList.contains("on")) {
        img.classList.toggle("on", show);
        if (animate) show ? dropIn(img) : flyOff(img);
      }
    });
    section.querySelector(".builder-add").textContent =
      TEXT[lang].toCart + ", " + money(linePrice({ item: mine.item, extras: mineExtras() }));
  }

  function drawSheet() {
    $("sheet-list").replaceChildren(...cart.map((line) => {
      const { item, extras, n } = line;
      const row = el("li", "item");
      row.append(el("h4", "", item.name[lang]), el("p", "price", money(linePrice(line) * n)));

      const about = el("div", "text");
      if (extras.length) {
        about.append(el("p", "line-extras", extras.map((extra) => extra.name[lang]).join(", ")));
      }
      if (n > 1) about.append(el("p", "", n + " × " + money(linePrice(line))));
      if (lang !== "tr") {
        // Турецкое название, чтобы кассир понял заказ
        const turkish = el("p", "", lineName(item, extras, "tr"));
        turkish.lang = "tr";
        about.append(turkish);
      }

      const erase = el("button", "erase", TEXT[lang].erase);
      erase.type = "button";
      erase.dataset.key = lineKey(item, extras);
      erase.setAttribute("aria-label", TEXT[lang].erase + ": " + lineName(item, extras, lang));
      row.append(about, erase, stepper(item, line));
      return row;
    }));
    const empty = cart.length === 0;
    $("empty").hidden = !empty;
    $("sheet-foot").hidden = empty;
  }

  function drawTotals() {
    const count = cart.reduce((sum, line) => sum + line.n, 0);
    const sum = cart.reduce((total, line) => total + linePrice(line) * line.n, 0);
    const word = TEXT[lang].lines[new Intl.PluralRules(lang).select(cart.length)];
    $("bar-count").textContent = `${cart.length} ${word}, ${count}\u00a0${TEXT[lang].count}`;
    $("bar-total").textContent = $("sheet-total").textContent = money(sum);
    $("orderbar").hidden = count === 0;
    document.body.classList.toggle("has-order", count > 0);
    return TEXT[lang].total + ": " + money(sum);
  }

  // Открыто с 08:00 до 01:00 по времени Стамбула
  function drawStatus() {
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).format(new Date());
    const open = time >= "08:00" || time < "01:00";
    $("status").textContent = open ? TEXT[lang].open : TEXT[lang].closed;
    $("status").classList.toggle("open", open);
  }

  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    document.querySelectorAll("[data-t]").forEach((node) => {
      node.textContent = TEXT[lang][node.dataset.t];
    });
    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    drawMenu();
    drawSheet();
    drawTotals();
    drawStatus();
    clearNotes();
    $("live").textContent = "";
  }

  function cartChanged() {
    saveCart();
    document.querySelectorAll("#menu-list .stepper").forEach(updateStepper);
    drawSheet();
    clearNotes();
    $("live").textContent = drawTotals();
  }

  // Подсветка раздела меню, который сейчас на экране
  function markTab() {
    let current = null;
    MENU.forEach((group) => {
      if ($(group.id).getBoundingClientRect().top < 160) current = group.id;
    });
    $("tabs").querySelectorAll("a").forEach((link) => {
      if (link.hash === "#" + (current || MENU[0].id)) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  // Нажатия на «+» и «−» в меню и в корзине
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".stepper button");
    if (!button) return;
    const { id, key } = button.parentElement.dataset;
    const item = ITEMS.find((one) => one.id === id);
    const isPlus = button.classList.contains("plus");

    if (key) {
      const place = cart.indexOf(findLine(key));
      change(item, cart[place].extras, isPlus ? 1 : -1);
      focusLine(place, key, isPlus ? ".plus" : ".minus");
    } else if (hasOptions(item)) {
      openOptions(item);
    } else {
      change(item, [], isPlus ? 1 : -1);
      if (isPlus) flyToOrder(item);
      if (button.hidden || button.disabled) {
        button.parentElement.querySelector("button:not([hidden]):not(:disabled)").focus({ preventScroll: true });
      }
    }
  });

  // Кнопка «Удалить» в корзине
  $("sheet-list").addEventListener("click", (event) => {
    const button = event.target.closest(".erase");
    if (!button) return;
    const line = findLine(button.dataset.key);
    const place = cart.indexOf(line);
    cart = cart.filter((one) => one !== line);
    cartChanged();
    focusLine(place, button.dataset.key, ".erase");
  });

  // Список перерисован: возвращаем место тем, кто управляет сайтом с клавиатуры
  function focusLine(place, key, selector) {
    const rows = $("sheet-list").children;
    const same = cart.indexOf(findLine(key));
    const row = rows[same >= 0 ? same : Math.min(place, rows.length - 1)];
    const target = row && (row.querySelector(selector + ":not(:disabled)") || row.querySelector(".minus"));
    (target || $("close")).focus({ preventScroll: true });
  }

  /* ---------- ОКНО ДОБАВОК ---------- */

  let choosing = null; // шаурма или сет, для которых открыто окно

  const chosenExtras = () => OPTIONS.get(choosing).options.filter((extra) => $("extra-" + extra.id).checked);

  function drawAddButton() {
    const price = linePrice({ item: choosing, extras: chosenExtras() });
    $("options-add").textContent = TEXT[lang].toCart + ", " + money(price);
  }

  function openOptions(item) {
    choosing = item;
    $("options-title").textContent = item.name[lang];
    const { options, one } = OPTIONS.get(item);
    $("options-hint").textContent = one ? TEXT[lang].drink : TEXT[lang].extras;
    $("options-list").replaceChildren(...options.flatMap((extra, index) => {
      const price = extraPrice(extra, item);
      const row = el("label", "extra");
      const box = el("input");
      box.type = extra.drink ? "radio" : "checkbox";
      box.name = extra.drink ? "drink" : "extra";
      box.checked = Boolean(extra.drink) && index === 0;
      box.id = "extra-" + extra.id;
      row.append(box, el("span", "", extra.name[lang]));
      if (!extra.drink) row.append(el("span", "extra-price", (price ? "+" : "") + money(price)));
      // В сете после напитков идут добавки со своим подзаголовком
      return !extra.drink && options[index - 1]?.drink ? [el("p", "sheet-hint more", TEXT[lang].extras), row] : [row];
    }));
    drawAddButton();
    openSheet($("options"));
  }

  $("options-list").addEventListener("change", drawAddButton);
  $("options-add").addEventListener("click", () => {
    change(choosing, chosenExtras(), 1);
    $("options").close();
    flyToOrder(choosing);
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      save("lang", button.dataset.lang);
      setLang(button.dataset.lang);
    });
  });

  // Окна корзины и добавок открываются и закрываются одинаково
  function openSheet(sheet) {
    sheet.showModal();
    document.body.classList.add("locked");
  }
  document.querySelectorAll(".sheet").forEach((sheet) => {
    sheet.querySelector(".close").addEventListener("click", () => sheet.close());
    sheet.addEventListener("click", (event) => { if (event.target === sheet) sheet.close(); });
    sheet.addEventListener("close", () => document.body.classList.remove("locked"));
  });
  $("orderbar").addEventListener("click", () => openSheet($("sheet")));
  $("clear").addEventListener("click", () => {
    cart = [];
    cartChanged();
    $("close").focus();
  });

  /* ---------- ОФОРМЛЕНИЕ ЗАКАЗА ---------- */

  const MAX_LINK = 4000; // более длинные ссылки t.me не открывает
  const value = (id) => $(id).value.trim();

  function showNote(text) {
    $("note").textContent = text;
    $("manual").hidden = true;
    $("note").scrollIntoView({ block: "nearest" });
  }

  function showError(id, text) {
    $(id + "-error").textContent = text;
    $(id + "-error").hidden = !text;
    if (text) $(id).setAttribute("aria-invalid", "true");
    else $(id).removeAttribute("aria-invalid");
  }

  function clearNotes() {
    $("note").textContent = "";
    $("manual").hidden = true;
    showError("name", "");
    showError("place", "");
  }

  // Поле адреса видно только при доставке
  function drawPlace() {
    $("place-box").hidden = !$("delivery").checked;
    clearNotes();
  }

  // Всё ли заполнено; если нет, показывает подсказку
  function orderReady() {
    clearNotes();
    if (cart.length === 0) {
      showNote(TEXT[lang].noItems);
      return false;
    }
    if (!value("name")) showError("name", TEXT[lang].noName);
    if ($("delivery").checked && !value("place")) showError("place", TEXT[lang].noPlace);
    const wrong = $("checkout").querySelector("[aria-invalid]");
    if (wrong) wrong.focus();
    return !wrong;
  }

  // Текст заказа, который уйдёт в Telegram
  function orderText() {
    const t = TEXT[lang];
    const delivery = $("delivery").checked;
    const total = cart.reduce((sum, line) => sum + linePrice(line) * line.n, 0);
    const text = [t.msgTitle, ""];
    cart.forEach((line, index) => {
      const price = linePrice(line);
      text.push(
        `${index + 1}. ${lineName(line.item, line.extras, lang)}`,
        `${line.n} × ${money(price)} = ${money(price * line.n)}`
      );
    });
    text.push("", `${t.total}: ${money(total)}`, "", `${t.name}: ${value("name")}`);
    text.push(`${t.msgWay}: ${delivery ? t.delivery : t.pickup}`);
    if (delivery) text.push(`${t.msgPlace}: ${value("place")}`);
    if (value("comment")) text.push(`${t.msgComment}: ${value("comment")}`);
    return text.join("\n").replaceAll("\u00a0", " ");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  // Браузер запретил копирование: показываем текст, чтобы его скопировали вручную
  function showManual(text) {
    showNote(TEXT[lang].notCopied);
    $("manual").value = text;
    $("manual").hidden = false;
    $("manual").focus();
    $("manual").select();
  }

  $("checkout").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!orderReady()) return;
    // Ник можно вписать и с @, и целой ссылкой
    const nick = TELEGRAM.trim().replace(/^(https?:\/\/)?(t\.me\/)?@?/, "");
    if (!nick) {
      showNote(TEXT[lang].noNick);
      return;
    }
    const chat = "https://t.me/" + nick;
    const text = orderText();
    const link = chat + "?text=" + encodeURIComponent(text);
    if (link.length <= MAX_LINK) {
      window.open(link, "_blank", "noopener");
      showNote(TEXT[lang].sent);
    } else if (await copyText(text)) {
      window.open(chat, "_blank", "noopener");
      showNote(TEXT[lang].sentLong);
    } else {
      showManual(text);
    }
  });

  $("copy").addEventListener("click", async () => {
    if (!orderReady()) return;
    const text = orderText();
    if (await copyText(text)) showNote(TEXT[lang].copied);
    else showManual(text);
  });

  $("name").addEventListener("input", () => showError("name", ""));
  $("place").addEventListener("input", () => showError("place", ""));
  $("checkout").addEventListener("change", (event) => { if (event.target.name === "way") drawPlace(); });

  window.addEventListener("scroll", markTab, { passive: true });
  setInterval(drawStatus, 60000);

  /* ---------- АНИМАЦИЯ ---------- */

  const REST = "translate(-50%, -50%)";

  // Начинка падает на лаваш и чуть пружинит
  function dropIn(img, delay = 0) {
    img.getAnimations().forEach((one) => one.cancel());
    if (calm.matches) return;
    img.animate([
      { transform: "translate(-50%, -260%) rotate(-9deg) scale(1.25)", opacity: 0 },
      { transform: "translate(-50%, -42%) rotate(1.5deg) scale(1.02)", opacity: 1, offset: .55 },
      { transform: "translate(-50%, -56%) rotate(-.5deg)", offset: .78 },
      { transform: REST }
    ], { duration: 560, delay, easing: "ease-out", fill: "backwards" });
    img.parentElement.querySelector(".bread").animate(
      [{ transform: "none" }, { transform: "scale(1.02, .985)" }, { transform: "none" }],
      { duration: 260, delay: delay + 290, easing: "ease-out" }
    );
  }

  // Убранная начинка улетает в сторону
  function flyOff(img) {
    img.getAnimations().forEach((one) => one.cancel());
    if (calm.matches) return;
    img.animate([
      { transform: REST, opacity: 1, visibility: "visible" },
      { transform: "translate(-50%, -75%) rotate(3deg)", opacity: 1, offset: .25 },
      { transform: "translate(-125%, -150%) rotate(-24deg) scale(.9)", opacity: 0, visibility: "visible" }
    ], { duration: 420, easing: "ease-in" });
  }

  // Лаваш сворачивается, готовая шаурма летит в корзину, на столе появляется новый лаваш
  function rollUp(inner) {
    if (calm.matches) return;
    inner.getAnimations().forEach((one) => one.cancel());
    inner.animate([
      { transform: "none", opacity: 1, easing: "ease-in" },
      { transform: "scale(.92, .16) rotate(-3deg)", opacity: 1, offset: .4 },
      { transform: "scale(.8, .14) rotate(-3deg)", opacity: 0, offset: .5 },
      { transform: "scale(.94)", opacity: 0, offset: .62 },
      { transform: "none", opacity: 1 }
    ], { duration: 1000 });
    setTimeout(() => flyToOrder(mine.item.like, inner), 400);
  }

  // Когда конструктор впервые появляется на экране, начинки падают по очереди
  function revealBuilder() {
    const stage = document.querySelector(".stage");
    if (!stage || calm.matches || !("IntersectionObserver" in window)) return;
    new IntersectionObserver((entries, watcher) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watcher.disconnect();
      document.querySelectorAll(".layer.on").forEach((img, i) => dropIn(img, i * 160));
    }, { threshold: .5 }).observe(stage);
  }

  // Фото блюда летит в полоску заказа (start: откуда, если не с его карточки)
  function flyToOrder(item, start) {
    if (calm.matches) return;
    const img = document.querySelector(`#menu-list [data-id="${item.id}"]`).closest(".photo").querySelector("img");
    const from = (start || img).getBoundingClientRect();
    const to = $("orderbar").getBoundingClientRect();
    const size = 96;
    const copy = el("img", "fly");
    copy.src = img.src;
    copy.alt = "";
    document.body.append(copy);
    const x1 = from.left + from.width / 2 - size / 2;
    const y1 = from.top + from.height / 2 - size / 2;
    const x2 = to.left + to.width / 2 - size / 2;
    const y2 = to.top + to.height / 2 - size / 2;
    copy.animate([
      { transform: `translate(${x1}px, ${y1}px) scale(1.3)`, opacity: 1 },
      { transform: `translate(${(x1 + x2) / 2}px, ${Math.min(y1, y2) - 50}px) scale(1) rotate(12deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${x2}px, ${y2}px) scale(.3) rotate(30deg)`, opacity: .4 }
    ], { duration: 620, easing: "ease-in-out" }).onfinish = () => {
      copy.remove();
      $("orderbar").animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }],
        { duration: 260, easing: "ease-out" }
      );
    };
  }

  // Карточки мягко появляются, когда до них доходит прокрутка
  function revealCards() {
    if (calm.matches || !("IntersectionObserver" in window)) return;
    const watcher = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
        entry.target.style.transitionDelay = i * 80 + "ms";
        entry.target.classList.remove("waiting");
        watcher.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".card").forEach((card) => {
      card.classList.add("waiting");
      watcher.observe(card);
    });
  }

  // Искры над первым экраном. Когда экран не виден, рисование останавливается
  function startSparks() {
    const canvas = $("sparks");
    const pen = canvas.getContext("2d");
    if (!pen || !("IntersectionObserver" in window)) return;
    let width, height, frame = 0, last = 0, visible = false;
    let sparks = [];

    function spark(anywhere) {
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : height + 10,
        size: 1 + Math.random() * 2.2,
        speed: 30 + Math.random() * 70,
        sway: Math.random() * 6.28,
        hue: 18 + Math.random() * 24
      };
    }
    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      sparks = Array.from({ length: width < 800 ? 28 : 60 }, () => spark(true));
    }
    function draw(now) {
      const step = Math.min((now - last) / 1000, .05);
      last = now;
      pen.clearRect(0, 0, width, height);
      sparks.forEach((s, i) => {
        s.y -= s.speed * step;
        s.sway += step * 2;
        s.x += Math.sin(s.sway) * 14 * step;
        if (s.y < -10) sparks[i] = spark(false);
        const life = Math.max(0, s.y / height); // чем выше, тем бледнее
        pen.fillStyle = `hsl(${s.hue} 100% 60% / ${life * .9})`;
        pen.beginPath();
        pen.ellipse(s.x, s.y, s.size * .7, s.size * 1.5, Math.sin(s.sway) * .5, 0, 6.29);
        pen.fill();
      });
      frame = requestAnimationFrame(draw);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !calm.matches) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      } else {
        pen.clearRect(0, 0, width, height);
      }
    }
    resize();
    let known = width;
    window.addEventListener("resize", () => {
      if (canvas.clientWidth !== known) { known = canvas.clientWidth; resize(); }
    });
    calm.addEventListener("change", update);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
  }

  setLang(lang);
  drawPlace();
  revealCards();
  revealBuilder();
  startSparks();
})();
