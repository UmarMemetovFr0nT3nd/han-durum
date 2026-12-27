/*
  МЕНЮ И ЦЕНЫ. Всё меню сайта лежит только в этом файле.

  Как изменить цену:   поменяйте число после слова price и сохраните файл.
  Как убрать блюдо:    удалите его целиком, от { до }, вместе с запятой после }.
  Как добавить блюдо:  скопируйте соседнее, вставьте рядом и дайте новый id
                       (латиницей, без повторов).

  Как заменить фото:   положите свою картинку в папку img и впишите её имя после photo.

  ru — текст для русской версии, tr — для турецкой, en — для английской. Цены в турецких лирах.
*/

// Ваш ник в Telegram, куда приходят заказы. Впишите между кавычками, без @
const TELEGRAM = "UmarFr0nT3nd";

// Добавки к шаурме и к сетам. Цена прибавляется к цене блюда, 0 значит бесплатно
const EXTRAS = [
  { id: "peynir", price: 50, name: { ru: "Сыр", tr: "Ekstra peynir", en: "Cheese" } },
  { id: "aci-sos", price: 20, name: { ru: "Острый соус", tr: "Acı sos", en: "Hot sauce" } },
  {
    id: "duble-et",
    price: 150, // говядина, ягнёнок, адана, кёфте
    priceFor: { "tavuk-doner": 120, "tavuk-sis": 120, "set-tavuk": 120 }, // своя цена для шаурмы и сета с курицей
    name: { ru: "Двойное мясо", tr: "Duble et", en: "Double meat" }
  },
  { id: "sogansiz", price: 0, name: { ru: "Без лука", tr: "Soğansız", en: "No onion" } }
];

