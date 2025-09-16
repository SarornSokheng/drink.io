
  const drinkLink = document.getElementById("showDrink");
  const foodLink = document.getElementById("showFood");
  const beerLink = document.getElementById("showBeer");

  function hideAllMenus() {
    drinkMenu.style.display = "none";
    foodMenu.style.display = "none";
  }

  drinkLink.addEventListener("click", function (event) {
    event.preventDefault();
    hideAllMenus();
    drinkMenu.style.display = "block";
    drinkMenu.scrollIntoView({ behavior: "smooth" });
  });

  foodLink.addEventListener("click", function (event) {
    event.preventDefault();
    hideAllMenus();
    foodMenu.style.display = "block";
    foodMenu.scrollIntoView({ behavior: "smooth" });
  });
  
let cart = [];
let total = 0;

document.addEventListener("DOMContentLoaded", () => {
  let cart = [];
  let total = 0;

  const orderButtons = document.querySelectorAll(".order-btn");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const cartBtn = document.getElementById("cartBtn");
  const cartModal = document.getElementById("cartModal");
  const backBtn = document.getElementById("backBtn");
  const closeBtn = document.getElementById("closeBtn");

    // Show cart modal
  cartBtn.addEventListener("click", () => {
    cartModal.style.display = "block";
  });

  // Hide modal
  backBtn.addEventListener("click", () => {
    cartModal.style.display = "none";
  });
  closeBtn.addEventListener("click", () => {
    cartModal.style.display = "none";
  });


  function updateCart() {
    cartItems.innerHTML = "";
    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.style.display="flex";
      li.style.justifyContent = "space-between";
      li.style.alignItems = "center";
      li.style.marginBottom = "8px";
      li.style.marginBottom = "15px";
      li.innerHTML = `${item.name} - $${item.price.toFixed(2)}
        <button onclick="removeItem(${index})" style="margin-left:15px;margin-right:60px;border:none; color:red;"><i class="fa-solid fa-trash "></i></button>`;
      cartItems.appendChild(li);
    });
    
    cartTotal.innerText = total.toFixed(2);
    cartCount.style.display = cart.length > 0 ? "block" : "none";
    cartCount.innerText = cart.length;
  }

  // Remove item
  window.removeItem = function(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
  };

  orderButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = e.target.closest(".menu-card");
      const itemName = card.querySelector(".title").innerText;
      const itemPrice = parseFloat(card.querySelector("span").innerText.replace("$", ""));
      
      cart.push({ name: itemName, price: itemPrice });
      total += itemPrice;
      updateCart();

      alert(`${itemName} added to your cart 🛒`);
    });
  });

});

//search drink items
 document.getElementById("searchInput").addEventListener("keyup", function() {
    let value = this.value.toLowerCase().trim();
    let items = document.querySelectorAll(".menu-card");

    // Split into multiple words (by space)
    let searchWords = value.split(/\s+/);

    items.forEach(item => {
      let text = item.textContent.toLowerCase();

      // Check if ALL search words exist in the text
      let matches = searchWords.every(word => text.includes(word));

      if (matches) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  });


