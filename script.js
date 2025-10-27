
const precios = {
  guatemala: 299,
  realmadrid: 399,
  barcelona: 389,
  bayern: 379,
  intermiami: 369,
};

const loginSection = document.getElementById("login-section");
const appSection   = document.getElementById("app-section");
const userInput    = document.getElementById("user");
const passInput    = document.getElementById("pass");
const loginMsg     = document.getElementById("login-msg");
const btnLogin     = document.getElementById("btnLogin");

const selLiga      = document.getElementById("liga");
const chkNombre    = document.getElementById("extraNombre");
const chkParche    = document.getElementById("extraParche");
const chkCaja      = document.getElementById("extraCaja");
const cantidadInp  = document.getElementById("cantidad");
const notasTxt     = document.getElementById("notas");
const btnCalcular  = document.getElementById("btnCalcular");
const btnLimpiar   = document.getElementById("btnLimpiar");
const btnSalir     = document.getElementById("btnSalir");
const resumenDiv   = document.getElementById("resumen");


btnLogin.addEventListener("click", () => {
  const u = userInput.value.trim();
  const p = passInput.value.trim();

  if (u === "alumno" && p === "2025") {
    loginMsg.textContent = "";
    loginSection.classList.add("hidden");
    appSection.classList.remove("hidden");
    alert("¡Bienvenido, " + u + "! ✅");
  } else {
    loginMsg.textContent = "Credenciales incorrectas. Intenta de nuevo.";
  }
});


btnCalcular.addEventListener("click", () => {
  const liga = selLiga.value;
  const precioBase = precios[liga] || 0;

  let extras = 0;
  let extrasDetalle = [];

  if (chkNombre.checked) { extras += 50; extrasDetalle.push("Nombre/dorsal (+Q50)"); }
  if (chkParche.checked) { extras += 30; extrasDetalle.push("Parche especial (+Q30)"); }
  if (chkCaja.checked)   { extras += 25; extrasDetalle.push("Caja premium (+Q25)"); }


  const envioSeleccionado = document.querySelector('input[name="envio"]:checked').value;
  let costoEnvio = 0;
  let textoEnvio = "";

  switch (envioSeleccionado) {
    case "normal":
      costoEnvio = 25;
      textoEnvio = "Normal (Q25)";
      break;
    case "express":
      costoEnvio = 50;
      textoEnvio = "Exprés (Q50)";
      break;
    case "tienda":
      costoEnvio = 0;
      textoEnvio = "Recoger en tienda (Q0)";
      break;
    default:
      costoEnvio = 25;
      textoEnvio = "Normal (Q25)";
  }

  const cantidad = Math.max(1, parseInt(cantidadInp.value || "1", 10));
  const subtotal = (precioBase + extras) * cantidad;


  let descuento = 0;
  if (cantidad >= 3) {
    descuento = subtotal * 0.10;
  }

  const total = subtotal - descuento + costoEnvio;


  const precioLigaTxt = `Q${precioBase.toFixed(2)} x ${cantidad}`;
  const extrasTxt = extrasDetalle.length ? extrasDetalle.join(", ") : "Sin extras";
  const notas = (notasTxt.value || "—");

  resumenDiv.innerHTML = `
    <p><strong>Equipo:</strong> ${formateaLiga(liga)} — ${precioLigaTxt}</p>
    <p><strong>Extras:</strong> ${extrasTxt} (Q${extras.toFixed(2)})</p>
    <p><strong>Envío:</strong> ${textoEnvio} (Q${costoEnvio.toFixed(2)})</p>
    <p><strong>Descuento:</strong> Q${descuento.toFixed(2)}</p>
    <hr/>
    <p class="total"><strong>Total a pagar: Q${total.toFixed(2)}</strong></p>
    <p><strong>Notas:</strong> ${escapeHtml(notas)}</p>
  `;


  alert(`¡Gracias por tu pedido! Total: Q${total.toFixed(2)}`);
});

btnLimpiar.addEventListener("click", () => {
  selLiga.value = "guatemala";
  chkNombre.checked = false;
  chkParche.checked = false;
  chkCaja.checked = false;
  document.querySelector('input[name="envio"][value="normal"]').checked = true;
  cantidadInp.value = 1;
  notasTxt.value = "";
  resumenDiv.innerHTML = `<p>Selecciona opciones y presiona <strong>Calcular total</strong>.</p>`;
});

btnSalir.addEventListener("click", () => {
  appSection.classList.add("hidden");
  loginSection.classList.remove("hidden");
  userInput.value = "";
  passInput.value = "";
  loginMsg.textContent = "Sesión cerrada.";
});


function formateaLiga(key) {
  const mapa = {
    guatemala: "Guatemala",
    realmadrid: "Real Madrid",
    barcelona: "Barcelona",
    bayern: "Bayern",
    intermiami: "Inter Miami",
  };
  return mapa[key] || key;
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
