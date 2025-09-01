const ProductURL_API = "https://dummyjson.com/products?limit=20 ";
const SearchURL_Api = "https://dummyjson.com/products/search?q= ";

const section3 = document.querySelector(".section3");
const empty = document.querySelector(".empty");
const form = document.querySelector("form");

const getproducts = async (url) => {
  const response = await fetch(url);
  const data = await response.json();

  if (data.products.length > 0) {
    displayProducts(data.products);
  } else {
    empty.style.display = "block";
  }
};

getproducts(ProductURL_API);

function displayProducts(products) {
  section3.innerHTML = "";
  products.forEach((product) => {
    const { availabilityStatus, price, thumbnail, title } = product;

    const productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.innerHTML = `
   <img src='${thumbnail}' alt='${title}'>
   <div class="product-info">
    <h3>${title}</h3>
    <span>
    ${price}
    </span>
    </div>
    <h3 class="availability">${availabilityStatus}</h3>
  `;
    section3.appendChild(productDiv);
  });
}


