// ============================================================================
// 1. BUSCADOR DE PRODUCTOS
// ============================================================================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const productCards = document.querySelectorAll(".product-card");

function filterCards() {
    const searchValue = searchInput.value.toLowerCase();

    productCards.forEach(card => {
        const name = card.querySelector(".product-card__name").textContent.toLowerCase();

        if (name.includes(searchValue)) {
            card.classList.remove("hiding");
            card.style.display = "block";
        } else {
            card.classList.add("hiding");
            setTimeout(() => {
                if (card.classList.contains("hiding")) {
                    card.style.display = "none";
                }
            }, 300);
        }
    });
}

// Buscar al escribir
searchInput.addEventListener("input", filterCards);

// Buscar con el botón
searchBtn.addEventListener("click", filterCards);


// ============================================================================
// 2. CARRITO (contador + abrir/cerrar panel)
// ============================================================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".product-card__btn");

updateCartCount();

function updateCartCount() {
    cartCount.textContent = cart.length;
}

function animateButton(button) {
    button.style.transform = "scale(.92)";
    setTimeout(() => button.style.transform = "scale(1)", 120);
}

addToCartButtons.forEach(btn => {
    btn.addEventListener("click", e => {
        const card = e.target.closest(".product-card");

        const product = {
            id: card.dataset.id,
            name: card.dataset.name,
            price: Number(card.dataset.price),
            img: card.dataset.img
        };

        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        animateButton(e.target);
    });
});


// ============================================================================
// 3. PANEL LATERAL DEL CARRITO
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
    const cartButton = document.querySelector(".header__cart");
    const cartPanel = document.getElementById("cartPanel");
    const closeCart = document.getElementById("closeCartBtn");

    if (!cartButton || !cartPanel || !closeCart) {
        console.warn("Falta algún elemento del carrito.");
        return;
    }

    // ABRIR PANEL
    cartButton.addEventListener("click", e => {
        e.preventDefault();
        cartPanel.classList.add("open");
    });

    // CERRAR PANEL
    closeCart.addEventListener("click", () => {
        cartPanel.classList.remove("open");
    });

    // CERRAR AL HACER CLICK FUERA
    document.addEventListener("click", e => {
        const clickDentroPanel = cartPanel.contains(e.target);
        const clickEnIcono = cartButton.contains(e.target);

        if (!clickDentroPanel && !clickEnIcono) {
            cartPanel.classList.remove("open");
        }
    });


    // ============================================================================
    // 4. BOTÓN DEL HERO → Scroll hacia productos
    // ============================================================================

    const btnScroll = document.getElementById("btnScrollProducts");
    const productsSection = document.getElementById("products");

    if (btnScroll && productsSection) {
        btnScroll.addEventListener("click", () => {
            productsSection.scrollIntoView({ behavior: "smooth" });
        });
    }
});


 
