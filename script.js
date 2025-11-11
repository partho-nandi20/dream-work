// WhatsApp redirect
document.getElementById("shopNowBtn").addEventListener("click", () => {
  window.open("https://wa.me/8801953343909?text=Hi!%20I%20want%20to%20order%20a%20bracelet%20from%20Dream%20Work.", "_blank");
});

// Modal control
const addBtn = document.getElementById("addProductBtn");
const modal = document.getElementById("addProductModal");
const saveProduct = document.getElementById("saveProduct");

addBtn.onclick = () => modal.classList.add("open");
modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };

// Add product dynamically
saveProduct.addEventListener("click", () => {
  const name = document.getElementById("pname").value.trim();
  const price = document.getElementById("pprice").value.trim();
  const img = document.getElementById("pimg").value.trim();

  if (!name || !price || !img) return alert("Please fill all fields");

  const grid = document.getElementById("productGrid");
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="img-wrap"><img src="${img}" alt="${name}"></div>
    <div class="meta">
      <div class="title">${name}</div>
      <div class="price">$${price}</div>
    </div>
    <p class="tag">Handcrafted design from Dream Work.</p>
    <div class="actions">
      <button class="small">🛒 Add to Cart</button>
      <button class="small">❤️ Wishlist</button>
    </div>
  `;
  grid.appendChild(card);
  modal.classList.remove("open");
  confetti();
});
