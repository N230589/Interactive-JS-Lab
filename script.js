// CAMPUS CRAVINGS - WT LAB TASK 03


// 1. VARIABLES AND SCOPE

const canteenName = "Campus Cravings";
const gstRate = 0.05;

let cart = [];

var welcomeMessage = "Welcome to Campus Cravings!";


// FOOD ITEMS

const foods = [

  {
    id: 1,
    name: "Veg Fried Rice",
    price: 80,
    category: "Meals",
    image: "assets/vedge_fririce.jpg"
  },

  {
    id: 2,
    name: "Chicken Biryani",
    price: 150,
    category: "Meals",
    image: "assets/chicken_biryani.jpg"
  },

  {
    id: 3,
    name: "Masala Dosa",
    price: 60,
    category: "Meals",
    image: "assets/masala_dosa.jpg"
  },

  {
    id: 4,
    name: "Veg Sandwich",
    price: 50,
    category: "Snacks",
    image: "assets/veg_sandwitch.jpg"
  },

  {
    id: 5,
    name: "Fresh Juice",
    price: 40,
    category: "Drinks",
    image: "assets/fresh_juice.jpg"
  },

  {
    id: 6,
    name: "Paneer Biryani",
    price: 130,
    category: "Meals",
    image: "assets/panner_biryani.jpg"
  },

  {
    id: 7,
    name: "Veg Meals",
    price: 100,
    category: "Meals",
    image: "assets/veg_meals.jpg"
  },

  {
    id: 8,
    name: "Noodles",
    price: 90,
    category: "Meals",
    image: "assets/noodles.jpg"
  },

  {
    id: 9,
    name: "Idli Sambar",
    price: 40,
    category: "Meals",
    image: "assets/idly_samber.jpg"
  },

  {
    id: 10,
    name: "French Fries",
    price: 60,
    category: "Snacks",
    image: "assets/french_fies.jpg"
  },

  {
    id: 11,
    name: "Samosa",
    price: 20,
    category: "Snacks",
    image: "assets/samosa.jpg"
  },

  {
    id: 12,
    name: "Cheese Burger",
    price: 90,
    category: "Snacks",
    image: "assets/chese_burgger.jpg"
  },

  {
    id: 13,
    name: "Veg Momos",
    price: 70,
    category: "Snacks",
    image: "assets/veg_momos.jpg"
  },

  {
    id: 14,
    name: "Cold Coffee",
    price: 60,
    category: "Drinks",
    image: "assets/cold_coffee.jpg"
  },

  {
    id: 15,
    name: "Milkshake",
    price: 70,
    category: "Drinks",
    image: "assets/milk_shake.jpg"
  },

  {
    id: 16,
    name: "Lemon Soda",
    price: 35,
    category: "Drinks",
    image: "assets/lemon_soda.jpg"
  }

];


// 2. FUNCTIONS


// Function declaration

function calculateSubtotal(price, quantity) {

  return price * quantity;

}


// Function expression

const calculateGST = function(amount) {

  return amount * gstRate;

};


// Arrow function

const calculateDiscount = amount => amount * 0.10;


// Function without parameters and return value

function welcomeCustomer() {

  console.log(welcomeMessage);

}


// IIFE - Immediately Invoked Function Expression

(function initializeCanteen() {

  console.log(canteenName + " application initialized.");

  welcomeCustomer();

})();


// 3. SMALL HELPER FUNCTIONS

const money = amount => "₹" + amount.toFixed(2);

let toastTimer;


