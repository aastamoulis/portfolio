const sections = document.querySelectorAll("section[id], footer[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 150) {
            current = "contact";
        }

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
            moveIndicator();
        }
    });
});

const indicator = document.querySelector(".nav-indicator");
function moveIndicator() {
    const activeLink =  document.querySelector(".nav-links a.active");
    if (!activeLink) return;
    const item = activeLink.parentElement;
    indicator.style.width = activeLink.getBoundingClientRect().width + "px";
    indicator.style.left = item.offsetLeft + (item.offsetWidth - activeLink.offsetWidth) / 2 + "px";
}

window.addEventListener("laod", moveIndicator);
window.addEventListener("resize", moveIndicator)


const cart = document.querySelector(".cart");
const cartOverlay = document.querySelector(".cart-overlay");
const cartBtn = document.querySelector(".cart-btn");
const closeCart = document.querySelector(".close-cart");
const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const wishlistItems = JSON.parse(localStorage.getItem("wishlist")) || [];
const sortProducts = document.querySelector("#sort-products");
const productsGrid = document.querySelector(".products-grid");
const defaultProducts = Array.from (
    productsGrid.querySelectorAll(".product-card")
);
const toast = document.querySelector(".toast");
const toastImage = document.querySelector(".toast-image");
const toastMessage = document.querySelector(".toast-message");

cartBtn.addEventListener("click", () => {
    cart.classList.add("active");
    cartOverlay.classList.add("active");
});
closeCart.addEventListener("click", () => {
    cart.classList.remove("active");
    cartOverlay.classList.remove("active");
});
cartOverlay.addEventListener("click", () => {
    cart.classList.remove("active");
    cartOverlay.classList.remove("active");
});

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const productCard = button.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent;
        const productPrice = productCard.querySelector(".price").textContent;
        const productImage = productCard.querySelector("img").src;
        const product = {
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        };
        const existingProduct = cartItems.find(item => item.name === product.name);
        if (existingProduct) {
            existingProduct.quantity++;
            showToast(existingProduct);
        } else {
            cartItems.push(product);
            showToast(product);
        }
        renderCart();
    });
});

function renderCart() {
    const cartContent = document.querySelector(".cart-content");
    const totalPrice = document.querySelector(".total-price");
    const cartCount = document.querySelector(".cart-count");
    const cartFooter = document.querySelector(".cart-footer");
    
    const totalItems1 = cartItems.reduce((total, product) => {
        return total + product.quantity;
    }, 0);
    cartCount.textContent =  totalItems1;

    cartContent.innerHTML = "";
    if (cartItems.length === 0) {
        cartCount.textContent = 0;
        cartContent.innerHTML = `
        <div class="empty-cart">
        <i class="fa-solid fa-cart-plus"></i>
        <h3>Your cart is empty</h3>
        <p>Start adding products to your cart.</p>
        </div>
        `;
        cartFooter.style.display = "none";
    return;
    }
    
    cartFooter.style.display = "block";
    cartItems.forEach(product => {
        cartContent.innerHTML += `<div class="cart-item">
        <img src="${product.image}" alt=${product.name}">

        <div class="cart-item-info">
            <h4>${product.name}</h4>
            <p>${product.price}</p>
            <div class="quantity-controls">
            <button class="decrease-btn">-</button>
            <span class="quantity">x${product.quantity}</span>
            <button class="increase-btn">+</button>
            <button class="remove-item">
            <i class="fa-solid fa-trash"></i>
            </button>
            </div>
            </div>`
    })
    localStorage.setItem("cart", JSON.stringify(cartItems));

const removeButtons = document.querySelectorAll(".remove-item");
removeButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        cartItems.splice(index, 1);
        renderCart();
    });
});

const increaseButtons =  document.querySelectorAll(".increase-btn");
increaseButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        cartItems[index].quantity++;
        renderCart();
    });
});

