/* Menu data shared by index.html and full-menu.html. Edit prices and dishes HERE only. */
const peso = n => '₱' + n.toLocaleString('en-PH');

/* ---------- PHOTO FILES: for pictures that are NOT plain .jpg or whose filename differs from the item's `i` ----------
   Key = the item's `i` value, value = exact filename inside images/. Anything not listed here uses images/<i>.jpg */
const PHOTO_FILES = {
  // dishes
  tocino: 'tocino.webp',
  bursteak: 'bursteak.webp',
  canton: 'canton.webp',
  corn: 'corn.png',
  tilapia: 'tilapia.avif',
  // bilao trays
  'bilao-pancit-bihon': 'bihon bilao.webp',
  'bilao-pancit-canton': 'pancitbilao.jpg',
  'bilao-pancit-palabok': 'palabok.jpg',
  'bilao-spaghetti': 'spag.jpg',
  'bilao-carbonara': 'carb.jpg',
  'bilao-assorted-kakanin': 'assorted.jpg',
  'bilao-palitaw': 'palubog.webp',
  'bilao-pichi-pichi-with-cheese': 'pichi.jpg',
  'bilao-kutsinta-with-yema': 'kutsinta.jpg',
  'bilao-sapin-sapin': 'sapin.jpg',
  'bilao-assorted-puto': 'puto.jpg',
  'bilao-cassava-cake': 'cassava.jpg',
  'bilao-mango-graham-float': 'mango.jpg',
  'bilao-buko-pandan': 'buko.jpg',
  'bilao-fruit-salad': 'fruit.jpg',
  'bilao-coffee-jelly': 'coffee.jpg',
  'bilao-leche-flan': 'leche.jpg',
  'bilao-maja-blanca': 'maja.jpg',
  'bilao-buko-salad': 'salad.jpg',
  'bilao-lumpiang-shanghai': 'lump bilao.jpg',
  'bilao-chicken-wings': 'wings.jpg',
  'bilao-pork-bbq': 'bbqbilao.jpg',
  'bilao-fried-chicken': 'bilaochick.jpg',
  'bilao-pork-sisig': 'sisigs.jpg',
  'bilao-chicharon-bulaklak': 'bulaklak.jpg',
  'bilao-crispy-liempo': 'liempo.jpg',
  // packages (temporary: reuse a matching bilao photo until you upload package photos)
  'package-1': 'bihon bilao.webp',
  'package-2': 'spag.jpg',
  'package-3': 'bbqbilao.jpg',
  'package-4': 'bilaochick.jpg'
};
const img = id => `images/${encodeURI(PHOTO_FILES[id] || id + '.jpg')}`;

/* ---------- AVAILABILITY: edit these when the kitchen runs out ----------
   Put a dish name here and it greys out and cannot be added to the tray.
   You can also add `soldOut: true` to any single dish below. Clear the list when the next batch is ready. */
const SOLD_OUT_TODAY = [];   // e.g. ['Sizzling sisig', 'Lechon kawali']
const isSoldOut = o => !!o.soldOut || SOLD_OUT_TODAY.includes(o.n);

/* ---------- TODAY'S ULAM: one list per weekday (0 = Sunday ... 6 = Saturday). Names must match the menu. ---------- */
const ULAM_SCHEDULE = {
  0: ['Sinigang na baboy', 'Pork humba', 'Chicken Curry'],
  1: ['Pork adobo', 'Chicken Afritada', 'Tortang Talong'],
  2: ['Pork Bistek', 'Sinigang na baboy', 'Pork Giniling'],
  3: ['Chicken Curry', 'Pork humba', 'Tinolang Manok'],
  4: ['Pork adobo', 'Pork Bistek', 'Pritong Tilapia'],
  5: ['Sizzling sisig', 'Chicken Afritada', 'Ginisang Monggo'],
  6: ['Pork humba', 'Pork Giniling', 'Chicken Curry']
};
const todaysNames = () => ULAM_SCHEDULE[BRAND.weekday()] || [];
const isTodays = o => todaysNames().includes(o.n);

