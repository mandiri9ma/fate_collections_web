document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:3000/api/products")
    .then(response => response.json())
    .then(products => {
      const grid = document.getElementById("product-grid");
      products.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-md-4 col-sm-6";

        col.innerHTML = `
          <div class="product-card card h-100">
            <img src="${product.image}" class="card-img-top" alt="${product.title}">
            <div class="card-body text-center">
              <h5 class="card-title text-gold">${product.title}</h5>
              <p class="card-text text-light">${product.description}</p>
              <button class="btn btn-gradient">View Details</button>
            </div>
          </div>
        `;
        grid.appendChild(col);
      });
    })
    .catch(error => console.error("Error loading products:", error));
});
