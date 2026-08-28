let cartItems = [];
let total = 0;

function addToCart(name, price) {
  cartItems.push({ name, price });
  total += price;

  displayCart();
}

function displayCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";

  cartItems.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerText = `${item.name} - $${item.price}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.id = "btn"
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function () {
      total -= item.price;
      cartItems.splice(index, 1);

      displayCart();
    };

    li.appendChild(deleteBtn);
    cartList.appendChild(li);
  });

  document.getElementById("total").innerText = `Total: $${total}`;
}