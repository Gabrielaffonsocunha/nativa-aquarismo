const products = [
  { id: "flora", name: "Verde Essencial", line: "Nutrição vegetal", desc: "Alimento flutuante para espécies onívoras e herbívoras.", category: "superficie", tags: ["superficie", "vegetal"], price: 42.9, badge: "FÓRMULA VEGETAL", color: "#4d7951", mark: "✳" },
  { id: "tropical", name: "Tropical Diário", line: "Nutrição completa", desc: "Flocos leves para a alimentação diária de peixes tropicais.", category: "superficie", tags: ["superficie"], price: 36.9, badge: "MAIS ESCOLHIDO", color: "#57715a", mark: "≈" },
  { id: "fundo", name: "Fundo Natural", line: "Pastilhas de afundamento", desc: "Tabletes que chegam até os peixes que vivem no fundo.", category: "fundo", tags: ["fundo"], price: 39.9, badge: "AFUNDA RÁPIDO", color: "#665942", mark: "◉" },
  { id: "betta", name: "Betta Singular", line: "Granulado pequeno", desc: "Grãos delicados, no tamanho certo para o betta.", category: "betta", tags: ["betta", "superficie"], price: 31.9, badge: "FEITO PARA BETTAS", color: "#884f45", mark: "✦" }
];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const grid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const cart = new Map();
let activeFilter = "todos";
let searchTerm = "";
let toastTimeout;

function productCard(product) {
  return `<article class="product-card">
    <div class="product-art" style="--art1:${product.color}55;--art2:${product.color};--pack:${product.color}">
      <span class="product-badge">${product.badge}</span>
      <div class="pack" aria-label="Embalagem ilustrativa de ${product.name}">
        <span class="pack-top">NATIVA</span><span class="pack-icon" aria-hidden="true">${product.mark}</span>
        <span class="pack-name">${product.name.replace(" ", "<br>")}</span><span class="pack-sub">AQUARISMO CONSCIENTE</span>
      </div>
    </div>
    <div class="product-info"><span class="product-kicker">${product.line}</span><h3>${product.name}</h3><p>${product.desc}</p>
      <div class="product-purchase"><span class="product-price">${brl.format(product.price)}<small>embalagem demonstrativa</small></span><button class="add-button" data-add="${product.id}" aria-label="Adicionar ${product.name} à sacola">+</button></div>
    </div></article>`;
}

function renderProducts() {
  const sort = document.querySelector("#sort-products").value;
  let shown = products.filter(product => {
    const byCategory = activeFilter === "todos" || product.tags.includes(activeFilter);
    const haystack = `${product.name} ${product.line} ${product.desc} ${product.tags.join(" ")}`.toLocaleLowerCase("pt-BR");
    return byCategory && haystack.includes(searchTerm.toLocaleLowerCase("pt-BR"));
  });
  if (sort === "price-low") shown.sort((a, b) => a.price - b.price);
  if (sort === "price-high") shown.sort((a, b) => b.price - a.price);
  grid.innerHTML = shown.map(productCard).join("");
  emptyState.hidden = shown.length > 0;
  grid.hidden = shown.length === 0;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCart();
  showToast(`${products.find(product => product.id === id).name} adicionado à sacola`);
}

function changeQuantity(id, delta) {
  const next = (cart.get(id) || 0) + delta;
  if (next <= 0) cart.delete(id); else cart.set(id, next);
  updateCart();
}

function updateCart() {
  const quantity = [...cart.values()].reduce((sum, value) => sum + value, 0);
  const total = [...cart.entries()].reduce((sum, [id, count]) => sum + products.find(product => product.id === id).price * count, 0);
  document.querySelector("#bag-count").textContent = quantity;
  document.querySelector("#drawer-count").textContent = `(${quantity})`;
  document.querySelector("#cart-total").textContent = brl.format(total);
  const items = document.querySelector("#cart-items");
  if (!quantity) {
    items.innerHTML = `<div class="cart-empty"><span aria-hidden="true">✳</span><b>Sua sacola ainda está vazia.</b><p>Explore as fórmulas e escolha a que combina com seu aquário.</p></div>`;
    return;
  }
  items.innerHTML = [...cart.entries()].map(([id, count]) => {
    const product = products.find(item => item.id === id);
    return `<article class="cart-line"><div class="cart-thumb" style="background:linear-gradient(145deg,${product.color}99,${product.color})">${product.mark}</div><div><h3>${product.name}</h3><p>${brl.format(product.price)} cada</p><div class="quantity-controls"><button data-quantity="${id}" data-delta="-1" aria-label="Diminuir ${product.name}">−</button><span>${count}</span><button data-quantity="${id}" data-delta="1" aria-label="Aumentar ${product.name}">+</button><button class="remove-item" data-remove="${id}">remover</button></div></div><strong>${brl.format(product.price * count)}</strong></article>`;
  }).join("");
}

function setCartOpen(open) {
  document.querySelector("#cart-drawer").classList.toggle("open", open);
  document.querySelector("#cart-drawer").setAttribute("aria-hidden", String(!open));
  document.querySelector("#cart-backdrop").classList.toggle("open", open);
  document.body.classList.toggle("cart-open", open);
  if (open) document.querySelector("#close-cart").focus();
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});

document.querySelector(".filter-list").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderProducts();
});
document.querySelector("#sort-products").addEventListener("change", renderProducts);
document.querySelector("#clear-filter").addEventListener("click", () => {
  activeFilter = "todos"; searchTerm = "";
  document.querySelector("#site-search").value = "";
  document.querySelector('[data-filter="todos"]').click();
});

document.querySelector("#search-toggle").addEventListener("click", () => {
  const panel = document.querySelector("#search-panel");
  panel.classList.toggle("open");
  if (panel.classList.contains("open")) document.querySelector("#site-search").focus();
});
function applySearch() {
  searchTerm = document.querySelector("#site-search").value.trim();
  renderProducts();
  document.querySelector("#search-panel").classList.remove("open");
  document.querySelector("#produtos").scrollIntoView({ behavior: "smooth" });
}
document.querySelector("#run-search").addEventListener("click", applySearch);
document.querySelector("#site-search").addEventListener("keydown", event => { if (event.key === "Enter") applySearch(); });

document.querySelector("#open-cart").addEventListener("click", () => setCartOpen(true));
document.querySelector("#close-cart").addEventListener("click", () => setCartOpen(false));
document.querySelector("#cart-backdrop").addEventListener("click", () => setCartOpen(false));
document.querySelector("#cart-items").addEventListener("click", event => {
  const quantity = event.target.closest("[data-quantity]");
  const remove = event.target.closest("[data-remove]");
  if (quantity) changeQuantity(quantity.dataset.quantity, Number(quantity.dataset.delta));
  if (remove) { cart.delete(remove.dataset.remove); updateCart(); }
});
document.querySelector("#checkout-button").addEventListener("click", () => showToast("Demonstração: o pedido não será enviado."));
document.addEventListener("keydown", event => { if (event.key === "Escape") { setCartOpen(false); document.querySelector("#search-panel").classList.remove("open"); } });

document.querySelector("#menu-toggle").addEventListener("click", event => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.querySelector("#main-nav").classList.toggle("open", open);
});
document.querySelectorAll("#main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector("#main-nav").classList.remove("open");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
}));
document.querySelector("#newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Obrigado! A inscrição é demonstrativa.");
  event.currentTarget.reset();
});

renderProducts();
updateCart();
