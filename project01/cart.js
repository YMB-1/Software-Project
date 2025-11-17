

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}



function updateCartCount() {
    let cart = getCart();
    let count = cart.reduce((total, item) => total + item.qty, 0);
    let cartCount = document.querySelector(".cart-count");
    if (cartCount) cartCount.textContent = count;
}



function addToCart(product) {
    let cart = getCart();

    let exist = cart.find(item => item.name === product.name);
    if (exist) {
        exist.qty++;
    } else {
        cart.push(product);
    }

    saveCart(cart);
}



function displayCart() {
    let cart = getCart();
    let container = document.getElementById("cart-items");
    let totalElement = document.getElementById("total-price");

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let row = document.createElement("div");
        row.classList.add("cart-row");
        row.innerHTML = `
            <div class="cart-item">
                <img src="${item.image}" width="80">
                <p>${item.name}</p>
            </div>

            <div class="cart-price">
                ${item.price} ر.س
            </div>

            <div class="cart-qty">
                <button onclick="changeQty(${index}, -1)"> - </button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${index}, 1)"> + </button>
            </div>

            <div class="cart-remove">
                <button onclick="removeItem(${index})">حذف</button>
            </div>
        `;

        container.appendChild(row);

        total += item.price * item.qty;
    });

    totalElement.textContent = total.toFixed(2) + " ر.س";
}



function changeQty(index, amount) {
    let cart = getCart();
    cart[index].qty += amount;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
}


function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    displayCart();
}

document.addEventListener("DOMContentLoaded", updateCartCount);
