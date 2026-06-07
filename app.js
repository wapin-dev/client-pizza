// ==========================================================================
// PIZZAS DATASETS
// ==========================================================================
const PIZZAS = [
  {
    "id": 1,
    "name": "Lorraine",
    "ingredients": "tomate, jambon, champignons, mozzarella",
    "price": "9.50 €",
    "price_val": 9.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/1-lorraine.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 2,
    "name": "Diavola",
    "ingredients": "Crème maison de paprika piquant aop, chorizo, poivrons, oignons rose de Bretagne, roquette, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/2-diavola.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 3,
    "name": "Curry",
    "ingredients": "Crème de curry maison, poulet, oignons rose de Bretagne, bacon, roquette, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/3-curry.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 4,
    "name": "Parrain",
    "ingredients": "tomate, jambon, oeuf, champignons, crème, mozzarella",
    "price": "10.00 €",
    "price_val": 10.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/4-parrain.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 5,
    "name": "Al Capone",
    "ingredients": "tomate, jambon, chorizo, oignons, champignons, mozzarella",
    "price": "11.00 €",
    "price_val": 11.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/5-alcapone.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 6,
    "name": "Marguerite",
    "ingredients": "tomate, olives, mozzarella",
    "price": "9.00 €",
    "price_val": 9.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/6-marguerite.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 7,
    "name": "Roma",
    "ingredients": "tomate, jambon, lardons, oignons, crème, mozzarella",
    "price": "10.00 €",
    "price_val": 10.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/7-roma.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 8,
    "name": "Diablo",
    "ingredients": "tomate, chorizo, anchois, oignons, poivrons, olives, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/8-diablo.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 9,
    "name": "Vesuve",
    "ingredients": "tomate, chorizo, oeuf, poivrons, crème, mozzarella",
    "price": "10.50 €",
    "price_val": 10.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/9-vesuve.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 10,
    "name": "Thon",
    "ingredients": "tomate, thon, artichauts, ail, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/10-thon.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 11,
    "name": "Arizona",
    "ingredients": "tomate, lardons, oeuf, champignons, crème, mozzarella",
    "price": "10.00 €",
    "price_val": 10.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/4-parrain.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 12,
    "name": "Végétarienne",
    "ingredients": "tomate, champignons, oignons, poivrons, artichauts, olives",
    "price": "10.50 €",
    "price_val": 10.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/12-vegetarienne.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 13,
    "name": "Texas",
    "ingredients": "tomate, jambon, lardons, chorizo, oignons, poivrons, champignons, mozzarella",
    "price": "13.50 €",
    "price_val": 13.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/13-texas.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 14,
    "name": "Fruits de mer",
    "ingredients": "tomate, cocktail de fruits de mer, beurre d'escargot, mozzarella",
    "price": "14.90 €",
    "price_val": 14.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/14-fruitde-mer.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 15,
    "name": "Italienne",
    "ingredients": "tomate, jambon cru, parmesan, pesto, tomates confites, roquette, mozzarella",
    "price": "13.90 €",
    "price_val": 13.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/15-italienne.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 16,
    "name": "Far West",
    "ingredients": "tomate, oeuf, poivrons, boeuf haché, sauce barbecue, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/16-farwest-1.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 17,
    "name": "Chicken",
    "ingredients": "tomate, poulet, chorizo, oignons, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/17-chicken.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 18,
    "name": "Kebab",
    "ingredients": "tomate, kebab, oignons, poivrons, sauce blanche, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/18-kebab.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 19,
    "name": "Buffalo",
    "ingredients": "tomate, chorizo, boeuf, poulet, oignons, mozzarella",
    "price": "14.90 €",
    "price_val": 14.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/16-farwest.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 20,
    "name": "Al Pacino",
    "ingredients": "tomate, jambon, lardon, chorizo, mozzarella",
    "price": "12.00 €",
    "price_val": 12.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/20-alpacino-1.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 21,
    "name": "Cactus",
    "ingredients": "tomate, jambon, chorizo, mozzarella",
    "price": "10.50 €",
    "price_val": 10.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/21-cactus-1.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 22,
    "name": "4 Saisons",
    "ingredients": "tomate, jambon, câpres, artichauts, champignons, mozzarella",
    "price": "10.00 €",
    "price_val": 10.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/22-4saisons.jpeg",
    "category": "Base Tomate"
  },
  {
    "id": 23,
    "name": "Hawai",
    "ingredients": "tomate, jambon, ananas, mozzarella",
    "price": "10.50 €",
    "price_val": 10.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/22-bis-hawai.jpeg",
    "category": "Base Tomate"
  },
  
  // Cream Bases
  {
    "id": 24,
    "name": "4 Fromages",
    "ingredients": "crème, bleu, reblochon, chèvre, mozzarella",
    "price": "13.90 €",
    "price_val": 13.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/23-4fromage.jpeg",
    "category": "Base Crème"
  },
  {
    "id": 25,
    "name": "Chèvre",
    "ingredients": "crème, jambon, chèvre, mozzarella",
    "price": "12.50 €",
    "price_val": 12.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/24-chevre.jpeg",
    "category": "Base Crème"
  },
  {
    "id": 26,
    "name": "Flamme",
    "ingredients": "crème, lardons, oignons",
    "price": "9.50 €",
    "price_val": 9.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/25-flamme.jpeg",
    "category": "Base Crème"
  },
  {
    "id": 27,
    "name": "Forestière",
    "ingredients": "crème, jambon, lardons, oignons, champignons, mozzarella",
    "price": "11.90 €",
    "price_val": 11.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/26-forestiere-2.jpeg",
    "category": "Base Crème"
  },
  {
    "id": 28,
    "name": "Savoyarde",
    "ingredients": "crème, lardons, oignons, pommes de terre, reblochon, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/27-savoyarde.jpeg",
    "category": "Base Crème"
  },
  {
    "id": 29,
    "name": "Saumon",
    "ingredients": "crème, saumon, oignons, câpres, mozzarella",
    "price": "14.90 €",
    "price_val": 14.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/28-saumon.jpeg",
    "category": "Base Crème"
  },
  {
    "id": 30,
    "name": "CBO",
    "ingredients": "crème, chicken, bacon, oignons, sauce barbecue, mozzarella",
    "price": "12.90 €",
    "price_val": 12.9,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2026/05/29-cbo.jpeg",
    "category": "Base Crème"
  },
  
  // Drinks / Boissons
  {
    "id": 101,
    "name": "Coca-Cola 33cL",
    "ingredients": "Canette 33cL fraîche",
    "price": "2.50 €",
    "price_val": 2.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 102,
    "name": "Fanta 33cL",
    "ingredients": "Canette 33cL fraîche",
    "price": "2.50 €",
    "price_val": 2.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 103,
    "name": "Cherry Coke 33cL",
    "ingredients": "Canette 33cL fraîche",
    "price": "2.50 €",
    "price_val": 2.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 104,
    "name": "Coca Zéro 33cL",
    "ingredients": "Canette 33cL fraîche",
    "price": "2.50 €",
    "price_val": 2.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 105,
    "name": "Ice Tea 33cL",
    "ingredients": "Canette 33cL fraîche",
    "price": "2.50 €",
    "price_val": 2.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 106,
    "name": "Eau Minerale 50cL",
    "ingredients": "Bouteille fraîche",
    "price": "2.50 €",
    "price_val": 2.5,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 107,
    "name": "Coca-Cola 1.5L",
    "ingredients": "Grande bouteille",
    "price": "4.00 €",
    "price_val": 4.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 108,
    "name": "Lambrusco Rouge 75cL",
    "ingredients": "Bouteille 75cL - Vin pétillant Italien",
    "price": "10.00 €",
    "price_val": 10.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  },
  {
    "id": 109,
    "name": "Lambrusco Rosé 75cL",
    "ingredients": "Bouteille 75cL - Vin pétillant Italien",
    "price": "10.00 €",
    "price_val": 10.0,
    "image": "https://www.lorrainepizza.com/wp-content/uploads/2024/02/middle-eastern-restaurant-img-19.png",
    "category": "Boissons"
  }
];

