const categoryLabels = {
  menu: "Menu",
  entree: "Entrée",
  plat: "Plat",
  dessert: "Dessert",
  boisson: "Boisson"
};

const dishes = [
  // ==================== MENUS (4 formules) ====================
  {
    id: 1,
    name: "Menu Express Midi",
    category: "menu",
    price: 8500,
    desc: "1 Plat du jour au choix + 1 Boisson fraîche (jus ou eau).",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Menu Découverte",
    category: "menu",
    price: 11500,
    desc: "1 Entrée + 1 Plat au choix + 1 Boisson fraîche.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Menu Gourmand Complet",
    category: "menu",
    price: 15000,
    desc: "1 Entrée + 1 Plat signature + 1 Dessert + 1 Boisson.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Menu Duo Convivial",
    category: "menu",
    price: 25000,
    desc: "2 Entrées + 2 Plats au choix + 2 Desserts + 2 Boissons.",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
  },

  // ==================== ENTRÉES (3 choix) ====================
  {
    id: 5,
    name: "Salade Avocat & Crevettes",
    category: "entree",
    price: 4500,
    desc: "Crevettes sautées, avocat frais et vinaigrette citronnée.",
    img: "https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Pastels Croustillants",
    category: "entree",
    price: 3000,
    desc: "Beignets dorés farcis et servis avec sauce tomate maison.",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Brochettes de Poulet Mariné",
    category: "entree",
    price: 4000,
    desc: "Brochettes tendres grillées aux herbes et sauce douce.",
    img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80"
  },

  // ==================== PLATS (7 choix) ====================
  {
    id: 8,
    name: "Poulet Braisé & Alloco",
    category: "plat",
    price: 7500,
    desc: "Poulet grillé aux épices douces et bananes plantains dorées.",
    img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Pavé de Capitaine Rôti",
    category: "plat",
    price: 9500,
    desc: "Filet de capitaine snacké, purée douce et légumes croquants.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Filet de Bœuf Sauce Poivre",
    category: "plat",
    price: 11500,
    desc: "Viande tendre grillée, sauce au poivre et accompagnement au choix.",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Riz Jollof & Poulet Grillé",
    category: "plat",
    price: 7000,
    desc: "Riz parfumé à la sauce tomate épicée avec poulet rôti.",
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Gambas Sautées à l'Ail & Riz",
    category: "plat",
    price: 10500,
    desc: "Gambas dorées à l'ail et persil, accompagnées de riz parfumé.",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "Pâtes Crémeuses aux Champignons",
    category: "plat",
    price: 6500,
    desc: "Tagliatelles fondantes, crème légère, champignons et parmesan.",
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "Poisson Braisé Entier & Frites",
    category: "plat",
    price: 9000,
    desc: "Poisson grillé à point, pommes frites dorées et piment frais.",
    img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
  },

  // ==================== DESSERTS (5 choix) ====================
  {
    id: 15,
    name: "Fondant au Chocolat Noir",
    category: "dessert",
    price: 4000,
    desc: "Cœur coulant au chocolat noir 70 %, servi avec une boule de glace vanille.",
    img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "Tartelette Mangue & Passion",
    category: "dessert",
    price: 3500,
    desc: "Sablé croustillant, crème légère et fruits tropicaux frais.",
    img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 17,
    name: "Crème Brûlée à la Vanille",
    category: "dessert",
    price: 4000,
    desc: "Crème onctueuse à la vanille et fine croûte de caramel craquant.",
    img: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 18,
    name: "Salade de Fruits Exotiques",
    category: "dessert",
    price: 3000,
    desc: "Ananas, mangue, papaye et banane fraîche avec un filet de citron vert.",
    img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 19,
    name: "Mousse au Chocolat & Noisettes",
    category: "dessert",
    price: 3500,
    desc: "Mousse légère au cacao surmontée d'éclats de noisettes grillées.",
    img: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=600&q=80"
  },

  // ==================== BOISSONS (6 choix) ====================
  {
    id: 20,
    name: "Bissap Menthe & Gingembre",
    category: "boisson",
    price: 2500,
    desc: "Infusion glacée d'hibiscus, menthe fraîche et gingembre.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 21,
    name: "Jus de Mangue Frais",
    category: "boisson",
    price: 2500,
    desc: "Pur jus de mangue fraîchement pressé, servi bien frais.",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 22,
    name: "Jus d'Ananas & Citron Vert",
    category: "boisson",
    price: 2500,
    desc: "Ananas frais mixé avec une touche acidulée de citron vert.",
    img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 23,
    name: "Cocktail Tropical Sans Alcool",
    category: "boisson",
    price: 3500,
    desc: "Mélange fruité d'ananas, fruit de la passion et orange avec glaçons.",
    img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 24,
    name: "Thé Glacé Citronnelle & Menthe",
    category: "boisson",
    price: 2000,
    desc: "Infusion fraîche et désaltérante parfumée à la citronnelle.",
    img: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 25,
    name: "Eau Minérale Fraîche",
    category: "boisson",
    price: 1000,
    desc: "Eau plate ou pétillante servie bien fraîche.",
    img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80"
  }
];