/* ---------- ADD-ONS: choices shown on each tray line. Edit names and prices here. ---------- */
const ADDONS_MEAL = [
  { n: 'Extra rice', p: 15 },
  { n: 'Extra egg', p: 15 },
  { n: 'Extra sauce', p: 10 }
];
const addonsFor = item => item.meal ? ADDONS_MEAL : [];
const notesAllowed = item => ['rice', 'share', 'grill', 'bilao'].includes(item.c);

/* Corner flag on a dish card: Sold out beats the dish's own flag, which beats Today's ulam. */
const flagHtml = d => {
  const out = isSoldOut(d), t = out ? 'Sold out' : (d.f || (isTodays(d) ? "Today's ulam" : ''));
  return t ? `<span class="flag${out ? ' out' : ''}">${t}</span>` : '';
};

/* Menu data is grouped so the filters stay clear and easy to browse. */
const dishes = [
  // RICE MEALS: original favorites
  { n: 'Pork adobo', c: 'rice', p: 99, d: 'Braised in soy, vinegar, and garlic, with a boiled egg.', i: '1733197013172-95597433e89e', f: 'Best seller', meal: true },
  { n: 'Sizzling sisig', c: 'rice', p: 129, d: 'Chopped crispy pork, onion, chili, and egg on a hot plate.', i: '1658713064117-51f51ecfaf69', f: 'Spicy', meal: true },
  { n: 'Sinigang na baboy', c: 'rice', p: 119, d: 'Pork in sour tamarind soup with fresh vegetables.', i: 'Sinigang', meal: true },
  { n: 'Chicken silog', c: 'rice', p: 109, d: 'Fried chicken, garlic rice, fried egg, and achara.', i: 'Chicksilog', meal: true },
  { n: 'Longganisa meal', c: 'rice', p: 95, d: 'Sweet pork sausage, rice, salted egg, and tomato.', i: '1536489885071-87983c3e2859', meal: true },
  { n: 'Pork humba', c: 'rice', p: 115, d: 'Pork belly slow-cooked in soy, sugar, and black beans.', i: 'Humba', meal: true },
  { n: 'Chicken Afritada', c: 'rice', p: 99, d: 'Tender chicken simmered in tomato sauce with potatoes, carrots, and bell peppers.', i: 'Afritada', meal: true },
  { n: 'Chicken Curry', c: 'rice', p: 99, d: 'Tender chicken cooked in creamy coconut milk with potatoes, carrots, and curry spices.', i: 'curry', meal: true },
  { n: 'Fried Chicken', c: 'rice', p: 99, d: 'Crispy golden fried chicken, seasoned with savory herbs and spices.', i: 'chicken', meal: true },
  { n: 'Pork Giniling', c: 'rice', p: 89, d: 'Ground pork sautéed in tomato sauce with potatoes, carrots, and green peas.', i: 'giniling', meal: true },
  { n: 'Pork Bistek', c: 'rice', p: 109, d: 'Tender pork slices simmered in savory soy-calamansi sauce and topped with caramelized onions.', i: 'bistek', meal: true },
  { n: 'Tortang Talong', c: 'rice', p: 49, d: 'Grilled eggplant dipped in seasoned beaten egg and pan-fried until golden brown.', i: 'talongg', meal: true },

  // LUTONG ULAM: customers can choose solo or with rice
  { n: 'Pritong Tilapia', c: 'rice', d: 'Crispy fried tilapia. Choose solo or with rice.', i: 'tilapia', variants: [{ label: 'Solo', p: 65, meal: false }, { label: 'With rice', p: 80, meal: true }] },
  { n: 'Tinolang Manok', c: 'rice', d: 'Chicken soup with ginger and vegetables. Choose solo or with rice.', i: 'Tinola', variants: [{ label: 'Solo', p: 70, meal: false }, { label: 'With rice', p: 85, meal: true }] },
  { n: 'Ginisang Monggo', c: 'rice', d: 'Filipino mung bean stew. Choose solo or with rice.', i: '1534596382981-1974b10d4e1a', variants: [{ label: 'Solo', p: 40, meal: false }, { label: 'With rice', p: 55, meal: true }] },

  // SILOG MEALS
  { n: 'Tapsilog', c: 'rice', p: 99, d: 'Beef tapa + rice + egg.', i: 'Tapsi', meal: true },
  { n: 'Tocilog', c: 'rice', p: 89, d: 'Tocino + rice + egg.', i: 'tocino', meal: true },
  { n: 'Hotsilog', c: 'rice', p: 65, d: 'Hotdog + rice + egg.', i: 'hotdog', meal: true },
  { n: 'Cornsilog', c: 'rice', p: 85, d: 'Corned beef + rice + egg.', i: 'corn', meal: true },
  { n: 'Bangsilog', c: 'rice', p: 99, d: 'Bangus + rice + egg.', i: 'bang', meal: true },
  { n: 'Porksilog', c: 'rice', p: 99, d: 'Pork chop + rice + egg.', i: 'pork', meal: true },
  { n: 'Hamsilog', c: 'rice', p: 75, d: 'Ham + rice + egg.', i: 'ham', meal: true },
  { n: 'Sisigsilog', c: 'rice', p: 99, d: 'Pork sisig + rice + egg.', i: 'sisig', meal: true },

  // OTHER RICE MEALS
  { n: 'Chicken Nuggets with Rice', c: 'rice', p: 65, d: 'Chicken nuggets served with rice.', i: 'Nuggets', meal: true },
  { n: 'Burger Steak with Rice', c: 'rice', p: 75, d: 'Burger steak served with rice.', i: 'bursteak', meal: true },

  // SPECIAL BUDGET MEALS
  { n: 'Budget Meal A', c: 'rice', p: 59, d: '1 ulam + rice.', meal: true, f: 'Budget meal' },
  { n: 'Budget Meal B', c: 'rice', p: 75, d: '1 ulam + rice + egg.', meal: true, f: 'Budget meal' },
  { n: 'Budget Meal C', c: 'rice', p: 99, d: '2 ulam + rice.', meal: true, f: 'Budget meal' },
  { n: 'Silog Special', c: 'rice', p: 110, d: 'Any regular silog + one drink.', meal: false, f: 'Combo' },

  // FOR SHARING
  { n: 'Lechon kawali', c: 'share', p: 299, d: 'Crispy deep-fried pork belly with liver sauce. Good for 2 to 3.', i: '1688084403060-3594a4b8ff8d', f: 'Sells out' },
  { n: 'Crispy pata', c: 'share', p: 449, d: 'Deep-fried pork knuckle with soy-vinegar dip. Good for 3 to 4.', i: 'pata' },
  { n: 'Inihaw platter', c: 'share', p: 349, d: 'Grilled pork, grilled fish, rice, salted egg, and calamansi on banana leaf.', i: '1537495988501-f9cd94a78f3e' },
  { n: 'Fresh lumpia (2 pcs)', c: 'share', p: 89, d: 'Vegetables in a soft crepe with sweet peanut sauce.', i: '1695712641569-05eee7b37b6d', f: 'No pork' },
  { n: 'Pork Lumpia', c: 'share', p: 99, d: 'Crispy spring rolls filled with seasoned ground pork and fresh vegetables.', i: 'lumpia' },
  { n: 'Pork Big Siomai', c: 'share', p: 89, d: 'Large steamed pork dumplings filled with seasoned ground pork and served with dipping sauce.', i: 'siomaii' },
  { n: 'Barkada Meal', c: 'share', p: 299, d: '3 rice meals + 3 drinks.', f: 'Sharing combo' },

  // GRILL AND SHORT ORDERS / SNACKS
  { n: 'Inihaw na pusit', c: 'grill', p: 189, d: 'Grilled squid stuffed with tomato and onion.', i: '1688084398814-8926f7d56ebe' },
  { n: 'Pork barbecue (5 sticks)', c: 'grill', p: 125, d: 'Sweet soy-marinated pork, grilled over charcoal.', i: '1704865192176-d15656117a76' },
  { n: 'French Fries', c: 'grill', p: 45, d: 'Crispy golden fries.', i: 'fries' },
  { n: 'Pancit Canton', c: 'grill', p: 50, d: 'Stir-fried Filipino canton noodles.', i: 'canton' },
  { n: 'Pancit Bihon', c: 'grill', p: 50, d: 'Classic Filipino rice noodles with vegetables.', i: 'bihon' },
  { n: "Tokwa't Baboy", c: 'grill', p: 65, d: 'Tofu and pork served with savory vinegar dressing.', i: 'tokwa' }
];