const decreaseButtons =  document.querySelectorAll(".decrease-btn");
decreaseButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        if (cartItems[index].quantity > 1) {
            cartItems[index].quantity--;
        }
        renderCart();
    });
});

const total = cartItems.reduce((sum, product) => {
    return sum + parseFloat(product.price.replace("$", "")
                                         .replace(",", "")
                                        * product.quantity);
}, 0);
totalPrice.textContent = `$${total.toLocaleString("eng-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}`;
const totalItems = cartItems.reduce((sum, product) => {
    return sum + product.quantity;
}, 0);
cartCount.textContent = totalItems;
};


const checkoutBtn = document.querySelector(".checkout-btn");
const checkoutMessage = document.querySelector(".checkout-message");
checkoutBtn.addEventListener("click", () => {
    checkoutMessage.textContent = "This is a portfolio project. Checkout is not implemented."
});

const wishlist = document.querySelectorAll(".wishlist-btn");
wishlist.forEach((button) => {
        const productCard = button.closest(".product-card");
        const product = {
            name: productCard.querySelector("h3").textContent,
            price: productCard.querySelector(".price").textContent,
            image: productCard.querySelector("img").src,
            quantity: 1
        };
        const heart = button.querySelector("i");
        const existsInWishList = wishlistItems.some (
            item => item.name  === product.name
        );
        if (existsInWishList) {
            heart.classList.remove("fa-regular");
            heart.classList.add("fa-solid");
            heart.classList.add("active");
        }

        button.addEventListener("click", () => {
        heart.classList.toggle("fa-regular");
        heart.classList.toggle("fa-solid");
        heart.classList.toggle("active");

        if (heart.classList.contains("active")) {
            wishlistItems.push(product);
            showWishlistToast(product, "added");
        } else {
            const wishlistIndex = wishlistItems.findIndex(
                item => item.name === product.name
            );
            if (wishlistIndex !== -1) {
                wishlistItems.splice(wishlistIndex, 1);
                showWishlistToast(product, "removed")
            }
        }
        localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
        renderWishlist();
    });
});

const searchIput = document.querySelector("#search-input");
const productCards = document.querySelectorAll("#featured-products .product-card");
const noResults = document.querySelector(".no-results");

searchIput.addEventListener("input", () => {
    const searchValue = searchIput.value.toLowerCase();
    let visibleProducts = 0;
    productCards.forEach(card => {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        if (productName.includes(searchValue)) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none"
        }
    });
    if (visibleProducts === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
});
renderCart();

sortProducts.addEventListener("change", () => {
    if (sortProducts.value === "default") {
        defaultProducts.forEach(product => {
            productsGrid.appendChild(product);
        });
        return;
    }
    const products = Array.from(
        productsGrid.querySelectorAll(".product-card")
    );
    if (sortProducts.value === "low-high") {
        products.sort((a, b) => {
            return Number(a.dataset.price) - Number(b.dataset.price);
        });
    }
    if (sortProducts.value === "high-low") {
        products.sort((a, b) => {
            return Number(b.dataset.price) - Number(a.dataset.price);
        });
    }
    products.forEach(product => {
        productsGrid.appendChild(product);
    });
});

let toastTimer;

function showToast(product) {
    clearTimeout(toastTimer);
    toastImage.src = product.image;
    toastImage.alt = product.name;

    toastMessage.textContent = `${product.name} added to your cart.`;
    toast.classList.add("active");
    toastTimer = setTimeout(() => {
        toast.classList.remove("active");
    }, 2500);
};

const wishlistBtn = document.querySelector(".wishlist-btn1");
const wishlistSidebar = document.querySelector(".wishlist-sidebar");
const closeWishlist = document.querySelector(".close-wishlist");
const wishlistContent = document.querySelector(".wishlist-items");
const wishlistCount = document.querySelector(".wishlist-count");
const emptyWishlist = document.querySelector(".empty-wishlist");

wishlistBtn.addEventListener("click", () => {
    wishlistSidebar.classList.add("active");
    cartOverlay.classList.add("active");
});

