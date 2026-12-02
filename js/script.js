
// show passowrd
let toggle = document.querySelectorAll(".showPass");
toggle.forEach((btn)=>{
    let input = btn.parentElement.querySelector("input");
    input.addEventListener("input",()=>
        {
            btn.style.display = input.value.length > 0? "block" : "none";
        })
        btn.addEventListener("click" ,()=>{
            const isHidden = input.type === "password"
        if(isHidden){
            input.type ="text"
            btn.innerHTML = `<i class="fa-regular fa-eye-slash"></i>`
        }
        else{
            input.type ="password"
            btn.innerHTML = `<i class="fa-regular fa-eye"></i>`
        }
    } )
}) 

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if(currentUser){
    document.getElementById("loginBtns").style.display = "none";
    document.getElementById("loggedInUser").style.display = "flex";
    document.getElementById("user").innerText = currentUser.firstName;
}
let logoutBtn = document.getElementById("logoutBtn");
let hiddenLogoutBtn = document.getElementById("hiddenlogoutBtn");
let logoutButtons = [logoutBtn, hiddenLogoutBtn];
let hiddenLogoutIcon = document.getElementById("hiddenLogoutLi");
if(hiddenLogoutIcon){
    hiddenLogoutIcon.addEventListener("click",()=>{
        hiddenLogoutBtn.classList.toggle("hidden");
        hiddenLogoutBtn.classList.toggle("block");
    });
}
if(logoutBtn || hiddenLogoutBtn){
    logoutButtons.forEach(btn=>{
        btn.addEventListener("click",()=>{
            if(confirm("Are you sure you want to log out?")){
                document.querySelectorAll("#products-menu .fa-heart").forEach(icon=>{
                    icon.classList.remove("fa-solid", "is-favorite", "fav-animate");
                    icon.classList.add("fa-regular");
                });
            localStorage.removeItem("currentUser");
            window.location.href = "login.html";}
    })})
}
///////////////////////////////////////////products
class Product{
    constructor(id, name, price, originalPrice, image, description, category , addedToCart= false ,counter= 0,isFavorite = false){
        this.id = id;   
        this.name = name;
        this.price = price;
        this.originalPrice = originalPrice;
        this.image = image;
        this.description = description;
        this.category = category;
        this.addedToCart = addedToCart;
        this.counter = counter;
        this.isFavorite = isFavorite;
    }
    }   