function showToast(message) {

  const toast = document.getElementById("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2400);

}


// 4. FOOD SEARCH AND CATEGORY FILTER

const foodGrid = document.getElementById("foodGrid");

const searchInput = document.getElementById("foodSearch");

const emptySearch = document.getElementById("emptySearch");

let selectedCategory = "All";


function displayFoods() {

  const searchText = searchInput.value.toLowerCase();

  const filteredFoods = foods.filter(food => {

    const matchesName = food.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return matchesName && matchesCategory;

  });


  foodGrid.innerHTML = "";


  filteredFoods.forEach(food => {

    const card = document.createElement("article");

    card.className = "food-card";

    card.innerHTML = `

      <img src="${food.image}" alt="${food.name}">

      <div class="food-info">

        <span class="food-category">
          ${food.category.toUpperCase()}
        </span>

        <h3>${food.name}</h3>

        <p>Freshly prepared and full of flavour.</p>

        <div class="food-bottom">

          <strong>${money(food.price)}</strong>

          <button class="add-btn" data-add="${food.id}">
            Add <span>+</span>
          </button>

        </div>

      </div>

    `;

    foodGrid.appendChild(card);

  });


  emptySearch.hidden = filteredFoods.length !== 0;

}


// Input event

searchInput.addEventListener("input", displayFoods);


// Focus event

searchInput.addEventListener("focus", function() {

  console.log("Search field focused.");

});


// Blur event

searchInput.addEventListener("blur", function() {

  console.log("Search field lost focus.");

});


// Keyup event

searchInput.addEventListener("keyup", function(event) {

  console.log("Key released:", event.key);

});


// Category filter click event

document.getElementById("categoryList").addEventListener("click", function(event) {

  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  document.querySelectorAll(".category-btn").forEach(btn => {

    btn.classList.remove("active");

  });

  button.classList.add("active");

  displayFoods();

});


// 5. CART FUNCTIONS


// Add food to cart

function addToCart(foodId) {

  const selectedFood = foods.find(food => food.id === Number(foodId));

  if (!selectedFood) return;

  const existingItem = cart.find(item => item.id === selectedFood.id);


  if (existingItem) {

    existingItem.quantity++;

  } else {

    cart.push({
      ...selectedFood,
      quantity: 1
    });

  }


  updateCart();

  showToast(selectedFood.name + " added to your cart!");

}


// Add button click event

foodGrid.addEventListener("click", function(event) {

  const addButton = event.target.closest("[data-add]");

  if (addButton) {

    addToCart(addButton.dataset.add);

  }

});


// Change quantity

function changeQuantity(foodId, change) {

  const item = cart.find(food => food.id === Number(foodId));

  if (!item) return;

  item.quantity += change;


  if (item.quantity <= 0) {

    cart = cart.filter(food => food.id !== Number(foodId));

  }

  updateCart();

}


// Remove item from cart

function removeFromCart(foodId) {

  cart = cart.filter(food => food.id !== Number(foodId));

  updateCart();

  showToast("Item removed from your cart.");

}


// Display cart and calculate bill

function updateCart() {

  const cartItems = document.getElementById("cartItems");

  const navCartCount = document.getElementById("navCartCount");


  const itemCount = cart.reduce((total, item) => {

    return total + item.quantity;

  }, 0);


  navCartCount.textContent = itemCount;


  if (cart.length === 0) {

    cartItems.innerHTML = `

      <div class="empty-cart">

        <span>🛍️</span>

        <h3>Your cart is waiting</h3>

        <p>Add something tasty from the menu to get started.</p>

        <a class="text-link" href="#menu">
          Browse the menu →
        </a>

      </div>

    `;

  } else {

    cartItems.innerHTML = cart.map(item => `

      <div class="cart-row">

        <div>

          <h4>${item.name}</h4>

          <small>${money(item.price)} each</small>

        </div>


        <div class="quantity-control">

          <button data-minus="${item.id}">−</button>

          <span>${item.quantity}</span>

          <button data-plus="${item.id}">+</button>

        </div>


        <strong class="row-subtotal">
          ${money(calculateSubtotal(item.price, item.quantity))}
        </strong>


        <button class="remove-btn" data-remove="${item.id}">
          Remove
        </button>

      </div>

    `).join("");

  }


  // Calculate subtotal

  const subtotal = cart.reduce((total, item) => {

    return total + calculateSubtotal(item.price, item.quantity);

  }, 0);


  // Calculate GST

  const gst = calculateGST(subtotal);


  // Calculate student discount

  const discount = calculateDiscount(subtotal);


  // Calculate final amount

  const grandTotal = subtotal + gst - discount;


  document.getElementById("subtotal").textContent = money(subtotal);

  document.getElementById("gst").textContent = money(gst);

  document.getElementById("discount").textContent = "− " + money(discount);

  document.getElementById("grandTotal").textContent = money(grandTotal);

}


// Cart button events

document.getElementById("cartItems").addEventListener("click", function(event) {

  const plus = event.target.closest("[data-plus]");

  const minus = event.target.closest("[data-minus]");

  const remove = event.target.closest("[data-remove]");


  if (plus) {

    changeQuantity(plus.dataset.plus, 1);

  }

  if (minus) {

    changeQuantity(minus.dataset.minus, -1);

  }

  if (remove) {

    removeFromCart(remove.dataset.remove);

  }

});


// 6. CUSTOM EVENT: cartUpdated

const cartElement = document.getElementById("cartItems");


cartElement.addEventListener("cartUpdated", function() {

  console.log("Custom event: cart has been updated.");

});


// Dispatch custom event whenever cart is refreshed

const originalUpdateCart = updateCart;


updateCart = function() {

  originalUpdateCart();

  cartElement.dispatchEvent(new Event("cartUpdated"));

};


// 7. EVENT TRIGGER DEMONSTRATIONS


// Hidden demo button

document.getElementById("hiddenAddBtn").addEventListener("click", function() {

  addToCart(5);

});


// Programmatic click()

document.getElementById("triggerBtn").addEventListener("click", function() {

  document.getElementById("hiddenAddBtn").click();

  document.getElementById("triggerResult").textContent =
    "click() triggered the demo Add button.";

});


// addEventListener() and removeEventListener()

function listenerMessage() {

  document.getElementById("triggerResult").textContent =
    "The event listener is active!";

}


const listenerButton = document.getElementById("removeListenerBtn");


listenerButton.addEventListener("click", function() {

  listenerButton.removeEventListener("demoEvent", listenerMessage);

  document.getElementById("triggerResult").textContent =
    "Demo event listener removed.";

});


listenerButton.addEventListener("demoEvent", listenerMessage);


// dispatchEvent()

document.getElementById("customEventBtn").addEventListener("click", function() {

  listenerButton.dispatchEvent(new Event("demoEvent"));

});


// CustomEvent example after successful order

document.addEventListener("orderPlaced", function(event) {

  console.log("Custom order event:", event.detail);

});


// 8. MOUSE AND KEYBOARD EVENTS

const mouseDemo = document.getElementById("mouseDemo");


mouseDemo.addEventListener("mouseover", () => {

  mouseDemo.classList.add("highlight");

});


mouseDemo.addEventListener("mouseout", () => {

  mouseDemo.classList.remove("highlight");

});


mouseDemo.addEventListener("dblclick", () => {

  showToast("You double-clicked the event demo!");

});


document.getElementById("mouseTestBtn").addEventListener("click", () => {

  showToast("Mouse click event tested successfully.");

});


document.getElementById("keyDemo").addEventListener("keydown", function(event) {

  document.getElementById("keyResult").textContent =
    "Key pressed: " + event.key;

});


// 9. VARIABLE SCOPE DEMONSTRATION

document.getElementById("scopeBtn").addEventListener("click", function() {

  const globalMessage = "Global scope: " + canteenName;


  function showFunctionScope() {

    let temporaryBill = 250;

    console.log("Function scope bill:", temporaryBill);


    function showLexicalScope() {

      console.log(
        "Lexical scope can access the outer value:",
        temporaryBill
      );

    }

    showLexicalScope();

  }


  if (true) {

    let blockMessage =
      "Block scope: this variable belongs inside the if block.";

    const blockTax = 5;

    console.log(blockMessage, "GST:", blockTax);

  }


  console.log(globalMessage);

  console.log("var example:", welcomeMessage);

  showFunctionScope();


  showToast(
    "Scope examples printed. Open the browser Console (Ctrl + Shift + I)."
  );

});


// 10. FUNCTION TYPE DEMONSTRATIONS


// Function declaration

document.getElementById("functionBtn").addEventListener("click", function() {

  console.log(
    "Function declaration result:",
    calculateSubtotal(100, 2)
  );

  showToast("Function declaration: ₹100 × 2 = ₹200. Check Console.");

});


// Function expression

document.getElementById("expressionBtn").addEventListener("click", function() {

  console.log("Function expression GST:", calculateGST(500));

  showToast("Function expression: GST on ₹500 = ₹25. Check Console.");

});


// Arrow function

document.getElementById("arrowBtn").addEventListener("click", function() {

  console.log("Arrow function discount:", calculateDiscount(500));

  showToast("Arrow function: 10% discount on ₹500 = ₹50. Check Console.");

});


// IIFE

document.getElementById("iifeBtn").addEventListener("click", function() {

  (function() {

    console.log("IIFE executed immediately when called.");

    showToast("IIFE demonstration executed. Check Console.");

  })();

});


// 11. POPUP BOXES


// Alert box

document.getElementById("alertBtn").addEventListener("click", function() {

  alert("Welcome to " + canteenName + "!");

});


// Confirm box

document.getElementById("confirmBtn").addEventListener("click", function() {

  const answer = confirm(
    "Would you like to continue with your canteen order?"
  );

  document.getElementById("popupResult").textContent =
    answer ? "You selected OK." : "You selected Cancel.";

});


// Prompt box

document.getElementById("promptBtn").addEventListener("click", function() {

  const customerName = prompt("Please enter your name:");

  document.getElementById("popupResult").textContent =
    customerName
      ? "Hello, " + customerName + "! Welcome to Campus Cravings."
      : "You cancelled the name prompt.";

});


// 12. PLACE ORDER

document.getElementById("placeOrderBtn").addEventListener("click", function() {

  if (cart.length === 0) {

    showToast("Your cart is empty. Please add food first.");

    return;

  }


  const customerName = prompt("Please enter your name:");


  if (customerName === null || customerName.trim() === "") {

    showToast("Please enter your name to continue.");

    return;

  }


  const confirmed = confirm(
    "Hello " + customerName + "! Do you want to place this order?"
  );


  if (!confirmed) {

    showToast("Your order was not placed.");

    return;

  }


  const orderTotal = document.getElementById("grandTotal").textContent;

  const orderId = Math.floor(1000 + Math.random() * 9000);


  document.dispatchEvent(new CustomEvent("orderPlaced", {

    detail: {
      orderId: orderId,
      customer: customerName,
      total: orderTotal
    }

  }));


  alert(
    "Thank you, " + customerName +
    "!\nYour order #" + orderId +
    " has been placed successfully.\nTotal: " + orderTotal
  );


  cart = [];

  updateCart();

  showToast("Order placed successfully. Thank you!");

});


// 13. MOBILE NAVIGATION

document.getElementById("menuToggle").addEventListener("click", function() {

  document.getElementById("navigation").classList.toggle("open");

});


document.querySelectorAll(".navigation a").forEach(link => {

  link.addEventListener("click", () => {

    document.getElementById("navigation").classList.remove("open");

  });

});


// 14. PAGE INITIALIZATION

document.getElementById("year").textContent =
  new Date().getFullYear();


displayFoods();

updateCart();


console.log("Campus Cravings is ready. Explore the page and try the buttons!");
