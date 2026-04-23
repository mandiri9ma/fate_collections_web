let token = "";

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.token) {
      token = data.token;
      document.getElementById("login-section").style.display = "none";
      document.getElementById("dashboard").style.display = "block";
      loadProducts();
    } else {
      alert("Login failed");
    }
  });
}

function loadProducts() {
  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then(products => {
      const list = document.getElementById("product-list");
      list.innerHTML = "";
      products.forEach(p => {
        list.innerHTML += `
          <div class="card bg-secondary text-light mb-2 p-2">
            <h5>${p.title}</h5>
            <p>${p.description}</p>
            <img src="${p.image}" class="img-fluid mb-2" />
            <button class="btn btn-sm btn-danger" onclick="deleteProduct('${p._id}')">Delete</button>
          </div>
        `;
      });
    });
}

function addProduct(event) {
  event.preventDefault();
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const image = document.getElementById("image").value;

  fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({ title, description, image })
  })
  .then(() => loadProducts());
}

function deleteProduct(id) {
  fetch(`http://localhost:5000/api/products/${id}`, {
    method: "DELETE",
    headers: { "Authorization": token }
  })
  .then(() => loadProducts());
}
