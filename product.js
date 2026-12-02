const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const product = products.find(function (item) {
    return item.id === id;
});

const detail = document.getElementById("product-detail");

if (product) {
    detail.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
            <h1>${product.name}</h1>
            <p class="price">${product.price}$</p>
            <p>Category: ${product.category}</p>
            <label for="quantity">Quantity:</label>
            <input type="number" id="quantity" value="1" min="1">
            <button class="add-button">Add to cart</button>
        </div>
    `;
} else {
    detail.innerHTML = "<p>Product not found.</p>";
}