const MENU = [
  {
    id: "durum",
    extras: true, // у блюд этого раздела можно выбрать добавки
    title: { ru: "Шаурма", tr: "Dürümler", en: "Dürüms" },
    items: [
      {
        id: "tavuk-doner",
        price: 165,
        photo: "img/tavuk-doner.jpg",
        name: { ru: "Шаурма с курицей", tr: "Tavuk döner dürüm", en: "Chicken döner dürüm" },
        text: { ru: "Курица с вертела, помидор, салат, лаваш", tr: "Tavuk döner, domates, marul, lavaş", en: "Spit-roasted chicken, tomato, lettuce, lavash" }
      },
      {
        id: "et-doner",
        price: 290,
        photo: "img/et-doner.jpg",
        name: { ru: "Шаурма с говядиной", tr: "Et döner dürüm", en: "Beef döner dürüm" },
        text: { ru: "Говядина с вертела, помидор, лук, лаваш", tr: "Dana döner, domates, soğan, lavaş", en: "Spit-roasted beef, tomato, onion, lavash" }
      },
      {
        id: "tavuk-sis",
        price: 200,
        photo: "img/tavuk-sis.jpg",
        name: { ru: "Куриный шашлык в лаваше", tr: "Tavuk şiş dürüm", en: "Chicken shish dürüm" },
        text: { ru: "Курица на углях, помидор, лук с сумахом", tr: "Izgara tavuk, domates, sumaklı soğan", en: "Grilled chicken, tomato, onion with sumac" }
      },
      {
        id: "adana",
        price: 250,
        photo: "img/adana.jpg",
        name: { ru: "Адана в лаваше", tr: "Adana dürüm", en: "Adana dürüm" },
        text: { ru: "Острый рубленый кебаб, перец, лук с сумахом", tr: "Acılı kıyma kebabı, biber, sumaklı soğan", en: "Spicy minced kebab, pepper, onion with sumac" }
      },
      {
        id: "kofte",
        price: 250,
        photo: "img/kofte.jpg",
        name: { ru: "Кёфте в лаваше", tr: "Köfte dürüm", en: "Köfte dürüm" },
        text: { ru: "Котлетки на гриле, помидор, лук", tr: "Izgara köfte, domates, soğan", en: "Grilled meatballs, tomato, onion" }
      },
      {
        id: "kuzu-sis",
        price: 270,
        photo: "img/kuzu-sis.jpg",
        name: { ru: "Шашлык из ягнёнка в лаваше", tr: "Kuzu şiş dürüm", en: "Lamb shish dürüm" },
        text: { ru: "Ягнёнок на углях, перец, лук с сумахом", tr: "Izgara kuzu, biber, sumaklı soğan", en: "Grilled lamb, pepper, onion with sumac" }
      }
    ]
  },
  {
    id: "setler",
    choose: "icecek", // напиток к сету выбирают из раздела с этим id, он входит в цену
    extras: true, // к сету можно выбрать и добавки
    // without: какие добавки к этому сету не предлагать
    // includes: из чего состоит сет. По этому списку сайт сам считает выгоду
    title: { ru: "Сеты", tr: "Setler", en: "Sets" },
    items: [
      {
        id: "set-han",
        price: 510,
        without: ["duble-et"], // мясо здесь уже двойное
        includes: [{ id: "kuzu-sis", extras: ["duble-et"] }, { id: "mercimek" }],
        photo: "img/set-han.jpg",
        name: { ru: "Ханский сет", tr: "Han set", en: "Han set" },
        text: { ru: "Самая большая шаурма с двойным ягнёнком, чечевичный суп, напиток на выбор", tr: "En büyük dürüm, duble kuzu şiş, mercimek çorbası, seçtiğiniz içecek", en: "Our biggest dürüm with double lamb, lentil soup, drink of your choice" }
      },
      {
        id: "set-tavuk",
        price: 340,
        includes: [{ id: "tavuk-doner" }, { id: "patates" }],
        photo: "img/set-tavuk.jpg",
        name: { ru: "Куриный сет", tr: "Tavuk set", en: "Chicken set" },
        text: { ru: "Шаурма с курицей, картофель фри, напиток на выбор", tr: "Tavuk döner dürüm, patates kızartması, seçtiğiniz içecek", en: "Chicken döner dürüm, french fries, drink of your choice" }
      },
      {
        id: "set-et",
        price: 450,
        includes: [{ id: "et-doner" }, { id: "patates" }],
        photo: "img/set-et.jpg",
        name: { ru: "Говяжий сет", tr: "Et döner set", en: "Beef set" },
        text: { ru: "Шаурма с говядиной, картофель фри, напиток на выбор", tr: "Et döner dürüm, patates kızartması, seçtiğiniz içecek", en: "Beef döner dürüm, french fries, drink of your choice" }
      },
      {
        id: "set-adana",
        price: 370,
        includes: [{ id: "adana" }, { id: "sogan-halkasi" }],
        photo: "img/set-adana.jpg",
        name: { ru: "Адана сет", tr: "Adana set", en: "Adana set" },
        text: { ru: "Адана в лаваше, луковые кольца, напиток на выбор", tr: "Adana dürüm, soğan halkası, seçtiğiniz içecek", en: "Adana dürüm, onion rings, drink of your choice" }
      }
    ]
  },
  {
    id: "atistirmalik",
    title: { ru: "Закуски", tr: "Atıştırmalıklar", en: "Snacks" },
    items: [
      {
        id: "patates",
        price: 165,
        photo: "img/patates.jpg",
        name: { ru: "Картофель фри", tr: "Patates kızartması", en: "French fries" },
        text: { ru: "Порция", tr: "Porsiyon", en: "One portion" }
      },
      {
        id: "sogan-halkasi",
        price: 110,
        photo: "img/sogan-halkasi.jpg",
        name: { ru: "Луковые кольца", tr: "Soğan halkası", en: "Onion rings" },
        text: { ru: "6 штук", tr: "6 adet", en: "6 pieces" }
      },
      {
        id: "cig-kofte",
        price: 275,
        photo: "img/cig-kofte.jpg",
        name: { ru: "Чиг-кёфте", tr: "Çiğ köfte", en: "Çiğ köfte" },
        text: { ru: "Острая закуска из булгура, 10 штук", tr: "Acılı bulgur, 10 sıkım", en: "Spicy bulgur bites, 10 pieces" }
      },
      {
        id: "mercimek",
        price: 115,
        photo: "img/mercimek.jpg",
        name: { ru: "Чечевичный суп", tr: "Mercimek çorbası", en: "Lentil soup" },
        text: { ru: "Подаётся с лимоном", tr: "Limon ile", en: "Served with lemon" }
      },
      {
        id: "kunefe",
        price: 270,
        photo: "img/kunefe.jpg",
        name: { ru: "Кюнефе", tr: "Künefe", en: "Künefe" },
        text: { ru: "Горячий десерт с сыром и сиропом", tr: "Peynirli, şerbetli sıcak tatlı", en: "Hot dessert with cheese and syrup" }
      }
    ]
  },
  {
    id: "icecek",
    title: { ru: "Напитки", tr: "İçecekler", en: "Drinks" },
    items: [
      {
        id: "cay",
        price: 35,
        photo: "img/cay.jpg",
        name: { ru: "Турецкий чай", tr: "Çay", en: "Turkish tea" },
        text: { ru: "Чёрный, в стаканчике", tr: "Bardak", en: "Black, in a tulip glass" }
      },
      {
        id: "kahve",
        price: 90,
        photo: "img/kahve.jpg",
        name: { ru: "Кофе по-турецки", tr: "Türk kahvesi", en: "Turkish coffee" },
        text: { ru: "Подаётся с лукумом", tr: "Lokum ile", en: "Served with Turkish delight" }
      },
      {
        id: "ayran",
        price: 55,
        photo: "img/ayran.jpg",
        name: { ru: "Айран", tr: "Ayran", en: "Ayran" },
        text: { ru: "300 мл", tr: "30 cl", en: "Salted yogurt drink, 300 ml" }
      },
      {
        id: "kola",
        price: 70,
        photo: "img/kola.jpg",
        name: { ru: "Кола", tr: "Kola", en: "Cola" },
        text: { ru: "330 мл", tr: "33 cl", en: "330 ml" }
      },
      {
        id: "salgam",
        price: 110,
        photo: "img/salgam.jpg",
        name: { ru: "Шалгам", tr: "Şalgam suyu", en: "Şalgam" },
        text: { ru: "Солёный напиток из репы и моркови, 330 мл", tr: "33 cl", en: "Salty turnip and carrot drink, 330 ml" }
      },
      {
        id: "su",
        price: 50,
        photo: "img/su.jpg",
        name: { ru: "Вода", tr: "Su", en: "Water" },
        text: { ru: "500 мл", tr: "50 cl", en: "500 ml" }
      }
    ]
  }
];