// ==========================================================================
// STATE MANAGEMENT
// ==========================================================================
let cart = [];
let currentCategory = 'all';
let searchQuery = '';

// ==========================================================================
// REAL-TIME TIMEZONE SCHEDULE CHECKER
// ==========================================================================
function updatePizzeriaStatus() {
  const statusIndicatorDot = document.getElementById('status-dot');
  const statusIndicatorText = document.getElementById('status-text');
  
  if (!statusIndicatorDot || !statusIndicatorText) return;

  // Lorraine Pizza schedule (Ban-Saint-Martin, France timezone: Europe/Paris)
  // Closed on Monday (Lundi)
  // Tuesday - Friday: 11h30 - 13h30 & 18h00 - 21h30
  // Saturday - Sunday: 18h00 - 21h30
  
  try {
    // Get time in Paris
    const options = { timeZone: 'Europe/Paris', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'long' };
    const formatter = new Intl.DateTimeFormat('fr-FR', options);
    const parts = formatter.formatToParts(new Date());
    
    let weekday = '';
    let hour = 0;
    let minute = 0;
    
    parts.forEach(p => {
      if (p.type === 'weekday') weekday = p.value.toLowerCase();
      if (p.type === 'hour') hour = parseInt(p.value, 10);
      if (p.type === 'minute') minute = parseInt(p.value, 10);
    });

    const timeFloat = hour + (minute / 60);
    let isOpen = false;
    let nextOpeningInfo = '';

    if (weekday === 'lundi') {
      isOpen = false;
      nextOpeningInfo = "Ouvre Mardi à 11h30";
    } else if (['mardi', 'mercredi', 'jeudi', 'vendredi'].includes(weekday)) {
      // Lunch: 11h30 - 13h30
      // Dinner: 18h00 - 21h30
      const isLunch = (timeFloat >= 11.5 && timeFloat <= 13.5);
      const isDinner = (timeFloat >= 18.0 && timeFloat <= 21.5);
      
      if (isLunch || isDinner) {
        isOpen = true;
      } else {
        isOpen = false;
        if (timeFloat < 11.5) {
          nextOpeningInfo = "Ouvre à 11h30";
        } else if (timeFloat < 18.0) {
          nextOpeningInfo = "Ouvre à 18h00";
        } else {
          nextOpeningInfo = "Ouvre Demain à 11h30";
        }
      }
    } else if (['samedi', 'dimanche'].includes(weekday)) {
      // Dinner only: 18h00 - 21h30
      if (timeFloat >= 18.0 && timeFloat <= 21.5) {
        isOpen = true;
      } else {
        isOpen = false;
        if (timeFloat < 18.0) {
          nextOpeningInfo = "Ouvre à 18h00";
        } else {
          nextOpeningInfo = weekday === 'dimanche' ? "Ouvre Mardi à 11h30" : "Ouvre Demain à 18h00";
        }
      }
    }

    if (isOpen) {
      statusIndicatorDot.className = 'status-dot open';
      statusIndicatorText.innerHTML = 'Actuellement <strong>Ouvert</strong> • Commande en cours';
    } else {
      statusIndicatorDot.className = 'status-dot closed';
      statusIndicatorText.innerHTML = `Actuellement <strong>Fermé</strong> • ${nextOpeningInfo}`;
    }
  } catch (e) {
    // Fallback if Date formatting crashes
    console.error("Failed to parse time:", e);
    statusIndicatorDot.className = 'status-dot open';
    statusIndicatorText.innerHTML = '<strong>Ouvert</strong> au feu de bois !';
  }
}