const desserts = [
  { n: 'Banana Cue', p: 20 },
  { n: 'Kamote Cue', p: 20 },
  { n: 'Ginataang Bilo-Bilo', p: 45 },
  { n: 'Mais con Yelo', p: 40 },
  { n: 'Maja Blanca', p: 30 },
  // Existing dessert choices retained
  { n: 'Halo-halo', p: 95 },
  { n: 'Leche flan', p: 60 },
  { n: 'Turon (2 pcs)', p: 40 },
  { n: 'Buko pandan', p: 65 }
];

const drinks = [
  { n: 'Bottled Water', p: 15 },
  { n: 'Soft Drinks (8 oz.)', p: 20 },
  { n: 'Iced Tea', p: 20 },
  { n: 'Gulaman', p: 15 },
  { n: "Sago't Gulaman", p: 20 },
  { n: 'Pineapple Juice', p: 20 },
  { n: 'Orange Juice', p: 20 },
  { n: 'Coffee', p: 15 },
  { n: 'Iced Coffee', p: 35 }
];

/* Bilao menu: each tray has three selectable sizes and prices.
   Photos are set automatically from the tray name (see PHOTO_FILES at the top). */
const bilaoGroups = [
  {
    title: 'A. Pancit & Noodle Bilao',
    items: [
      { n: 'Pancit Bihon', d: 'Classic Filipino rice noodles for sharing.', prices: [350, 600, 900] },
      { n: 'Pancit Canton', d: 'Stir-fried canton noodles for sharing.', prices: [400, 650, 950] },
      { n: 'Pancit Palabok', d: 'Rice noodles with palabok sauce and toppings.', prices: [450, 750, 1100] },
      { n: 'Spaghetti', d: 'Filipino-style sweet spaghetti.', prices: [350, 600, 900] },
      { n: 'Carbonara', d: 'Creamy carbonara pasta.', prices: [450, 750, 1100] }
    ]
  },
  {
    title: 'B. Filipino Merienda Bilao',
    items: [
      { n: 'Assorted Kakanin', d: 'A selection of Filipino rice cakes.', prices: [350, 600, 900] },
      { n: 'Pichi-Pichi with Cheese', d: 'Soft cassava pichi-pichi topped with cheese.', prices: [300, 500, 750] },
      { n: 'Kutsinta with Yema', d: 'Chewy kutsinta topped with sweet yema.', prices: [250, 450, 650] },
      { n: 'Sapin-Sapin', d: 'Layered colorful Filipino rice cake.', prices: [350, 600, 900] },
      { n: 'Palitaw', d: 'Chewy rice cakes with coconut and sesame.', prices: [300, 500, 750] },
      { n: 'Assorted Puto', d: 'Assorted steamed Filipino rice cakes.', prices: [250, 450, 650] },
      { n: 'Cassava Cake', d: 'Baked cassava cake.', prices: [350, 600, 900] }
    ]
  },
  {
    title: 'C. Filipino Dessert Bilao',
    items: [
      { n: 'Mango Graham Float', d: 'Chilled mango and graham dessert.', prices: [350, 600, 900] },
      { n: 'Buko Pandan', d: 'Creamy coconut and pandan dessert.', prices: [350, 600, 900] },
      { n: 'Fruit Salad', d: 'Creamy Filipino-style fruit salad.', prices: [400, 650, 950] },
      { n: 'Coffee Jelly', d: 'Coffee-flavored jelly dessert.', prices: [300, 500, 750] },
      { n: 'Leche Flan', d: 'Classic Filipino caramel custard.', prices: [250, 450, 700] },
      { n: 'Maja Blanca', d: 'Creamy Filipino coconut pudding.', prices: [300, 500, 750] },
      { n: 'Buko Salad', d: 'Creamy young coconut salad.', prices: [400, 650, 950] }
    ]
  },
  {
    title: 'D. Party Food Bilao',
    items: [
      { n: 'Lumpiang Shanghai', d: 'Crispy bite-sized Filipino spring rolls.', prices: [350, 650, 950] },
      { n: 'Chicken Wings', d: 'Flavorful chicken wings for sharing.', prices: [450, 750, 1100] },
      { n: 'Pork BBQ', d: 'Sweet and savory grilled pork barbecue.', prices: [450, 750, 1100] },
      { n: 'Fried Chicken', d: 'Crispy fried chicken pieces.', prices: [400, 700, 1000] },
      { n: 'Pork Sisig', d: 'Sizzling-style chopped pork sisig.', prices: [400, 700, 1000] },
      { n: 'Chicharon Bulaklak', d: 'Crispy pork ruffle fat for pulutan and sharing.', prices: [450, 750, 1100] },
      { n: 'Crispy Liempo', d: 'Crispy pork belly slices.', prices: [500, 850, 1250] }
    ]
  }
];