/*
  СВОЯ ШАУРМА: гость сам выбирает мясо и начинку.
  Цена мяса берётся у готовой шаурмы, её id написан после like.
  Сыр, острый соус и двойное мясо берут название и цену из списка EXTRAS выше.
  on: true значит, что начинка выбрана с самого начала.
*/
const BUILDER = {
  name: { ru: "Своя шаурма", tr: "Kendi dürümüm", en: "Custom dürüm" },
  meats: [
    { id: "tavuk", like: "tavuk-doner", photo: "img/lavas/tavuk.webp", name: { ru: "Курица", tr: "Tavuk döner", en: "Chicken" } },
    { id: "et", like: "et-doner", photo: "img/lavas/et.webp", name: { ru: "Говядина", tr: "Et döner", en: "Beef" } },
    { id: "tavuk-sis", like: "tavuk-sis", photo: "img/lavas/tavuk-sis.webp", name: { ru: "Куриный шашлык", tr: "Tavuk şiş", en: "Chicken shish" } },
    { id: "adana", like: "adana", photo: "img/lavas/adana.webp", name: { ru: "Адана", tr: "Adana", en: "Adana" } },
    { id: "kofte", like: "kofte", photo: "img/lavas/kofte.webp", name: { ru: "Кёфте", tr: "Köfte", en: "Köfte" } },
    { id: "kuzu", like: "kuzu-sis", photo: "img/lavas/kuzu.webp", name: { ru: "Ягнёнок", tr: "Kuzu şiş", en: "Lamb" } }
  ],
  fillings: [
    { id: "marul", price: 0, on: true, photo: "img/lavas/marul.webp", name: { ru: "Салат", tr: "Marul", en: "Lettuce" } },
    { id: "domates", price: 0, on: true, photo: "img/lavas/domates.webp", name: { ru: "Помидор", tr: "Domates", en: "Tomato" } },
    { id: "sogan", price: 0, on: true, photo: "img/lavas/sogan.webp", name: { ru: "Лук", tr: "Soğan", en: "Onion" } },
    { id: "biber", price: 0, photo: "img/lavas/biber.webp", name: { ru: "Перец гриль", tr: "Közlenmiş biber", en: "Grilled pepper" } },
    { id: "peynir", extra: true, photo: "img/lavas/peynir.webp" },
    { id: "sarimsak", price: 20, photo: "img/lavas/sarimsak.webp", name: { ru: "Чесночный соус", tr: "Sarımsaklı sos", en: "Garlic sauce" } },
    { id: "aci-sos", extra: true, photo: "img/lavas/aci-sos.webp" },
    { id: "duble-et", extra: true }
  ]
};