closeWishlist.addEventListener("click", () => {
    wishlistSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", () => {
    wishlistSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
});

function renderWishlist() {
    wishlistContent.innerHTML = "";
    wishlistCount.textContent = wishlistItems.length;
    if (wishlistItems.length === 0) {
        emptyWishlist.style.display = "flex";
    } else {
        emptyWishlist.style.display = "none";
    } 
    wishlistItems.forEach((product, index) => {
        const wishlistItem = document.createElement("div");
        wishlistItem.classList.add("wishlist-item");
        wishlistItem.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
            <div class="wishlist-item-info">
            <h4>${product.name}</h4>
            <p>${product.price}</p>
            <button class="move-to-cart">
            <i class="fa-solid fa-cart-shopping"></i>
            Move to Cart
            </button>
            </div>
            <button class="remove-wishlist">
            <i class="fa-solid fa-trash"></i>
            </button>
            `;
            const removeBtn = wishlistItem.querySelector(".remove-wishlist");
            const moveToCartBtn = wishlistItem.querySelector(".move-to-cart");
            removeBtn.addEventListener("click", () => {
                const wishlistIndex = wishlistItems.findIndex(
                    item => item.name === product.name
                );
                if (wishlistIndex !== -1) {
                    wishlistItems.splice(wishlistIndex, 1);
                }
                localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
                renderWishlist();
                updateWishlistButtons();
            });
            wishlistContent.appendChild(wishlistItem);
            moveToCartBtn.addEventListener("click", () => {
                const cartIndex = cartItems.findIndex (
                    item => item.name === product.name
                );
                if (cartIndex !== -1) {
                    cartItems[cartIndex].quantity++;
                } else {
                    cartItems.push ({
                        ...product,
                        quantity: 1
                    });
                    }
                    const wishlistIndex =  wishlistItems.findIndex(
                        item => item.name == product.name
                    );
                    if (wishlistIndex !== -1) {
                        wishlistItems.splice(wishlistIndex, 1);
                    }
                    localStorage.setItem("cart", JSON.stringify(cartItems));
                    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
                    renderCart();
                    renderWishlist();
                    showToast(product, "moved");
                    updateWishlistButtons();
            });
    });
}

let wishlistToastTimer;
const wishlistToast = document.querySelector(".wishlist-toast");
const wishlistToastImage = document.querySelector(".wishlist-toast-image");
const wishlistToastMessage =  document.querySelector(".wishlist-toast-message");
const wishlistToastTitle = document.querySelector(".wishlist-toast-text h4");

function showWishlistToast (product, action) {
    clearTimeout(wishlistToastTimer);
    wishlistToastImage.src = product.image;
    wishlistToastImage.alt = product.name;

    if (action === "added") {
        wishlistToastTitle.textContent = "Added to Wishlist";
        wishlistToastMessage.textContent = `${product.name} added to your wishlist.`;
    } else {
         wishlistToastTitle.textContent = "Removed from Wishlist";
         wishlistToastMessage.textContent = `${product.name} removed from your wishlist.`;
    }
    wishlistToast.classList.add("active");
    wishlistToastTimer = setTimeout(() => {
        wishlistToast.classList.remove("active");
    }, 2500); 
};

function updateWishlistButtons() {
    wishlist.forEach((button) => {
        const productCard = button.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent;
        const heart = button.querySelector("i");

        const existsInWishlist = wishlistItems.some(
            item => item.name === productName
        );

        if (existsInWishlist) {
            heart.classList.remove("fa-regular");
            heart.classList.add("fa-solid");
            heart.classList.add("active");
        } else {
            heart.classList.remove("fa-solid");
            heart.classList.remove("active");
            heart.classList.add("fa-regular");
        }

    });

}

function addProductToCart(product) {
    const existingProduct = cartItems.find(item => item.name === product.name);
    if (existingProduct) {
        existingProduct.quantity++;
        showToast(existingProduct);
    } else {
        cartItems.push(product);
        showToast(product);
    }
    renderCart();
}

const quickViewOverlay = document.querySelector(".quick-view-overlay");
const quickView = document.querySelector(".quick-view");
const closeQuickView = document.querySelector(".close-quick-view");
const productClickAreas =  document.querySelectorAll(".product-click-area");
const quickViewImage = document.querySelector(".quick-view-product-image");
const quickViewTitle = document.querySelector(".quick-view-title");
const quickViewPrice = document.querySelector(".quick-view-price");
const quickViewAddCart = document.querySelector(".quick-view-add-cart");
const quickViewFeatures = document.querySelector(".quick-view-features");
const features = {
    "MacBook Air M2": [
        "Apple M2 Chip",
        "13.6-inch Liquid Retina Display",
        "8GB Unified Memory",
        "256GB SSD Storage",
        "Up to 18 Hours Battery Life"
    ],

    "Sony WH-1000XM5": [
        "Industry-Leading Noise Cancelling",
        "30 Hours Battery Life",
        "Hi-Res Audio",
        "Multipoint Bluetooth Connection",
        "Fast USB-C Charging"
    ],

    "iPhone 17 Pro": [
        "A19 Pro Chip",
        "6.3-inch Super Retina XDR Display",
        "48MP Triple Camera System",
        "Titanium Design",
        "256GB Storage"
    ],

    "Galaxy Watch 6": [
        "1.5-inch AMOLED Display",
        "Advanced Health Tracking",
        "GPS & Bluetooth Connectivity",
        "Up to 40 Hours Battery Life",
        "Water Resistant 5ATM"
],

        "Logitech G Pro X": [
        "Mechanical GX Switches",
        "RGB LIGHTSYNC Lighting",
        "Aircraft-Grade Aluminum Body",
        "Detachable USB Cable",
        "Designed for Esports"
],

    "Play Station 5 Controller": [
        "Adaptive Triggers",
        "Haptic Feedback",
        "Built-in Microphone",
        "USB-C Charging",
        "Wireless Bluetooth Connection"
]
};

productClickAreas.forEach(area => {
    area.addEventListener("click", () => {
        const productCard = area.closest(".product-card");
        const productImage = productCard.querySelector("img").src;
        const productTitle = productCard.querySelector("h3").textContent.trim();
        const productPrice = productCard.querySelector(".price").textContent;
        quickViewImage.src = productImage;
        quickViewTitle.textContent = productTitle;
        quickViewPrice.textContent = productPrice;
        const currentProductFeatures = features[productTitle];
        quickViewFeatures.innerHTML = "";
        currentProductFeatures.forEach(feature => {
            const li = document.createElement("li");
            li.textContent = feature;
            quickViewFeatures.appendChild(li);
        });
        quickViewOverlay.classList.add("active");
    });
});
 closeQuickView.addEventListener("click", () => {
    quickViewOverlay.classList.remove("active");
 });

 quickViewOverlay.addEventListener("click", (e) => {
    if (e.target === quickViewOverlay) {
        quickViewOverlay.classList.remove("active");
    }
 });

 quickViewAddCart.addEventListener("click", () => {
    const product = {
        name: quickViewTitle.textContent,
        price: quickViewPrice.textContent,
        image: quickViewImage.src,
        quantity: 1
    };
    addProductToCart(product);
    quickViewOverlay.classList.remove("active");
 });

const newsletterForm = document.querySelector(".newsletter-form");
const newsletterInput = newsletterForm.querySelector("input");
const newsltetterMessage = document.querySelector(".newsletter-message");

newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (newsletterInput.value.trim() === "" || !newsletterInput.checkValidity()) {
        newsltetterMessage.textContent = "Please enter a valid email address.";
        newsltetterMessage.classList.add("error-message");
    } else {
        newsltetterMessage.textContent = "";
        newsltetterMessage.classList.remove("error-message");
    }
    newsletterForm.reset()
  
});

renderWishlist();
updateWishlistButtons();