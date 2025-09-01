const addProductForm = document.getElementById("addProductForm");

addProductForm.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value.trim();
  const image = document.getElementById("productImage").value.trim();

  if(name === "" || price === "" || image === ""){
    Swal.fire({
      icon: "error",
      title: "Missing Data",
      text: "Please fill in all fields"
    });
    return;
  }

  const newProduct = {
    name: name,
    price: parseFloat(price),
    image: image
  };

  
  if(window.opener && window.opener.addNewProduct){
    window.opener.addNewProduct(newProduct);
  } else {
    
    const extraProducts = JSON.parse(localStorage.getItem("extraProducts")) || [];
    extraProducts.push(newProduct);
    localStorage.setItem("extraProducts", JSON.stringify(extraProducts));
  }

  Swal.fire({
    icon: "success",
    title: "Product Added",
    text:`${name} has been added successfully!`
  });

  addProductForm.reset();
});





const toggleBtn = document.getElementById("theme-toggle");
const icon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", function (e) {
  e.preventDefault();
  document.body.classList.toggle("dark-mode");

  // تبديل الأيقونة
  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});
