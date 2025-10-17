document.addEventListener("DOMContentLoaded", function () {
  const cartSidebar = document.querySelector(".cart-sidebar");
  const cartBackdrop = document.querySelector(".cart-backdrop");
  const cartIcon = document.querySelector("#cartIcon");
  const closeCartBtn = document.querySelector(".close-cart");
  const cartItemsContainer = document.querySelector(".cart-items");
  const subtotalEl = document.querySelector("#subtotal");
  const continueBtn = document.querySelector(".continue-shopping");

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  function openCart() {
    cartSidebar.classList.add("active");
    cartBackdrop.classList.add("active");
    updateCart();
  }

  function closeCart() {
    cartSidebar.classList.remove("active");
    cartBackdrop.classList.remove("active");
  }

  function updateCart() {
    cartItemsContainer.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<div class="empty-cart">Seu carrinho está vazio. Adicione alguns livros para começar!</div>';
      subtotalEl.textContent = `R$ 0,00`;
      document.querySelector("#whatsappButton").href = "#";
      localStorage.setItem('cart', JSON.stringify(cart));
      return;
    }

    cart.forEach((item, index) => {
      const itemEl = document.createElement("div");
      itemEl.classList.add("cart-item");
      itemEl.style.animationDelay = `${(index + 1) * 0.1}s`;

      itemEl.innerHTML = `
        <img src="${item.img}" alt="${item.title}" />
        <div class="cart-item-info">
          <strong>${item.title}</strong>
          <div class="cart-item-quantity">
            <button class="quantity-btn" data-index="${index}" data-action="decrease">-</button>
            <span class="quantity-span">${item.quantity}</span>
            <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>
          </div>
          <div class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</div>
        </div>
        <button class="cart-item-remove" data-index="${index}">🗑️</button>
      `;

      cartItemsContainer.appendChild(itemEl);
      subtotal += item.price * item.quantity;
    });

    subtotalEl.textContent = `R$ ${subtotal.toFixed(2)}`;

    // Update WhatsApp button
    if (cart.length > 0) {
      let message = "Olá! Gostaria de finalizar minha compra:\n\n";
      cart.forEach(item => {
        message += `${item.title} - ${item.quantity}x - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
      });
      message += `\nTotal: R$ ${subtotal.toFixed(2)}`;
      const phone = "5511999999999"; // Placeholder - replace with actual number
      document.querySelector("#whatsappButton").href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    } else {
      document.querySelector("#whatsappButton").href = "#";
    }

    attachRemoveEvents();
    attachQuantityEvents();
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  function attachRemoveEvents() {
    const removeButtons = document.querySelectorAll(".cart-item-remove");
    removeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        if (confirm(`Tem certeza que deseja remover ${cart[index].title}?`)) {
          cart.splice(index, 1);
          updateCart();
        }
      });
    });
  }

  function attachQuantityEvents() {
    const quantityButtons = document.querySelectorAll(".quantity-btn");
    quantityButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        const action = btn.dataset.action;
        if (action === "increase") {
          cart[index].quantity += 1;
        } else if (action === "decrease" && cart[index].quantity > 1) {
          cart[index].quantity -= 1;
        }
        updateCart();
      });
    });
  }

  // ⬇ Detecta e adiciona item ao carrinho para ambas as páginas (principal e detalhes.html)
  document.body.addEventListener("click", function (e) {
    if (e.target.classList.contains("buy-button")) {
      const button = e.target;
      let title, img, priceText, quantity;

      // Tenta encontrar estrutura padrão (usada na página principal)
      const bookEl = button.closest(".book");

      if (bookEl) {
        // Página principal
        title = bookEl.querySelector(".book-title").textContent.trim();
        img = bookEl.querySelector("img").src;
        priceText = bookEl.querySelector(".book-price").textContent.trim();
        const quantityInput = bookEl.querySelector(".quantity-input");
        quantity = parseInt(quantityInput.value, 10) || 1;
      } else {
        // Página detalhes.html
        title = document.querySelector(".product-title")?.textContent.trim();
        img = document.querySelector(".product-image")?.src;
        priceText = document.querySelector(".book-price")?.textContent.trim();
        const quantityInput = document.querySelector(".quantity-input");
        quantity = parseInt(quantityInput?.value, 10) || 1;
      }

      if (!title || !img || !priceText) return;

      const price = parseFloat(priceText.replace("R$", "").replace(",", "."));

      const existingItem = cart.find((item) => item.title === title && item.img === img);

      if (existingItem) {
        existingItem.quantity = quantity;
      } else {
        cart.push({ title, img, price, quantity });
      }

      openCart();
    }
  });

  // Eventos para fechar o carrinho
  closeCartBtn?.addEventListener("click", closeCart);
  continueBtn?.addEventListener("click", closeCart);
  cartBackdrop?.addEventListener("click", closeCart);

  // Evento para abrir o carrinho via ícone
  cartIcon?.addEventListener("click", (e) => {
    e.preventDefault();
    openCart();
  });
});
