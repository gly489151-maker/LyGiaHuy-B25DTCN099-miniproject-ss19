// ================= DATA =================
const products = [
  { id: 1, name: "Tai nghe Bluetooth TWS", price: 320000 },
  { id: 2, name: "Bàn phím cơ 87 phím", price: 790000 },
  { id: 3, name: "Chuột không dây", price: 450000 },
  { id: 4, name: "USB 64GB", price: 120000 },
  { id: 5, name: "Đế tản nhiệt laptop", price: 210000 },
  { id: 6, name: "Cáp Type-C", price: 80000 }
];

let cart = [];

// ================= UTIL =================
function formatVND(number) {
  return number.toLocaleString("vi-VN") + " VNĐ";
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem("cart"));
    cart = Array.isArray(data) ? data : [];
  } catch {
    cart = [];
    localStorage.removeItem("cart");
  }
}

// ================= CORE =================
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.productId === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      productId: id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  renderStats();
}

function updateQuantity(id, delta) {
  const item = cart.find(i => i.productId === id);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(i => i.productId !== id);
  }

  saveCart();
  renderCart();
  renderStats();
}

function removeFromCart(id) {
  if (!confirm("Xóa sản phẩm này?")) return;

  cart = cart.filter(i => i.productId !== id);

  saveCart();
  renderCart();
  renderStats();
}

function clearCart() {
  if (!confirm("Xóa toàn bộ giỏ hàng?")) return;

  cart = [];
  saveCart();
  renderCart();
  renderStats();
}

// ================= RENDER =================
function renderProducts() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${formatVND(p.price)}</p>
        <button onclick="addToCart(${p.id})">Thêm</button>
      </div>
    `;
    grid.appendChild(div);
  });
}

function renderCart() {
  const tbody = document.getElementById("cart-tbody");
  const empty = document.getElementById("cart-empty");

  tbody.innerHTML = "";

  if (cart.length === 0) {
    empty.classList.remove("hidden");
    return;
  } else {
    empty.classList.add("hidden");
  }

  cart.forEach(item => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.name}</td>
      <td class="right">${formatVND(item.price)}</td>
      <td class="center">
        <button onclick="updateQuantity(${item.productId}, -1)">-</button>
        ${item.quantity}
        <button onclick="updateQuantity(${item.productId}, 1)">+</button>
      </td>
      <td class="right">${formatVND(item.price * item.quantity)}</td>
      <td class="center">
        <button onclick="removeFromCart(${item.productId})">Xóa</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function renderStats() {
  const totalLines = cart.length;
  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  document.getElementById("stat-lines").innerText = totalLines;
  document.getElementById("stat-qty").innerText = totalQty;
  document.getElementById("stat-total").innerText = formatVND(totalPrice);

  document.getElementById("cart-lines-badge").innerText = totalLines + " dòng";
  document.getElementById("cart-qty-badge").innerText = totalQty + " món";
}

// ================= INIT =================
document.getElementById("clear-cart-btn").onclick = clearCart;

loadCart();
renderProducts();
renderCart();
renderStats();