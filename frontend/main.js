const API = "http://localhost:3000";

let customerId = null;
let deliveryId = null;
let selectedProduct = null;

/* =========================
CREAR CLIENTE
========================= */

document.getElementById("create-customer").onclick = async () => {
  const name = document.getElementById("customer-name").value;
  const email = document.getElementById("customer-email").value;

  const res = await fetch(API + "/customers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });

  const data = await res.json();

  customerId = data.id;

  alert("Cliente creado ✔");
};


/* =========================
CREAR ENTREGA
========================= */

document.getElementById("create-delivery").onclick = async () => {
  const address = document.getElementById("delivery-address").value;
  const city = document.getElementById("delivery-city").value;

  const res = await fetch(API + "/deliveries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address, city })
  });

  const data = await res.json();

  deliveryId = data.id;

  alert("Entrega creada ✔");
};


/* =========================
CARGAR PRODUCTOS
========================= */

async function cargarProductos() {

  const res = await fetch(API + "/products");
  const products = await res.json();

  const container = document.getElementById("products");

  container.innerHTML = "";

  products.forEach(p => {

    const btn = document.createElement("button");

    btn.innerText = p.name + " - $" + p.price;

    btn.onclick = () => {

      selectedProduct = p;

      document.getElementById("wompi-checkout").disabled = false;

      alert("Producto seleccionado ✔");
    };

    container.appendChild(btn);

  });

}

cargarProductos();


/* =========================
PAGO WOMPI
========================= */

document.getElementById("wompi-checkout").onclick = async () => {

  const res = await fetch(API + "/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      productId: selectedProduct.id,
      customerId: customerId,
      deliveryId: deliveryId
    })
  });

  const data = await res.json();

  document.getElementById("wompi-result").innerText =
    "Transacción creada: " + data.id;

};