var swiper = new Swiper(".mySwiper", {
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const CartIcon = document.querySelector(".cart-icon");
const CartTab = document.querySelector(".cart-tab");
const CloseBtn = document.querySelector(".close-btn");
const CardList = document.querySelector(".card-list");
const Cartlist = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total")
const cartValue = document.querySelector('.cart-vlaue')
const hamburger = document.querySelector('.hamberger')
const mobileMenu = document.querySelector('.mobile-manu')
const bars = document.querySelector('.fa-bars')

CartIcon.addEventListener("click", () => CartTab.classList.add("cart-tab-active"),);
CloseBtn.addEventListener("click", () => CartTab.classList.remove("cart-tab-active"),);
hamburger.addEventListener('click', ()=> mobileMenu.classList.toggle('mobile-manu-active'));
hamburger.addEventListener('click', ()=> bars.classList.toggle('fa-Xmark'));

let productList = [];
let cartProduct = [];

const updateTotals = () =>{

  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll('.item').forEach(item =>{
    
    const quantity = parseInt(item.querySelector('.quantity-value').textContent)
  const price = parseFloat(item.querySelector('.item-total').textContent.replace('$',''))
  
  totalPrice +=price;  
  totalQuantity += quantity;
    
  })

  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
} 

const showCart = () => {
  productList.forEach((product) => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("oder-card");

    orderCard.innerHTML = `
        <div class="card-image">
         <img src="${product.image}">
          </div
           <h4>${product.name}</h4>
              <h4 class="price">${product.price}</h4>
              <a href="#" class="btn card-btn">Add to cart</a>
              `;
    CardList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector(".card-btn");

    cardBtn.addEventListener("click", (e) => {
      e.preventDefault(e);
      addToCard(product);
    });
  });
};

const addToCard = (product) => {
  const existingProduct = cartProduct.find((item) => item.id === product.id);
  if (existingProduct) {
    alert("Item already in your cart");
    return;
  }

  cartProduct.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace("$", ""));

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");

  cartItem.innerHTML = `
      <div class="item-image">
                  <img src="${product.image}">
                </div>
                <div class="detail">
                  <h4>${product.name}</h4>
                  <h4 class="item-total">${product.price}</h4>
                </div>
                <div class="flex">
                  <a href="#" class="quantity-btn minus">
                    <i class="fa-solid fa-minus"></i>
                  </a>
                  <h4 class="quantity-value">${quantity}</h4>
                  <a href="#" class="quantity-btn plus">
                    <i class="fa-solid fa-plus"></i>
                  </a>
                </div>
      `;

  Cartlist.appendChild(cartItem);
  updateTotals();

  const plusBtn = cartItem.querySelector(".plus");
  const quantityvalue = cartItem.querySelector(".quantity-value");
  const itemTotal = cartItem.querySelector(".item-total");
  const minusBtn = cartItem.querySelector(".minus");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityvalue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityvalue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    }else{
      cartItem.classList.add('slide-out')
      
      setTimeout(()=>{
        cartItem.remove();
      cartProduct = cartProduct.filter(item => item.id !== product.id)
      updateTotals();
      },300)
    }
  });
};

const initApp = () => {
  fetch("product.json")
    .then((response) => response.json())
    .then((data) => {
      productList = data;
      showCart();
    });
};

initApp();
