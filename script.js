const addButtons =document.querySelectorAll(".add-btn");
const cartItems =document.getElementById("cartItems");
const cartCount= document.getElementById("cartCount");
const totalPrice=document.getElementById("totalPrice");

const cartBtn=document.getElementById("cartBtn");
const themeBtn= document.getElementById("themeBtn");
const submitBtn=document.getElementById("submitBtn");

let cart =[];
// ADD TO CART
addButtons.forEach(button =>
{
    button.addEventListener("click",function(){
        const card = button.closest(".product-card");
        const name = card.querySelector("h3").textContent;
        const image = card.querySelector("img").src;
        const price = parseFloat(
            card.querySelector(".price").textContent.replace("$", "")
        );
        const existingItem = cart.find(item => item.name ===name);
        if (existingItem){
            existingItem.quantity++;
    }else{
        cart.push({name:name,
            price: price,
            image: image,
             quantity:1
            });
        }
        displayCart();
        button.classList.add("added");
        button.innerHTML = "✓ Added "
    });
});

//display cart 
function displayCart(){
    cartItems.innerHTML = "";
    cart.forEach((item, index) =>{
        cartItems.innerHTML += `
        <img src="${item.image}" class="cart-image">
        <h3>${item.name}</h3>
        <p>$${item.price.toFixed(2)}</p>
        <div class="quantity">
            <button onclick="decreaseQuantity(${index})">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQuantity(${index})">+</button>
            <button onclick="removeItem(${index})">
                Remove
            </button>
        </div>
        `;
    });
    updateTotal();
}


// INCREASE QUANTITY
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

// decrease quntity 
function decreaseQuantity(index){
     cart[index].quantity--;
     if (cart[index].quantity <= 0){
        cart.splice(index, 1);
     }
     displayCart();
}     

// remove item
function removeItem(index){
    cart.splice(index, 1);
    displayCart();
}
//update total 
function updateTotal(){
    let total = 0;
    let count = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
    });
    totalPrice.textContent = "$" + total.toFixed(2);
    cartCount.textContent = count;
}

//favorites
const favoriteButtons = document.querySelectorAll(".faviorite-btn");
favoriteButtons.forEach(button => {

    button.addEventListener("click", function (){
        if (button.textContent === "♡"){
            button.textContent = "♥";
            button.style.color = "#e879a0"
        } else{
            button.textContent = "♡";
            button.style.color = "";
        }

        
    });
});



//cart button
cartBtn.addEventListener("click", function (){
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// dark mode
themeBtn.addEventListener("click", function (){
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        themeBtn.textContent =" ☀️Light Mode"
    }else{
        themeBtn.textContent = "🌙Dark Mode "
    }
});

// SUBMIT ORDEr
submitBtn.addEventListener("click", function(){
    if (cart.length === 0){
        alert("Your cart is empty! 🍓");
    } else{
        alert("Your order has been submitted successfully!💗");
    }
    cart = [];

});



const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
function filterProducs() {

    const searshValue = search.Input.value.toLowerCase().trim();
    const categoryValue = categoryFilter.value;
    const products = document.querySelectorAll(".product-card");
    products.forEach(product =>{
        const name = product.querySelector("h3").textContent.toLowerCase();
        const category = product.dataset.category;
        const matchesSearch = name.includes(searchValue);
        const matchesCategory =
            categoryValue ==="all" || category === categoryValue;
        products.style.display =
            matchesSearch && matchesCategory ? "" : "none";
    });
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);



const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});