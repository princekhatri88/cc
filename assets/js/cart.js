// Cart API backed by localStorage

const CART_KEY = 'cart';

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function findIndex(cart, id) {
  return cart.findIndex(item => item.id === id);
}

window.CartAPI = {
  add(product) {
    const cart = readCart();
    const idx = findIndex(cart, product.id);
    if (idx >= 0) {
      cart[idx].quantity = (cart[idx].quantity || 1) + (product.quantity || 1);
    } else {
      cart.push({ ...product, quantity: product.quantity || 1 });
    }
    writeCart(cart);
  },
  remove(id) {
    const cart = readCart().filter(item => item.id !== id);
    writeCart(cart);
  },
  updateQuantity(id, quantity) {
    const cart = readCart();
    const idx = findIndex(cart, id);
    if (idx >= 0) {
      cart[idx].quantity = Math.max(1, quantity);
      writeCart(cart);
    }
  },
  clear() {
    writeCart([]);
  },
  list() {
    return readCart();
  },
  total() {
    return readCart().reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  }
};

// Cart page rendering
function formatCurrency(value) {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value);
  } catch {
    return `₹${value.toFixed(2)}`;
  }
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!container || !totalEl) return;
  const items = window.CartAPI.list();
  if (items.length === 0) {
    container.innerHTML = '<div class="empty">Your cart is empty.</div>';
  } else {
    container.innerHTML = items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__price">${formatCurrency(item.price)}</div>
          <div class="cart-item__qty">
            <button class="qty-btn" data-dec>-</button>
            <input class="qty-input" type="number" min="1" value="${item.quantity || 1}" />
            <button class="qty-btn" data-inc>+</button>
          </div>
          <button class="remove" data-remove>Remove</button>
        </div>
      </div>
    `).join('');
  }
  totalEl.textContent = formatCurrency(window.CartAPI.total());
}

function wireCartControls() {
  const container = document.getElementById('cart-items');
  if (!container) return;
  container.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const itemEl = target.closest('.cart-item');
    if (!itemEl) return;
    const id = itemEl.getAttribute('data-id');
    if (target.matches('[data-inc]')) {
      const input = itemEl.querySelector('.qty-input');
      const value = Math.max(1, parseInt(input.value || '1', 10) + 1);
      input.value = String(value);
      window.CartAPI.updateQuantity(id, value);
      renderCart();
    } else if (target.matches('[data-dec]')) {
      const input = itemEl.querySelector('.qty-input');
      const value = Math.max(1, parseInt(input.value || '1', 10) - 1);
      input.value = String(value);
      window.CartAPI.updateQuantity(id, value);
      renderCart();
    } else if (target.matches('[data-remove]')) {
      window.CartAPI.remove(id);
      if (window.toast) window.toast('Removed from cart', 'error');
      renderCart();
    }
  });

  container.addEventListener('change', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement) || !target.classList.contains('qty-input')) return;
    const itemEl = target.closest('.cart-item');
    if (!itemEl) return;
    const id = itemEl.getAttribute('data-id');
    const value = Math.max(1, parseInt(target.value || '1', 10));
    target.value = String(value);
    window.CartAPI.updateQuantity(id, value);
    renderCart();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  if (document.body.classList.contains('cart-page')) {
    renderCart();
    wireCartControls();
  }
});