// ==========================================================================
// RENDER PIZZA CARDS
// ==========================================================================
function renderMenu() {
  const menuGrid = document.getElementById('menu-grid');
  const emptyState = document.getElementById('menu-empty');
  
  if (!menuGrid) return;
  
  // Filter pizzas
  const filtered = PIZZAS.filter(pizza => {
    // Category match
    let categoryMatch = false;
    if (currentCategory === 'all') {
      categoryMatch = true;
    } else if (currentCategory === 'tomato' && pizza.category === 'Base Tomate') {
      categoryMatch = true;
    } else if (currentCategory === 'cream' && pizza.category === 'Base Crème') {
      categoryMatch = true;
    } else if (currentCategory === 'drinks' && pizza.category === 'Boissons') {
      categoryMatch = true;
    }
    
    // Search match
    const cleanSearch = searchQuery.toLowerCase().trim();
    const nameMatch = pizza.name.toLowerCase().includes(cleanSearch);
    const ingMatch = pizza.ingredients.toLowerCase().includes(cleanSearch);
    const searchMatch = cleanSearch === '' || nameMatch || ingMatch;
    
    return categoryMatch && searchMatch;
  });
  
  // Render
  if (filtered.length === 0) {
    menuGrid.innerHTML = '';
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    menuGrid.innerHTML = filtered.map(pizza => {
      const isDrink = pizza.category === 'Boissons';
      const badgeText = isDrink ? "Frais" : pizza.category;
      
      return `
        <article class="pizza-card" data-id="${pizza.id}">
          <div class="pizza-card-img-wrapper">
            <img class="pizza-card-img" src="${pizza.image}" alt="${pizza.name}" loading="lazy">
            <span class="pizza-badge">${badgeText}</span>
          </div>
          <div class="pizza-card-content">
            <div class="pizza-card-title-row">
              <h3 class="pizza-card-title">${pizza.name}</h3>
              <span class="pizza-card-price">${pizza.price}</span>
            </div>
            <p class="pizza-card-ingredients">${pizza.ingredients}</p>
            <button class="pizza-card-action btn-add-to-cart" data-id="${pizza.id}">
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              Ajouter
            </button>
          </div>
        </article>
      `;
    }).join('');
    
    // Attach event listeners to new buttons
    document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        addToCart(id);
      });
    });
  }
}