const bilaoSizes = [
  { label: 'Small', pax: '5–7 pax' },
  { label: 'Medium', pax: '10–12 pax' },
  { label: 'Large', pax: '15–20 pax' }
];

const bilaoPackages = [
  { n: 'Package 1 – Family Merienda', p: 799, f: 'Package 1', d: '1 Small Pancit Bihon\n1 Small Assorted Kakanin\n1 Small Pichi-Pichi' },
  { n: 'Package 2 – Birthday Celebration', p: 1499, f: 'Package 2', d: '1 Medium Spaghetti\n1 Medium Lumpiang Shanghai\n1 Medium Pancit Canton\n1 Small Mango Graham' },
  { n: 'Package 3 – Barkada Feast', p: 1999, f: 'Package 3', d: '1 Large Pancit Bihon\n1 Medium Pork BBQ\n1 Medium Chicken Wings\n1 Medium Buko Pandan' },
  { n: 'Package 4 – Family Celebration', p: 2499, f: 'Package 4', d: '1 Large Pancit Canton\n1 Large Fried Chicken\n1 Medium Lumpiang Shanghai\n1 Medium Fruit Salad\n1 Medium Mango Graham' }
];


/* ---------- PHOTOS ----------
   Dishes use the `i` written on each dish. Bilao trays and packages get their key automatically below,
   and PHOTO_FILES (top of file) tells the site which real file in images/ to use.
   Desserts and drinks have no photos. If a photo file is missing, the card shows the dish name on a plain tile. */
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
dishes.forEach(d => { d.i = d.i || slug(d.n); });
desserts.forEach(d => { d.i = ''; });
drinks.forEach(d => { d.i = ''; });
bilaoGroups.forEach(g => g.items.forEach(it => { it.i = 'bilao-' + slug(it.n); }));
bilaoPackages.forEach((p, k) => { p.i = 'package-' + (k + 1); });
/* Photo with a name tile behind it: if the file is missing, only the photo hides, so flags and buttons stay. Items with no `i` show no photo at all. */
const photoHtml = d => !d.i ? '' : `<img src="${img(d.i)}" alt="${escHtml(d.n)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="food-placeholder" role="img" aria-label="${escHtml(d.n)}" hidden><span>${escHtml(d.n)}</span></div>`;
const thumbHtml = d => !d.i ? '' : `<img class="x-thumb" src="${img(d.i)}" alt="" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="x-thumb none" hidden>${escHtml(d.n[0])}</span>`;

