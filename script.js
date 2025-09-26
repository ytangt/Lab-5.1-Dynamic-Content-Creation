const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  const quantity = parseInt(item.dataset.quantity);
  updateTotalPrice(-(price*quantity));
  item.remove();
}
// Function to handle quantity change
function updateQuantity(event) {
  const item = event.target.closest('li');
  const pricePerUnity = parseFloat(item.dataset.price);
  const oldQuantity = parseInt(item.dataset.quantity);
  const newQuantity = parseInt(event.target.value);

  if (isNaN(newQuantity) || newQuantity <= 0) {
    event.target.value = oldQuantity;
    return;
  }

  item.dataset.quantity = newQuantity;
  const diff = (newQuantity - oldQuantity) * pricePerUnity;
  updateTotalPrice(diff);
}

addProductButton.addEventListener('click', addProduct);

//function to add a prodect
function addProduct() {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  //validation
  if (!name) {
    alert ("Please enter a product name");
    return;
  }
  if( isNaN(price) || price <= 0) {
    alert ("Please enter a valid product price");
    return;
  }

  //UI
  const li = document.createElement('li');
  li.textContent = `${name} - $${price.toFixed(2)}`;
  li.dataset.price = price;
  li.dataset.quantity = 1;
  //
  const quantityInput = document.createElement('input');
  quantityInput.type = 'number';
  quantityInput.value = 1;
  quantityInput.min = 1;
  quantityInput.className = 'quantity';
  quantityInput.addEventListener('change', updateQuantity);
  li.appendChild(quantityInput);

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', removeItem);
  li.appendChild(removeBtn);

  // Add to cart
  cart.appendChild(li);

  // Update total price
  updateTotalPrice(price);

  // Clear input fields
  productNameInput.value = '';
  productPriceInput.value = '';
}