// ==========================================================================
// CART FUNCTIONALITY
// ==========================================================================
function updateCartUI() {
  const listEl = document.getElementById('cart-items-list');
  const countBadges = document.querySelectorAll('.cart-count-badge');
  const totalPriceEl = document.getElementById('cart-total-price');
  
  if (!listEl) return;
  
  // Total quantity
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  countBadges.forEach(b => {
    b.textContent = totalQty;
    b.style.display = totalQty > 0 ? 'flex' : 'none';
  });
  
  // Render list
  if (cart.length === 0) {
    listEl.innerHTML = `
      <div class="cart-empty-message">
        <div class="cart-empty-icon">🍕</div>
        <p>Votre panier est vide.</p>
        <p style="font-size:0.85rem;margin-top:8px;">Sélectionnez de délicieuses pizzas pour composer votre commande.</p>
      </div>
    `;
  } else {
    listEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${(item.price_val * item.qty).toFixed(2)} €</div>
        </div>
        <div class="cart-item-controls">
          <button class="cart-item-btn btn-cart-dec" data-id="${item.id}">-</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="cart-item-btn btn-cart-inc" data-id="${item.id}">+</button>
        </div>
        <button class="cart-item-remove-btn btn-cart-remove" data-id="${item.id}">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        </button>
      </div>
    `).join('');
    
    // Attach events
    document.querySelectorAll('.btn-cart-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        changeQty(id, 1);
      });
    });
    
    document.querySelectorAll('.btn-cart-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        changeQty(id, -1);
      });
    });
    
    document.querySelectorAll('.btn-cart-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'), 10);
        removeFromCart(id);
      });
    });
  }
  
  // Total price
  const totalPrice = cart.reduce((sum, item) => sum + (item.price_val * item.qty), 0);
  totalPriceEl.textContent = `${totalPrice.toFixed(2)} €`;
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const pizza = PIZZAS.find(p => p.id === id);
    if (pizza) {
      cart.push({ ...pizza, qty: 1 });
    }
  }
  updateCartUI();
  
  // Auto open cart drawer when item added
  toggleCartDrawer(true);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id);
    } else {
      updateCartUI();
    }
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-drawer-backdrop');
  
  if (!drawer || !backdrop) return;
  
  if (open) {
    drawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent page scroll
  } else {
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function toggleMobileNavDrawer(open) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  
  if (!drawer || !backdrop) return;
  
  if (open) {
    drawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  } else {
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ==========================================================================
// TESTIMONIALS SLIDER
// ==========================================================================
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.slider-dot');

function showSlide(index) {
  const container = document.getElementById('testimonial-container');
  if (!container || slides.length === 0) return;
  
  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;
  
  container.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Update dots
  dots.forEach((dot, idx) => {
    dot.className = idx === currentSlide ? 'slider-dot active' : 'slider-dot';
  });
}

function autoRotateSlides() {
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 6000);
}

// ==========================================================================
// EVENT LISTENERS & INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Opening status check
  updatePizzeriaStatus();
  setInterval(updatePizzeriaStatus, 30000); // Check every 30 seconds
  
  // Initial menu render
  renderMenu();
  updateCartUI();
  
  // Category tabs handler
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderMenu();
    });
  });
  
  // Search box handler
  const searchInput = document.getElementById('menu-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }
  
  // Cart drawer triggers
  const cartTriggers = document.querySelectorAll('.btn-open-cart');
  cartTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => toggleCartDrawer(true));
  });
  
  const cartCloseTrigger = document.getElementById('cart-close-btn');
  if (cartCloseTrigger) {
    cartCloseTrigger.addEventListener('click', () => toggleCartDrawer(false));
  }
  
  const cartBackdrop = document.getElementById('cart-drawer-backdrop');
  if (cartBackdrop) {
    cartBackdrop.addEventListener('click', () => toggleCartDrawer(false));
  }
  
  // Header scroll class
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('shrunk');
    } else {
      header.classList.remove('shrunk');
    }
  });
  
  // Testimonials slide dots click
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
    });
  });
  
  // Start testimonials auto rotation
  autoRotateSlides();
  
  // Quick Add special of the month (Diavola)
  const btnSpecialAdd = document.getElementById('btn-add-special');
  if (btnSpecialAdd) {
    btnSpecialAdd.addEventListener('click', () => {
      // Diavola ID is 2
      addToCart(2);
    });
  }

  // Mobile navigation drawer toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => toggleMobileNavDrawer(true));
  }

  const mobileClose = document.getElementById('mobile-nav-close');
  if (mobileClose) {
    mobileClose.addEventListener('click', () => toggleMobileNavDrawer(false));
  }

  const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => toggleMobileNavDrawer(false));
  }

  // Close mobile drawer when clicking a link
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileNavDrawer(false));
  });
});