let allProducts = [new Product('1', 'Samsung Galaxy S26 ultra', 1299.99, 1499.99, 'images/product1.png', 'Samsung Galaxy S26 ultra', 'Smartphones')
    ,new Product('2', 'AirPods Pro 2', 249.99, 299.99, 'images/product2.png', 'AirPods Pro 2', 'Headphones')
    ,new Product('3', 'Sony WH-1000XM4', 349.99, 399.99, 'images/product3.png', 'Sony WH-1000XM4', 'Headphones')
    ,new Product('4', 'Baseus wireless earbuds', 80.99, 99.99, 'images/product4.png', 'Baseus wireless earbuds', 'Headphones')
    ,new Product('5', 'Super fast charger', 50.99, 70.49, 'images/product5.png', 'Super fast charger', 'Accessories')
    ,new Product('6', 'Apple Watch Series 8', 160.99, 185.99, 'images/product6.png', 'Apple Watch Series 8', 'smartwatches')
    ,new Product('7', 'Samsung Galaxy Watch6', 120.49, 150.99, 'images/product7.png', 'Samsung Galaxy Watch6', 'smartwatches')
    ,new Product('8', 'iPhone 14 Pro', 999.99, 1099.99, 'images/product8.png', 'iPhone 14 Pro', 'Smartphones')
    ,new Product('9', 'Samsung Galaxy S24+',409.99, 459.99, 'images/product9.png', 'Samsung Galaxy S24+', 'Smartphones')
    ,new Product('10', 'MacBook Air',1200.99, 1400.99, 'images/product10.png', 'MacBook Air', 'Laptops')
    ,new Product('11', 'Apple AirPods Max', 549.99, 599.99, 'images/product11.png', 'Apple AirPods Max', 'Headphones')
]

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let productsContainer = document.getElementById("products-menu");
function displayProducts(products, productsContainer){
    let productsHtml = products.map((product)=>{
        return `<div id="${product.id}" class="product space-y-2 shrink-0 bg-[rgba(208,195,214,0.494)] rounded-2xl shadow-sm overflow-hidden w-full max-w-[350px] relative border border-[#ddd] shadow-neutral-400 hover:border-[var(--highlight)] hover:shadow-xl hover:-translate-y-1 duration-300 mb-4 will-change-transform" >
                        <img src="${product.image}" alt="${product.description}" class="w-full h-[350px] hover:scale-[1.03] transition-all duration-300">
                        <i id="favIcon" class="${currentUser && favorites.includes(product.id) ? "fa-solid is-favorite" : "fa-regular"} fa-heart text-[var(--highlight)] text-2xl text-center leading-10 bg-transparent size-10 rounded-full absolute top-2 right-4 cursor-pointer"></i>
                        <div class="product-info space-y-2 py-4 px-8  text-center">
                            <h2 class="font-bold text-lg">${product.name}</h2>
                            <p class="text-[var(--p-color)] text-lg">${product.price.toFixed(2)}$ <del class="text-[#9990a5] text-sm">${product.originalPrice.toFixed(2)}$</del></p>
                            <p>Category: <span class="text-[var(--a-color)]">${product.category}</span></p>
                            <button class="addToCartBtn bg-[var(--highlight)] text-white py-2 px-4 rounded-full hover:bg-[var(--a-color)]">
                                <i class="fa-solid fa-cart-plus"></i> Add to Cart
                            </button>
                            <button class="remove-cart-item bg-[var(--del-color)] text-white py-2 px-4 rounded-full hover:bg-red-600 text-sm hidden">Remove from Cart</button>
                        </div>
                    </div>`
                });
    productsContainer.innerHTML = productsHtml.join("\n");
}
if(productsContainer){
    displayProducts(allProducts,productsContainer);
}
//////////////////////////////////////search and filter
let searchInput = document.getElementById("searchInput");
let categoryFilter = document.getElementById("categoryFilter");
let searchBtn = document.getElementById("searchBtn");
if(searchBtn){
searchBtn.addEventListener("click",()=>{
    let searchTerm = searchInput.value.trim().toLowerCase();
    let selectedCategory = categoryFilter.value;
    let filteredProducts = filterProducts(searchTerm, selectedCategory);
    displayProducts(filteredProducts, productsContainer);
    syncProductCartButtons();
})
}
function filterProducts(searchTerm, selectedSearchMode){
    let filteredProducts = allProducts.filter(product => {
        if(selectedSearchMode === "name"){
            return product.name.toLowerCase().includes(searchTerm);
        } else {
            return product.category.toLowerCase().includes(searchTerm);
        }
    });
    return filteredProducts;
}
/////////////////////////////////////////
const favProductsContainer = document.getElementById("fav-products-menu");
if(productsContainer){
    productsContainer.addEventListener("click",(event)=>{
        const icon = event.target.closest(".fa-heart");
        if(!icon || !productsContainer.contains(icon)){
            return;
        }
        if(!currentUser){
            window.location.href = "login.html";
            return;
        }
        const product = icon.closest(".product");
        if(!product){
            return;
        }
        const isFavorite = icon.classList.toggle("is-favorite");
        icon.classList.toggle("fa-solid", isFavorite);
        icon.classList.toggle("fa-regular", !isFavorite);
        
        icon.classList.remove("fav-animate");
        if(isFavorite){
            void icon.offsetWidth;
            icon.classList.add("fav-animate");
            favorites.push(product.id);
            localStorage.setItem("favorites", JSON.stringify(favorites));
        }
        else{
            favorites = favorites.filter(id => id !== product.id);
            localStorage.setItem("favorites", JSON.stringify(favorites));
        }
    });

    productsContainer.addEventListener("animationend",(event)=>{
        if(event.target.matches(".fav-animate")){
            event.target.classList.remove("fav-animate");
        }
    });
}
function displayFavorites(favorites){
    if(!favProductsContainer){
        return;
    }   
    let favoriteProducts = allProducts.filter(product => favorites.includes(product.id));
    let favoriteProductsHtml = favoriteProducts.map((product)=>{
        return `<div id="${product.id}" class="product space-y-2 pb-4 mb-7 shrink-0 rounded-2xl shadow-lg overflow-hidden bg-[rgba(208,195,214,0.494)] w-[300px] relative will-change-transform hover:shadow-2xl border hover:border-[var(--highlight)] hover:translate-y-[-3px] duration-300" >
                        <img src="${product.image}" alt="${product.description}" class="w-full h-[200px] hover:scale-[1.03] transition-all duration-300">
                        <div class="product-info space-y-3 pb-2 px-8 text-center">
                            <h2 class="font-bold">${product.name}</h2>
                            <p>Category: <span class="text-[var(--a-color)]">${product.category}</span></p> 
                        </div>
                        <i id="favIcon" class="fa-solid fa-heart is-favorite block m-auto text-[var(--highlight)] text-2xl text-center leading-10 bg-transparent size-10 rounded-full  cursor-pointer"></i>
                        </div>`
                    });
                    if(favoriteProducts.length === 0){
        favProductsContainer.innerHTML = `<div id="emptyFav" class="text-gray-500 leading-10 italic">You have no favorite products.</div>`;
    } else {
        favProductsContainer.innerHTML = favoriteProductsHtml.join("\n");
    }
}
if(favProductsContainer){
    favProductsContainer.addEventListener("click",(event)=>{
        const icon = event.target.closest(".fa-heart");
        if(!icon || !favProductsContainer.contains(icon)){
            return;
        }

        const product = icon.closest(".product");
        if(!product){
            return;
        }

        favorites = favorites.filter(id => id !== product.id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        displayFavorites(favorites);
    });
    displayFavorites(favorites);
}
///////////////////////////////////////////////
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartContainer = document.getElementById("cartItems");
let cartWindow = document.getElementById("cart");
let subTotalElement = document.getElementById("subTotal");
let removeCartItemButtons = document.querySelectorAll(".remove-cart-item");
let cartProductsMenu = document.getElementById("cartProductsMenu");
let cartPanel = document.getElementById("cart");
let cartIcon = document.querySelector(".fa-shopping-cart");
function addToCart(productId){
    if(!currentUser){
        window.location.href = "login.html";
        return;
    }
    let addedProduct = allProducts.find(product => product.id == productId);
    let addedProductIndex = cart.findIndex(product => product.id == productId);
    if(addedProductIndex !== -1){
        cart[addedProductIndex].counter++;
    } else {
        cart.push({...addedProduct, counter: 1});
    }
    addedProduct.addedToCart = true;
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCartItems(cart, cartContainer);
    displayCart(cart, cartProductsMenu); 
    updateCartCounter();
    syncProductCartButtons();
}
function removeFromCart(productId){
    let removedProductIndex = cart.findIndex(product => product.id == productId);
    if(removedProductIndex !== -1){
        allProducts.find(product => product.id == productId).addedToCart = false;
        cart.splice(removedProductIndex, 1);
        displayCartItems(cart, cartContainer);
        displayCart(cart, cartProductsMenu);
        localStorage.setItem("cart", JSON.stringify(cart));
    }
    updateCartCounter();
    syncProductCartButtons();
}
function syncProductCartButtons() {
    document.querySelectorAll("#products-menu .product").forEach(card => {
        const inCart = cart.some(product => String(product.id) === card.id);
        card.querySelector(".addToCartBtn").classList.toggle("hidden", inCart);
        card.querySelector(".remove-cart-item").classList.toggle("hidden", !inCart);
    });
}
syncProductCartButtons();
if(productsContainer){
    productsContainer.addEventListener("click",(event)=>{
        const button = event.target.closest(".addToCartBtn, .remove-cart-item");
        if(!button || !productsContainer.contains(button)){
            return;
        }
        const product = button.closest(".product");
        if(!product){
            return;
        }
        if(button.matches(".addToCartBtn")){
            addToCart(product.id);
        } else {
            removeFromCart(product.id);
        }
    });
}
function increaseQuantity(productId){
    let productIndex = cart.findIndex(product => product.id == productId);
    if(productIndex !== -1){
        cart[productIndex].counter++;
        displayCartItems(cart, cartContainer);
        displayCart(cart, cartProductsMenu);
        localStorage.setItem("cart", JSON.stringify(cart));
    }
}
function decreaseQuantity(productId){
    let productIndex = cart.findIndex(product => product.id == productId);
    if(productIndex !== -1){
        cart[productIndex].counter--;
        if(cart[productIndex].counter <= 0){
            allProducts.find(product => product.id == productId).addedToCart = false;
            removeFromCart(productId);
        }
        displayCartItems(cart, cartContainer);
        displayCart(cart, cartProductsMenu);
        localStorage.setItem("cart", JSON.stringify(cart));
    }
}
function updateCartCounter(){
    const cartCounter = document.getElementById("cartCounter");
    if(!cartCounter){
        return;
    }
    cartCounter.innerText = cart.reduce((total, product) => total + product.counter, 0);
    if(cartCounter.innerText > 0){
        cartCounter.style.display = "flex";
    } else {
        cartCounter.style.display = "none";
    }
}
function displayCartItems(cart, cartContainer){
    if(!cartContainer){
        updateCartCounter();
        return;
    }
    if(cart.length === 0){
        cartContainer.innerHTML = `<li id="emptyCart" class="text-gray-500 italic">Your cart is empty.</li>`;
    }
    else{
        let cartItemsHtml = cart.map((product)=>{
            return `<li id="cartItemTemplate" class="border border-[#ddd] p-4 mb-4 rounded-lg">
                    <div class="flex justify-between items-center mb-2">
                        <img src="${product.image}" alt="${product.description}" class="cart-item-image w-16 h-16 object-cover rounded mr-2">
                        <div>
                            <span class="cart-item-name text-lg">${product.name}</span>
                            <div class="cart-item-quantity space-x-2 flex items-center text-lg">
                                <button onclick="decreaseQuantity(${product.id})" class="decrease-quantity text-xl rounded border border-[#ddd] size-7 active:bg-neutral-200">-</button>
                                <span class="cart-item-quantity-value">${product.counter}</span>
                                <button onclick="increaseQuantity(${product.id})" class="increase-quantity text-xl rounded border border-[#ddd] size-7 active:bg-neutral-200">+</button>
                            </div>
                        </div>
                        <span class="cart-item-price text-[var(--p-color)] text-lg">$${(product.price * product.counter).toFixed(2)}</span>
                    </div>
                    <button class="remove-cart-item bg-[var(--del-color)] text-white py-1 px-3 rounded-full hover:bg-red-600 text-sm" onclick="removeFromCart(${product.id})">Remove</button>
                </li>`;}
        )
        cartContainer.innerHTML = cartItemsHtml.join("\n");
    }
    if(subTotalElement){
        subTotalElement.innerText = cart.reduce((total, product) => total + (product.price * product.counter), 0).toFixed(2);
    }
    updateCartCounter();
}
if(cartContainer){ 
displayCartItems(cart, cartContainer);
}
function toggleCart(){
    cartPanel.classList.toggle("translate-x-[110%]");
}
if(cartIcon && cartPanel){
    cartIcon.addEventListener("click", toggleCart);
}
let cartBtn = document.getElementById("cartBtn");
if(cartBtn){
    cartBtn.addEventListener("click",()=>{
        window.location.href = "cart.html";
    })
}
//////////////////cart page
function displayCart(cart, cartContainer){
    if(!cartContainer){
        return;
    }
    if(cart.length === 0){
        cartContainer.innerHTML = `<li id="emptyCart" class="text-gray-500 italic">Your cart is empty.</li>`;
    }
    else{
        let cartItemsHtml = cart.map((product)=>{
            return `<li id="cartItemTemplate" class="w-[85%] shadow-sm hover:shadow-xl bg-[rgba(208,195,214,0.494)] border border-[#ddd] hover:border-[var(--highlight)] hover:-translate-y-1 duration-300 p-6 mb-4 rounded-2xl will-change-transform">
                        <div class="flex justify-between items-center mb-2 flex-wrap gap-3">
                            <img src="${product.image}" alt="${product.description}" class="cart-item-image size-28 object-cover rounded-xl mr-2">
                            <div class="space-y-2 flex-1">
                                <h3 class="cart-item-name text-xl font-bold">${product.name}</h3>
                                <p class="cart-item-category text-gray-500">Category:${product.category}</p>
                                <p class="cart-item-price text-[var(--p-color)] text-lg">Price: $${(product.price * product.counter).toFixed(2)}</p>
                                <div class="cart-item-quantity space-x-2 flex items-center justify-between text-lg flex-wrap gap-3">
                                    <div class="flex items-center gap-2">
                                        <button onclick="decreaseQuantity(${product.id})" class="decrease-quantity text-xl rounded border border-[#ddd] size-7 active:bg-neutral-200">-</button>
                                        <span class="cart-item-quantity-value">${product.counter}</span>
                                        <button onclick="increaseQuantity(${product.id})" class="increase-quantity text-xl rounded border border-[#ddd] size-7 active:bg-neutral-200">+</button>
                                    </div>
                                    <button class="remove-cart-item bg-[var(--del-color)] text-white py-2 px-4 rounded-2xl hover:bg-red-600 text-lg " onclick="removeFromCart(${product.id})">Remove from Cart</button>
                                </div>
                            </div>
                        </div>
                    </li>`;}
        )
        cartContainer.innerHTML = cartItemsHtml.join("\n");
        
    }
    const totalAmountElement = document.getElementById("totalAmount");
    if(totalAmountElement){
        totalAmountElement.innerText = cart.reduce((total, product) => total + (product.price * product.counter), 0).toFixed(2);
    }
    updateCartCounter();
}
if(cartProductsMenu){
    displayCart(cart, cartProductsMenu);
}