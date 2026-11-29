const productGrid = document.getElementById("product-grid");
const categoryFilter = document.getElementById("category-filter");

function renderProducts(list) {
    productGrid.innerHTML = "";

    if (list.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(function (product) {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price}$</p>
                <button class="add-button">Add to cart</button>
            </div>
        `;
    });
}

function filterProducts() {
    const selected = categoryFilter.value;
    
    if (selected === "all") {
        renderProducts(products);
    } else {
        const filtered = products.filter(function (product) {
            return product.category === selected;
        });
        renderProducts(filtered);
    }
}

categoryFilter.addEventListener("change", filterProducts);

const params = new URLSearchParams(window.location.search);
const urlCategory = params.get("category");

if (urlCategory) {
    categoryFilter.value = urlCategory;
}

filterProducts();