/* Make all menu choices uniquely identifiable in the tray, including size options. */
const cartProducts = [];
dishes.forEach(d => {
  if (d.variants) {
    d.variants.forEach(v => cartProducts.push({
      n: `${d.n} (${v.label})`, p: v.p, c: d.c, i: d.i || '', meal: !!v.meal, soldOut: isSoldOut(d) || !!v.soldOut
    }));
  } else {
    cartProducts.push({ ...d, meal: !!d.meal, soldOut: isSoldOut(d) });
  }
});
desserts.forEach(d => cartProducts.push({ ...d, c: 'dessert', meal: false, soldOut: isSoldOut(d) }));
drinks.forEach(d => cartProducts.push({ ...d, c: 'drink', meal: false, soldOut: isSoldOut(d) }));
bilaoGroups.forEach(group => group.items.forEach(item => {
  item.prices.forEach((price, index) => {
    const size = bilaoSizes[index];
    cartProducts.push({
      n: `${item.n} Bilao – ${size.label} (${size.pax})`, p: price,
      c: 'bilao', meal: false, i: item.i, soldOut: isSoldOut(item)
    });
  });
}));
bilaoPackages.forEach(p => cartProducts.push({ ...p, c: 'bilao', meal: false, soldOut: isSoldOut(p) }));
const catalog = new Map(cartProducts.map(item => [item.n, item]));