let cart = [];
let selectedCategory = "all";
let searchTerm = "";

const dishesGrid = document.getElementById("dishes-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search");
const cartBadge = document.getElementById("cart-badge");
const cartModal = document.getElementById("cart-modal");
const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.getElementById("close-cart");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout-btn");
const reservationForm = document.getElementById("reservation-form");
const resMessage = document.getElementById("res-message");
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const snackbar = document.getElementById("snackbar");

function formatFCFA(amount) {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}

function showSnackbar(text) {
  snackbar.textContent = text;
  snackbar.classList.add("show");
  setTimeout(() => snackbar.classList.remove("show"), 2200);
}

function renderDishes() {
  const list = dishes.filter((d) => {
    const matchCategory = selectedCategory === "all" || d.category === selectedCategory;
    const matchText =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      categoryLabels[d.category].toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchText;
  });

  if (list.length === 0) {
    dishesGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #6b625b;">Aucun élément ne correspond à votre recherche.</p>`;
    return;
  }

  dishesGrid.innerHTML = list
    .map(
      (dish) => `
      <article class="dish-card">
        <img src="${dish.img}" alt="${dish.name}" />
        <div class="dish-body">
          <span class="dish-cat-label">${categoryLabels[dish.category]}</span>
          <div class="dish-title-row">
            <h3>${dish.name}</h3>
            <span class="dish-price">${formatFCFA(dish.price)}</span>
          </div>
          <p class="dish-desc">${dish.desc}</p>
          <button class="add-dish-btn" onclick="addDish(${dish.id})">Ajouter au panier</button>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.dataset.cat;
    renderDishes();
  });
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value.trim();
  renderDishes();
});

function addDish(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const dish = dishes.find((d) => d.id === id);
    if (dish) cart.push({ ...dish, qty: 1 });
  }
  updateCart();
  showSnackbar("Ajouté au panier");
}

function updateQty(id, change) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cartBadge.textContent = count;

  if (cart.length === 0) {
    cartList.innerHTML = `<p style="text-align:center; color:#6b625b; padding: 18px 0;">Votre panier est vide.</p>`;
    cartTotal.textContent = formatFCFA(0);
    return;
  }

  cartList.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong><br />
          <small style="color:#6b625b;">${formatFCFA(item.price * item.qty)}</small>
        </div>
        <div class="qty-box">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = formatFCFA(total);
}

openCartBtn.addEventListener("click", () => cartModal.classList.add("open"));
closeCartBtn.addEventListener("click", () => cartModal.classList.remove("open"));
cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) cartModal.classList.remove("open");
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showSnackbar("Votre panier est vide");
    return;
  }
  showSnackbar(`Commande (${cartTotal.textContent}) enregistrée`);
  cart = [];
  updateCart();
  cartModal.classList.remove("open");
});

reservationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("client-name").value.trim();
  const phone = document.getElementById("client-phone").value.trim();
  const guests = document.getElementById("guests").value;
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;

  if (!name || !phone || !date || !time) {
    resMessage.style.color = "#b91c1c";
    resMessage.textContent = "Veuillez remplir tous les champs.";
    return;
  }

  resMessage.style.color = "#15803d";
  resMessage.textContent = `Merci ${name}, votre réservation pour ${guests} personne(s) le ${date} à ${time} est confirmée.`;
  reservationForm.reset();
});

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});

renderDishes();
updateCart();