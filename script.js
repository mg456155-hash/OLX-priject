// -------------------- LOAD OR SET DEFAULT PRODUCTS --------------------
let products = JSON.parse(localStorage.getItem("products"));

if (!products) {
    products = [
        { name: "Mobile", price: 10000, url: "https://www.quikr.com/mobiles", category: "mobile" },
        { name: "Laptop", price: 30000, url: "https://www.quikr.com/electronics", category: "laptop" },
        { name: "Bike", price: 50000, url: "https://www.olx.in/bikes", category: "bike" }
    ];
    localStorage.setItem("products", JSON.stringify(products));
}

// -------------------- DISPLAY PRODUCTS --------------------
function displayProducts(list = products) {
    const productList = document.getElementById("product-list");
    const noResult = document.getElementById("noResult");

    productList.innerHTML = "";

    if (list.length === 0) {
        noResult.style.display = "block";
        return;
    }

    noResult.style.display = "none";

    list.forEach((product, index) => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <p>Category: ${product.category}</p>
            <a href="${product.url}" target="_blank">View</a><br><br>
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})" style="background:red;color:white;">Delete</button>
        `;

        productList.appendChild(div);
    });
}

// -------------------- SAVE TO LOCAL STORAGE --------------------
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

// -------------------- SEARCH FUNCTION --------------------
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

function performSearch() {
    const value = searchInput.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    displayProducts(filtered);
}

// Live Search
searchInput.addEventListener("input", performSearch);

// Enter Search
searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        performSearch();
    }
});

// Button Search
searchBtn.addEventListener("click", performSearch);

// -------------------- VOICE SEARCH --------------------
document.getElementById("voiceBtn").addEventListener("click", () => {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
        searchInput.value = event.results[0][0].transcript;
        performSearch();
    };

    recognition.start();
});

// -------------------- FILTER SYSTEM --------------------
document.getElementById("applyFilter").addEventListener("click", () => {
    const category = document.getElementById("categoryFilter").value;
    const min = Number(document.getElementById("minPrice").value);
    const max = Number(document.getElementById("maxPrice").value);

    let filtered = products;

    if (category !== "all") filtered = filtered.filter(p => p.category === category);
    if (min) filtered = filtered.filter(p => p.price >= min);
    if (max) filtered = filtered.filter(p => p.price <= max);

    displayProducts(filtered);
});

// -------------------- ADD PRODUCT (ADMIN ONLY) --------------------
document.getElementById("add-product-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("newProductName").value;
    const price = Number(document.getElementById("newProductPrice").value);
    const url = document.getElementById("newProductUrl").value;
    const category = document.getElementById("newProductCategory").value;

    products.push({ name, price, url, category });
    saveProducts();
    displayProducts();

    this.reset();
});

// -------------------- DELETE PRODUCT --------------------
function deleteProduct(index) {
    products.splice(index, 1);
    saveProducts();
    displayProducts();
}

// -------------------- EDIT PRODUCT --------------------
function editProduct(index) {
    const p = products[index];

    let newName = prompt("Enter new name:", p.name);
    let newPrice = prompt("Enter new price:", p.price);
    let newUrl = prompt("Enter new URL:", p.url);

    if (newName) p.name = newName;
    if (newPrice) p.price = Number(newPrice);
    if (newUrl) p.url = newUrl;

    saveProducts();
    displayProducts();
}

// -------------------- DARK/LIGHT MODE --------------------
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// -------------------- INITIAL DISPLAY --------------------
window.onload = () => displayProducts();
