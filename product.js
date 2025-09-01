
const defaultProducts = [
  { name: "Concrete ", price: 1200, image: "images/an4.jpg" },
  { name: "Concrete ", price: 200, image: "images/an2.jpg" },
  { name: "Concrete ", price: 300, image: "images/an1.jpg" },
  { name: "Abtika Modern", price: 500, image: "images/an6.jpg" },
  { name: "Abtika Modern", price: 600, image: "images/an7.jpg" },
  { name: "Abtika Modern", price: 700, image: "images/an8.jpg" },
  { name: "Wood Table", price: 800, image: "images/an9.jpg" },
  { name: "Wood Table", price: 1200, image: "images/an10.jpg" },
  { name: "Wood Table", price: 2000, image: "images/an11.jpg" },
  { name: "Interior decor", price: 900, image: "images/an12.jpg" },
  { name: "Interior decor", price: 200, image: "images/an13.jpg" },
  { name: "Interior decor", price: 800, image: "images/an20.jpg" }
];


let products = [...defaultProducts, ...(JSON.parse(localStorage.getItem("extraProducts")) || [])];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("productSearch");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach((product, index) => {
    productList.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4">
        <div class="card border-0 m-0 h-100 product-card">
          <div class="card-img m-0 position-relative" style="height: 250px; overflow: hidden;">
            <img src="${product.image}" 
                 class="w-100 h-100" 
                 style="object-fit: cover;" 
                 alt="${product.name}">
            <div class="card-img-overlay d-flex flex-column justify-content-end p-0">
              <div class="overlay-content text-center">
                <button class="btn btn-success-hover p-1 p-lg-2 w-100" onclick="addToCart(${index})">Add to Cart</button>
                <button class="btn btn-danger-hover p-1 p-lg-2 w-100 mt-1" onclick="confirmRemove(${index})">Remove</button>
              </div>
            </div>
          </div>
          <div class="card-body d-flex flex-column bg-light">
            <h5 class="card-title text-center">${product.name}</h5>
            <p class="card-text d-flex justify-content-center gap-3 text-success ">
              $${product.price}
            </p>
          </div>
        </div>
      </div>
    `;
  });
}

displayProducts(products);

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  displayProducts(filteredProducts);
});

function addToCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(products[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  Swal.fire({
    icon: 'success',
    title: 'Added to Cart!',
    showConfirmButton: false,
    timer: 1500
  });
}

function confirmRemove(index) {
  Swal.fire({
    title: 'Are you sure?',
    text: "This will remove the product.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, remove it!'
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1);
      
      const updatedExtra = products.slice(defaultProducts.length);
      localStorage.setItem("extraProducts", JSON.stringify(updatedExtra));
      displayProducts(products);
      Swal.fire('Removed!', 'Product has been removed.', 'success');
    }
  });
}


window.addNewProduct = function(newProduct) {
  products.push(newProduct);

  
  const extraProducts = JSON.parse(localStorage.getItem("extraProducts")) || [];
  extraProducts.push(newProduct);
  localStorage.setItem("extraProducts", JSON.stringify(extraProducts));

  displayProducts(products);
};


// المود

const toggleBtn = document.getElementById("theme-toggle");
const icon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", function (e) {
  e.preventDefault();
  document.body.classList.toggle("dark-mode");

  
  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});
