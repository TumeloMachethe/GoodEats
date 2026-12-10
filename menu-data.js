/* ====================================================================
   GOOD EATS: THE MENU (edit this file to change the menu)
   ====================================================================
   This is the ONLY file you need to touch to add or remove a product,
   change a price. The website builds the category pages, the menu cards
   and the nav links from the lists below.

   HOW TO ADD A PRODUCT
     1. Find the category it belongs to (Chips, Burgers, ...).
     2. Copy one line inside that category's  items: [ ... ]  list.
     3. Paste it under the others and change the name and price.
        Example:   { name: "Cheese Burger", price: 40 },
     4. Save, upload the folder again. Done.

   HOW TO REMOVE A PRODUCT
     Delete that product's line (or put // at the start of the line to
     hide it for now and bring it back later).

   HOW TO CHANGE A PRICE
     Change the number after  price:  (rand, no "R", no quotes).

   RULES (a mistake here can stop the whole menu showing)
     - Every product line ends with a comma.
     - Keep quotes around words:  name: "Kota"   Numbers have no quotes.
     - Use plain straight quotes " and not curly ones.
     - Write & as normal (&). Write accents normally (Jalapeño).

   EACH CATEGORY
     id        : the page name. "burgers" means the page burgers.html
     title     : the heading shown on the page and menu card
     note      : (optional) small line under the heading. Use "" for none.
     photo     : (optional) picture in the images folder. If missing, it hides itself.
     alt       : short description of the photo
     cardPrice : (optional) text on the home page card. If left out it is worked out.
     items     : the products. For each product:
        name  : what the customer sees on the menu
        price : price in rand (the lowest price if it has sizes)
        cart  : (optional) the name in the cart and the order email
        desc  : (optional) what is in it
        sizes : (optional) a list of choices, each with label, price and cart name
   ==================================================================== */
