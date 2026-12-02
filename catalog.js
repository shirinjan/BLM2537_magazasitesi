const productGrid = document.getElementById("product-grid");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort");
const searchInput = document.getElementById("search");

function renderProducts(list) {
    productGrid.innerHTML = "";

    if (list.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(function (product) {
        productGrid.innerHTML += `
            <div class="product-card">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                </a>
                <p class="price">${product.price}$</p>
                <button class="add-button">Add to cart</button>
            </div>
        `;
    });
}

function updateProducts() {
    let list = products.slice();

    const selected = categoryFilter.value;
    const text = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    if (selected !== "all") {
        list = list.filter(function (product) {
            return product.category === selected;
        });
    }

    if (text !== "") {
        list = list.filter(function (product) {
            return product.name.toLowerCase().includes(text);
        });
    }

    if (sortValue === "price-asc") {
        list.sort(function (a, b) {
            return a.price - b.price;
        });
    } else if (sortValue === "price-desc") {
        list.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    renderProducts(list);
}


categoryFilter.addEventListener("change", updateProducts);
sortSelect.addEventListener("change", updateProducts);
searchInput.addEventListener("input", updateProducts);

const params = new URLSearchParams(window.location.search);
const urlCategory = params.get("category");

if (urlCategory) {
    categoryFilter.value = urlCategory;
}

updateProducts();