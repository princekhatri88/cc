// Shared layout, navigation, active states, and small UI helpers

const PAGES = [
  { href: 'index.html', label: 'Home' },
  { href: 'explore.html', label: 'Explore' },
  { href: 'cart.html', label: 'Cart' },
  { href: 'payment.html', label: 'Payment' },
  { href: 'about.html', label: 'About' },
  { href: 'contact.html', label: 'Contact' },
  { href: 'dashboard.html', label: 'Dashboard' },

];

function getCurrentPage() {
  const parts = window.location.pathname.split('/');
  return parts[parts.length - 1] || 'index.html';
}

function createHeader() {
  const current = getCurrentPage();
  const navLinks = PAGES.map(page => {
    const isActive = current === '' && page.href === 'index.html' ? true : current === page.href;
    return `<li><a class="nav__link ${isActive ? 'active' : ''}" href="${page.href}">${page.label}</a></li>`;
  }).join('');

  return `
    <div class="nav container">
      <a class="logo" href="index.html">Food<span>Cart</span></a>
      <button class="nav__toggle" aria-label="Toggle navigation">☰</button>
      <ul class="nav__links">${navLinks}</ul>
    </div>
  `;
}

function createFooter() {
  const links = PAGES.map(page => `<a href="${page.href}">${page.label}</a>`).join(' • ');
  return `
    <div class="container footer__inner">
      <div class="footer__brand">Food<span>Cart</span></div>
      <div class="footer__links">${links}</div>
      <div class="footer__social">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" class="social">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" class="social">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </a>
        <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter X" class="social">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </a>
      </div>
      <div class="footer__copy">© <span id="year"></span> FoodCart. All rights reserved.</div>
    </div>
  `;
}

function injectLayout() {
  const header = document.getElementById('header');
  const footer = document.getElementById('footer');
  if (header) header.innerHTML = createHeader();
  if (footer) footer.innerHTML = createFooter();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  // Floating Auth button on all pages except auth
  const current = getCurrentPage();
  if (current !== 'auth.html') {
    let authBtn = document.querySelector('.floating-auth');
    if (!authBtn) {
      authBtn = document.createElement('a');
      authBtn.className = 'floating-auth btn';
      authBtn.href = 'auth.html';
      authBtn.textContent = 'Login';
      document.body.appendChild(authBtn);
    }
  }
}

// Smooth scroll for internal anchors
function enableSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// Simple fade-in on scroll
function enableFadeIns() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade').forEach((el, idx) => {
    if (!el.getAttribute('data-delay')) el.setAttribute('data-delay', String((idx % 5) * 100));
    observer.observe(el);
  });
}

// Cart badge update from localStorage
function updateCartBadge() {
  try {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const cartLink = Array.from(document.querySelectorAll('.nav__link'))
      .find(a => a.getAttribute('href') === 'cart.html');
    if (cartLink) {
      let badge = cartLink.querySelector('.badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'badge';
        cartLink.appendChild(badge);
      }
      badge.textContent = String(count);
    }
  } catch (e) {
    // ignore
  }
}

// Global handler for Add to Cart buttons
function wireAddToCartButtons() {
  document.body.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest('[data-add-to-cart]');
    if (!btn) return;
    const card = btn.closest('[data-product]');
    if (!card) return;
    const id = card.getAttribute('data-id');
    const name = card.getAttribute('data-name');
    const price = parseFloat(card.getAttribute('data-price') || '0');
    const image = card.getAttribute('data-image') || '';
    window.CartAPI.add({ id, name, price, image, quantity: 1 });
    updateCartBadge();
    if (window.toast) window.toast('Added to cart', 'success');
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 800);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  injectLayout();
  enableSmoothScroll();
  enableFadeIns();
  updateCartBadge();
  wireAddToCartButtons();
  // testimonials slider
  const track = document.getElementById('t-track');
  if (track) {
    let index = 0;
    const slides = track.children.length;
    const prev = document.getElementById('prev');
    const next = document.getElementById('next');
    function update(){ track.style.transform = `translateX(-${index * 100}%)`; }
    if (prev) prev.addEventListener('click', () => { index = (index - 1 + slides) % slides; update(); });
    if (next) next.addEventListener('click', () => { index = (index + 1) % slides; update(); });
    setInterval(() => { index = (index + 1) % slides; update(); }, 4000);
  }
});

// Toast notifications
(() => {
  function ensureToastContainer() {
    let c = document.querySelector('.toast-container');
    if (!c) {
      c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
    }
    return c;
  }
  window.toast = function(message, type = 'success', timeout = 2200) {
    const container = ensureToastContainer();
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = message;
    container.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity .2s ease, transform .2s ease';
      t.style.opacity = '0';
      t.style.transform = 'translateY(10px)';
      setTimeout(() => t.remove(), 220);
    }, timeout);
  };
})();