const MENU = [
  {
    id: "chips",
    title: "Chips",
    note: "",
    photo: "images/Chips.jpg",
    alt: "Loaded fries with cheese sauce and bacon",
    items: [
      { name: "Chips", price: 20, img: "images/items/chip2.jpeg", sizes: [
        { label: "Small",  price: 20, cart: "Chips (Small)" },
        { label: "Medium", price: 25, cart: "Chips (Medium)" },
        { label: "Large",  price: 30, cart: "Chips (Large)" },
      ] },
      { name: "Loaded Fries", price: 40, img: "images/items/loaded fries.jpeg" },
    ],
  },
  {
    id: "savoury",
    title: "Savoury",
    note: "",
    photo: "images/savoury.jpg",
    alt: "Sticky wings and chips",
    items: [
      { name: "Russian",                     price: 15, img: "images/items/savoury-russian.jpg" },
      { name: "Russian & Chips",             price: 30, img: "images/items/savoury-russian-and-chips.jpg" },
      { name: "Foot Long Russian & Chips",   price: 35 },
      { name: "Wings & Chips (Spicy)",       price: 55, img: "images/items/wings.jpeg" },
      { name: "Wings & Chips (Barbecue)",    price: 55, img: "images/items/wings.jpeg" },
    ],
  },
  {
    id: "kotas",
    title: "Kotas",
    note: "",
    photo: "images/savoury.jpg",
    alt: "Kota",
    items: [
      { name: "Skhokho", price: 30, cart: "Kota: Skhokho", img: "images/items/Kota.jpeg" },
      { name: "Mshana",  price: 35, cart: "Kota: Mshana",  img: "images/items/Kota.jpeg" },
      { name: "Nazo",    price: 40, cart: "Kota: Nazo",    img: "images/items/Kota.jpeg" },
      { name: "Luwin",   price: 45, cart: "Kota: Luwin",   img: "images/items/Kota.jpeg" },
      { name: "Big G",   price: 55, cart: "Kota: Big G",   img: "images/items/Kota.jpeg" },
      { name: "Mega G",  price: 65, cart: "Kota: Mega G",  img: "images/items/Kota.jpeg" },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    note: "Served with mushroom sauce. Burger only R45, with chips R60.",
    photo: "images/burger.jpg",
    alt: "Burger with mushroom sauce, bacon and cheese",
    items: [
      { name: "Bacon & Cheese", price: 45, img: "images/items/burgers-bacon-and-cheese.jpg", sizes: [
        { label: "Burger only", price: 45, cart: "Burger: Bacon & Cheese" },
        { label: "With chips",  price: 60, cart: "Burger: Bacon & Cheese + Chips" },
      ] },
      { name: "Jalapeño Burger", price: 45, img: "images/items/burgers-jalapeno-burger.jpg", sizes: [
        { label: "Burger only", price: 45, cart: "Burger: Jalapeño" },
        { label: "With chips",  price: 60, cart: "Burger: Jalapeño + Chips" },
      ] },
      { name: "Cheese & Mushroom", price: 45, sizes: [
        { label: "Burger only", price: 45, cart: "Burger: Cheese & Mushroom" },
        { label: "With chips",  price: 60, cart: "Burger: Cheese & Mushroom + Chips" },
      ] },
    ],
  },
  {
    id: "schnitzel",
    title: "Schnitzel",
    note: "Choose mushroom sauce or cheese sauce. Bacon bits optional.",
    photo: "images/schnitzel.jpg",
    alt: "Crumbed schnitzel with chips and lemon",
    items: [
      { name: "Schnitzel & Chips", price: 55, img: "images/items/schnitzel-schnitzel-and-chips.jpg" },
    ],
  },
  {
    id: "wraps",
    title: "Wraps",
    note: "Wrap only, or add chips.",
    photo: "images/wraps.jpg",
    alt: "Wraps",
    items: [
      { name: "Chicken Strip Wrap", price: 35, sizes: [
        { label: "Wrap only",  price: 35, cart: "Wrap: Chicken Strip" },
        { label: "With chips", price: 50, cart: "Wrap: Chicken Strip + Chips" },
      ] },
      { name: "Bacon & Feta Wrap", price: 45, sizes: [
        { label: "Wrap only",  price: 45, cart: "Wrap: Bacon & Feta" },
        { label: "With chips", price: 60, cart: "Wrap: Bacon & Feta + Chips" },
      ] },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    note: "Fresh salads",
    photo: "images/salads.jpg",
    alt: "Chicken salad",
    items: [
      { name: "Chicken Salad: Regular", price: 45, cart: "Salad: Chicken Regular",
        desc: "Grilled chicken, lettuce, tomato, cucumber, carrot and olives" },
      { name: "Chicken Salad: Large",   price: 60, cart: "Salad: Chicken Large",
        desc: "Extra chicken, lettuce, tomato, cucumber, carrot and olives" },
      { name: "Chicken Salad: Loaded",  price: 70, cart: "Salad: Chicken Loaded",
        desc: "Grilled chicken, avocado, feta, olives and fresh vegetables" },
      { name: "Greek Salad",            price: 45, cart: "Salad: Greek" },
    ],
  },
  {
    id: "croissants",
    title: "Croissants",
    note: "",
    photo: "images/croissants.jpg",
    alt: "Croissant with ham, cheese and lettuce",
    items: [
      { name: "Cheese, Ham & Tomato", price: 35, cart: "Croissant: Cheese, Ham & Tomato", img: "images/items/toaslt.jpeg" },
      { name: "Bacon, Feta & Avo",    price: 40, cart: "Croissant: Bacon, Feta & Avo", img: "images/items/croissants-bacon-feta-and-avo.jpg" },
      { name: "Cheese & Egg",         price: 30, cart: "Croissant: Cheese & Egg", img: "images/items/croissants-cheese-and-egg.jpg" },
    ],
  },
  {
    id: "toasties",
    title: "Toasties",
    note: "Brown or white bread",
    photo: "images/Toasties.jpg",
    alt: "Stacked cheese toasties",
    items: [
      { name: "Chicken Mayo",    price: 30, cart: "Toastie: Chicken Mayo", img: "images/items/toasties-chicken-mayo.jpg" },
      { name: "Cheese & Tomato", price: 25, cart: "Toastie: Cheese & Tomato", img: "images/items/toasties-cheese-and-tomato.jpg" },
      { name: "Cheesy Toastie",  price: 20, cart: "Toastie: Cheesy", img: "images/items/toasties-cheesy-toastie.jpg" },
      { name: "Bacon & Cheese",  price: 30, cart: "Toastie: Bacon & Cheese", img: "images/items/toasties-bacon-and-cheese.jpg" },
      { name: "Vegan Toastie",   price: 30, cart: "Toastie: Vegan", img: "images/items/toasties-vegan-toastie.jpg" },
    ],
  },
  {
    id: "magwinya",
    title: "Magwinya",
    note: "",
    photo: "images/magwinya.jpg",
    alt: "Magwinya in a basket",
    items: [
      { name: "Magwinya, each", price: 2, cart: "Magwinya (each)", img: "images/items/magwinya-magwinya-each.jpg" },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    note: "Ice cold. Pick your size.",
    photo: "images/drinks.jpg",
    alt: "Cold drinks",
    items: [
      { name: "Coke", price: 10, img: "images/items/coke.jpg", sizes: [
        { label: "400ml",    price: 10, cart: "Drink: Coke 400ml" },
        { label: "500ml",    price: 15, cart: "Drink: Coke 500ml" },
        { label: "1 litre",  price: 20, cart: "Drink: Coke 1L" },
        { label: "1.5 litre", price: 25, cart: "Drink: Coke 1.5L" },
        { label: "2.25 litre", price: 30, cart: "Drink: Coke 2.25L" },
      ] },
      { name: "Fanta Orange", price: 15, img: "images/items/fanta.jpg", sizes: [
        { label: "440ml", price: 15, cart: "Drink: Fanta Orange 440ml" },
        { label: "500ml", price: 15, cart: "Drink: Fanta Orange 500ml" },
      ] },
      { name: "Cappy 500ml",   price: 15, cart: "Drink: Cappy 500ml" },
      { name: "Predator",      price: 16, cart: "Drink: Predator" },
      { name: "Stoney 500ml",  price: 15, cart: "Drink: Stoney 500ml" },
      { name: "Monster 500ml", price: 20, cart: "Drink: Monster 500ml" },
      { name: "Water",         price: 10, cart: "Drink: Water", img: "images/items/water.jpg" },
    ],
  },
  {
    id: "hotdrinks",
    title: "Hot Drinks",
    cardPrice: "From R15",
    note: "Coffee and more",
    photo: "images/hotdrinks.jpg",
    alt: "Coffee",
    items: [
      { name: "Espresso", price: 15, sizes: [
        { label: "Single", price: 15, cart: "Coffee: Espresso Single" },
        { label: "Double", price: 20, cart: "Coffee: Espresso Double" },
      ] },
      { name: "Americano", price: 22, sizes: [
        { label: "Small",  price: 22, cart: "Coffee: Americano Small" },
        { label: "Medium", price: 28, cart: "Coffee: Americano Medium" },
        { label: "Large",  price: 32, cart: "Coffee: Americano Large" },
      ] },
      { name: "Cappuccino", price: 25, sizes: [
        { label: "Small",  price: 25, cart: "Coffee: Cappuccino Small" },
        { label: "Medium", price: 32, cart: "Coffee: Cappuccino Medium" },
        { label: "Large",  price: 40, cart: "Coffee: Cappuccino Large" },
      ] },
      { name: "Latte", price: 32, sizes: [
        { label: "Medium", price: 32, cart: "Coffee: Latte Medium" },
        { label: "Large",  price: 40, cart: "Coffee: Latte Large" },
      ] },
      { name: "Flavoured Latte (Vanilla or Caramel)", price: 35, sizes: [
        { label: "Medium", price: 35, cart: "Coffee: Flavoured Latte Medium" },
        { label: "Large",  price: 42, cart: "Coffee: Flavoured Latte Large" },
      ] },
      { name: "Dirty Chai", price: 40, sizes: [
        { label: "Medium", price: 40, cart: "Coffee: Dirty Chai Medium" },
        { label: "Large",  price: 45, cart: "Coffee: Dirty Chai Large" },
      ] },
      { name: "Flat White", price: 30, cart: "Coffee: Flat White" },
      { name: "Cortado",    price: 30, cart: "Coffee: Cortado" },
      { name: "Macchiato",  price: 30, cart: "Coffee: Macchiato" },
    ],
  },
  {
    id: "icedcoffee",
    title: "Iced Coffee",
    cardPrice: "From R28",
    note: "Medium or large",
    photo: "images/icedcoffee.jpg",
    alt: "Iced coffee",
    items: [
      { name: "Iced Americano", price: 28, sizes: [
        { label: "Medium", price: 28, cart: "Iced Coffee: Americano Medium" },
        { label: "Large",  price: 32, cart: "Iced Coffee: Americano Large" },
      ] },
      { name: "Iced Latte", price: 32, sizes: [
        { label: "Medium", price: 32, cart: "Iced Coffee: Latte Medium" },
        { label: "Large",  price: 40, cart: "Iced Coffee: Latte Large" },
      ] },
      { name: "Flavoured Iced Latte (Vanilla or Caramel)", price: 35, sizes: [
        { label: "Medium", price: 35, cart: "Iced Coffee: Flavoured Latte Medium" },
        { label: "Large",  price: 42, cart: "Iced Coffee: Flavoured Latte Large" },
      ] },
    ],
  },
  {
    id: "smoothies",
    title: "Smoothies",
    note: "Fresh and blended. 350ml or 500ml.",
    photo: "images/smoothies.jpg",
    alt: "Smoothies",
    items: [
      { name: "Strawberry smoothie", price: 45, sizes: [
        { label: "350ml", price: 45, cart: "Smoothie: Strawberry smoothie 350ml" },
        { label: "500ml", price: 55, cart: "Smoothie: Strawberry smoothie 500ml" },
      ] },
      { name: "Peanut butter & banana", price: 50, sizes: [
        { label: "350ml", price: 50, cart: "Smoothie: Peanut butter & banana 350ml" },
        { label: "500ml", price: 60, cart: "Smoothie: Peanut butter & banana 500ml" },
      ] },
      { name: "Blueberry smoothie", price: 55, sizes: [
        { label: "350ml", price: 55, cart: "Smoothie: Blueberry smoothie 350ml" },
        { label: "500ml", price: 65, cart: "Smoothie: Blueberry smoothie 500ml" },
      ] },
      { name: "Strawberry & banana", price: 45, sizes: [
        { label: "350ml", price: 45, cart: "Smoothie: Strawberry & banana 350ml" },
        { label: "500ml", price: 55, cart: "Smoothie: Strawberry & banana 500ml" },
      ] },
      { name: "Mixed berry smoothie", price: 55, sizes: [
        { label: "350ml", price: 55, cart: "Smoothie: Mixed berry smoothie 350ml" },
        { label: "500ml", price: 65, cart: "Smoothie: Mixed berry smoothie 500ml" },
      ] },
      { name: "Mango & apple smoothie", price: 45, sizes: [
        { label: "350ml", price: 45, cart: "Smoothie: Mango & apple smoothie 350ml" },
        { label: "500ml", price: 55, cart: "Smoothie: Mango & apple smoothie 500ml" },
      ] },
      { name: "Coconut butter smoothie", price: 50, sizes: [
        { label: "350ml", price: 50, cart: "Smoothie: Coconut butter smoothie 350ml" },
        { label: "500ml", price: 55, cart: "Smoothie: Coconut butter smoothie 500ml" },
      ] },
    ],
  },
  {
    id: "milkshakes",
    title: "Milkshakes",
    cardPrice: "From R40",
    note: "Thick and creamy. 350ml or 500ml.",
    photo: "images/milkshakes.jpg",
    alt: "Milkshakes",
    items: [
      { name: "Blueberry", price: 40, sizes: [
        { label: "350ml", price: 40, cart: "Milkshake: Blueberry 350ml" },
        { label: "500ml", price: 50, cart: "Milkshake: Blueberry 500ml" },
      ] },
      { name: "Strawberry", price: 40, sizes: [
        { label: "350ml", price: 40, cart: "Milkshake: Strawberry 350ml" },
        { label: "500ml", price: 50, cart: "Milkshake: Strawberry 500ml" },
      ] },
      { name: "Lime", price: 40, sizes: [
        { label: "350ml", price: 40, cart: "Milkshake: Lime 350ml" },
        { label: "500ml", price: 50, cart: "Milkshake: Lime 500ml" },
      ] },
      { name: "Chocolate", price: 40, sizes: [
        { label: "350ml", price: 40, cart: "Milkshake: Chocolate 350ml" },
        { label: "500ml", price: 50, cart: "Milkshake: Chocolate 500ml" },
      ] },
      { name: "Bubblegum", price: 40, sizes: [
        { label: "350ml", price: 40, cart: "Milkshake: Bubblegum 350ml" },
        { label: "500ml", price: 50, cart: "Milkshake: Bubblegum 500ml" },
      ] },
    ],
  },
  {
    id: "coolers",
    title: "Coolers",
    cardPrice: "From R35",
    note: "Ice cold and fruity. 350ml or 500ml.",
    photo: "images/coolers.jpg",
    alt: "Coolers",
    items: [
      { name: "Lemonade & mint", price: 35, sizes: [
        { label: "350ml", price: 35, cart: "Cooler: Lemonade & mint 350ml" },
        { label: "500ml", price: 45, cart: "Cooler: Lemonade & mint 500ml" },
      ] },
      { name: "Granadilla", price: 35, sizes: [
        { label: "350ml", price: 35, cart: "Cooler: Granadilla 350ml" },
        { label: "500ml", price: 45, cart: "Cooler: Granadilla 500ml" },
      ] },
      { name: "Raspberry", price: 35, sizes: [
        { label: "350ml", price: 35, cart: "Cooler: Raspberry 350ml" },
        { label: "500ml", price: 45, cart: "Cooler: Raspberry 500ml" },
      ] },
      { name: "Strawberry", price: 35, sizes: [
        { label: "350ml", price: 35, cart: "Cooler: Strawberry 350ml" },
        { label: "500ml", price: 45, cart: "Cooler: Strawberry 500ml" },
      ] },
      { name: "Passion fruit", price: 35, sizes: [
        { label: "350ml", price: 35, cart: "Cooler: Passion fruit 350ml" },
        { label: "500ml", price: 45, cart: "Cooler: Passion fruit 500ml" },
      ] },
    ],
  },
];

/* --------------------------------------------------------------------
   DRINK UPSELL ("Would you like to add a drink?" after any food is added)
   One box per drink category. id must match a category id in MENU above.
   To hide a box, delete its line.
   -------------------------------------------------------------------- */
const UPSELL_BOXES = [
  { id: "drinks",     label: "Cold drinks", img: "images/drinks.jpg" },
  { id: "hotdrinks",  label: "Coffee",      img: "images/hotdrinks.jpg" },
  { id: "smoothies",  label: "Smoothies",   img: "images/smoothies.jpg" },
  { id: "milkshakes", label: "Milkshakes",  img: "images/milkshakes.jpg" },
  { id: "coolers",    label: "Coolers",     img: "images/coolers.jpg" },
];

/* --------------------------------------------------------------------
   "ADD A SIDE" EXTRAS shown in the item pop-up (optional, tick any).
     price 0 = free option.   Only shown for the categories listed.
   -------------------------------------------------------------------- */
const EXTRAS = {
  burgers:    [{ name: "Sliced cheese", price: 3 }, { name: "Sliced polony", price: 2 }, { name: "Grated cheese", price: 5 }, { name: "Bacon", price: 5 }, { name: "Avo", price: 7 }, { name: "Mushroom", price: 5 }, { name: "Egg", price: 5 }, { name: "Atchar", price: 5 }],
  toasties:   [{ name: "Sliced cheese", price: 3 }, { name: "Sliced polony", price: 2 }, { name: "Grated cheese", price: 5 }, { name: "Bacon", price: 5 }, { name: "Avo", price: 7 }, { name: "Mushroom", price: 5 }, { name: "Egg", price: 5 }, { name: "Atchar", price: 5 }],
  croissants: [{ name: "Sliced cheese", price: 3 }, { name: "Sliced polony", price: 2 }, { name: "Grated cheese", price: 5 }, { name: "Bacon", price: 5 }, { name: "Avo", price: 7 }, { name: "Mushroom", price: 5 }, { name: "Egg", price: 5 }, { name: "Atchar", price: 5 }],
  chips:      [{ name: "Sliced cheese", price: 3 }, { name: "Sliced polony", price: 2 }, { name: "Grated cheese", price: 5 }, { name: "Bacon", price: 5 }, { name: "Avo", price: 7 }, { name: "Mushroom", price: 5 }, { name: "Egg", price: 5 }, { name: "Atchar", price: 5 }],
  schnitzel:  [{ name: "Add bacon bits", price: 0 }],   // CHECK PRICE: 0 = free
};
/* "Choose one" required options shown in the pop-up for these categories. */
const CHOICES = {
  toasties:  { label: "Which bread?", options: ["Brown bread", "White bread"] },
  schnitzel: { label: "Which sauce?", options: ["Mushroom sauce", "Cheese sauce"] },
};

/* --------------------------------------------------------------------
   COMBOS (the "Combos" section on the home page)
   COMBOS ARE OFF FOR NOW (the list below is empty). The old examples are kept
   as comments.
   Change them to the real ones (burger with chips is now R60, schnitzel
   & chips R55, so check these prices). Each line is one card:
     title : the name on the card (also the name in the cart)
     text  : what is in the combo
     price : the combo price in rand
     img   : the photo shown behind the card
     items : the list shown in the pop-up when someone taps the card
   -------------------------------------------------------------------- */
const COMBOS = [
  // Combos are switched off for now. To bring them back, remove the // at the
  // start of the lines below (and check the prices first).
//  { title: "Burger Combo",    price: 70, img: "images/combos/burger-combo.jpg",
//    text: "Any burger + chips + a cold drink",
//    items: ["Any burger from the menu", "Small chips", "A cold drink (330ml)"] },
//  { title: "Toastie Combo",   price: 50, img: "images/combos/toastie-combo.jpg",
//    text: "Any toastie + chips + a cold drink",
//    items: ["Any toastie from the menu", "Small chips", "A cold drink (300ml)"] },
//  { title: "Kota Combo",      price: 60, img: "images/kota-combo-popup.png",
//    text: "Kota + a cold drink",
//    items: ["Kota", "A cold drink (330ml)"] },
//  { title: "Schnitzel Combo", price: 55, img: "images/combos/schnitzel-combo.jpg",
//    text: "Schnitzel & chips + a cold drink",
//    items: ["Schnitzel & chips", "A cold drink (330ml)"] },
];
