const productsContainer = document.getElementById("products");

async function fetchProducts() {
  try {
   
    let response = await fetch("https://fakestoreapi.com/products");
    let products = await response.json();

    
    let params = new URLSearchParams(window.location.search);
    let title = params.get("title");
    let price = params.get("price");
    let desc = params.get("desc");
    let img = params.get("img");

    if (title && price && desc && img) {
      let newProduct = {
        title,
        price,
        description: desc,
        image: img
      };
      products.push(newProduct);
    }


    displayProducts(products);
  } catch (error) {
    productsContainer.innerHTML = `<p>Error fetching products.</p>`;
    console.error("Error:", error);
  }
}

function displayProducts(products) {
  productsContainer.innerHTML = "";

  for (let product of products) {
    let card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h2>${product.title}</h2>
      <p>${product.description.slice(0, 100)}...</p>
      <div class="price">$${product.price}</div>
    `;

    productsContainer.appendChild(card);
  }
}

fetchProducts();
