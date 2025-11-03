// ✅ server.js — Servidor Node para enviar pedidos a Printful
const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config(); // 🔹 Carga variables del archivo .env

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🧾 Lista de productos y variantes (usando sync_variant_id de Printful)
const productos = [
  // --- 👕 GLITCH-SHIRT ---
  { nombre: 'GLITCH-SHIRT / Black / S', variant_id: 5035555313 },
  { nombre: 'GLITCH-SHIRT / Black / M', variant_id: 5035555314 },
  { nombre: 'GLITCH-SHIRT / Black / L', variant_id: 5035555315 },
  { nombre: 'GLITCH-SHIRT / Black / XL', variant_id: 5035555316 },
  { nombre: 'GLITCH-SHIRT / Purple / S', variant_id: 5035555317 },
  { nombre: 'GLITCH-SHIRT / Purple / M', variant_id: 5035555318 },
  { nombre: 'GLITCH-SHIRT / Purple / L', variant_id: 5035555319 },
  { nombre: 'GLITCH-SHIRT / Purple / XL', variant_id: 5035555320 },
  { nombre: 'GLITCH-SHIRT / Dark Chocolate / S', variant_id: 5035555321 },
  { nombre: 'GLITCH-SHIRT / Dark Chocolate / M', variant_id: 5035555322 },
  { nombre: 'GLITCH-SHIRT / Dark Chocolate / L', variant_id: 5035555323 },
  { nombre: 'GLITCH-SHIRT / Dark Chocolate / XL', variant_id: 5035555324 },
  { nombre: 'GLITCH-SHIRT / Dark Heather / S', variant_id: 5035555325 },
  { nombre: 'GLITCH-SHIRT / Dark Heather / M', variant_id: 5035555326 },
  { nombre: 'GLITCH-SHIRT / Dark Heather / L', variant_id: 5035555327 },
  { nombre: 'GLITCH-SHIRT / Dark Heather / XL', variant_id: 5035555328 },
  { nombre: 'GLITCH-SHIRT / Heliconia / S', variant_id: 5035555329 },
  { nombre: 'GLITCH-SHIRT / Heliconia / M', variant_id: 5035555330 },
  { nombre: 'GLITCH-SHIRT / Heliconia / L', variant_id: 5035555331 },
  { nombre: 'GLITCH-SHIRT / Heliconia / XL', variant_id: 5035555332 },
  { nombre: 'GLITCH-SHIRT / Charcoal / S', variant_id: 5035555333 },
  { nombre: 'GLITCH-SHIRT / Charcoal / M', variant_id: 5035555334 },
  { nombre: 'GLITCH-SHIRT / Charcoal / L', variant_id: 5035555335 },
  { nombre: 'GLITCH-SHIRT / Charcoal / XL', variant_id: 5035555336 },
  { nombre: 'GLITCH-SHIRT / Military Green / S', variant_id: 5035555337 },
  { nombre: 'GLITCH-SHIRT / Military Green / M', variant_id: 5035555338 },
  { nombre: 'GLITCH-SHIRT / Military Green / L', variant_id: 5035555339 },
  { nombre: 'GLITCH-SHIRT / Military Green / XL', variant_id: 5035555340 },
  { nombre: 'GLITCH-SHIRT / Azalea / S', variant_id: 5035555341 },
  { nombre: 'GLITCH-SHIRT / Azalea / M', variant_id: 5035555342 },
  { nombre: 'GLITCH-SHIRT / Azalea / L', variant_id: 5035555343 },
  { nombre: 'GLITCH-SHIRT / Azalea / XL', variant_id: 5035555344 },
  { nombre: 'GLITCH-SHIRT / Sport Grey / S', variant_id: 5035555345 },
  { nombre: 'GLITCH-SHIRT / Sport Grey / M', variant_id: 5035555346 },
  { nombre: 'GLITCH-SHIRT / Sport Grey / L', variant_id: 5035555347 },
  { nombre: 'GLITCH-SHIRT / Sport Grey / XL', variant_id: 5035555348 },

  // --- 🧥 GLITCH-HOODIE ---
  { nombre: 'GLITCH HOODIE / Black / S', variant_id: 5035842493 },
  { nombre: 'GLITCH HOODIE / Black / M', variant_id: 5035842495 },
  { nombre: 'GLITCH HOODIE / Black / L', variant_id: 5035842498 },
  { nombre: 'GLITCH HOODIE / Black / XL', variant_id: 5035842500 },
  { nombre: 'GLITCH HOODIE / Dark Heather / S', variant_id: 5035842502 },
  { nombre: 'GLITCH HOODIE / Dark Heather / M', variant_id: 5035842505 },
  { nombre: 'GLITCH HOODIE / Dark Heather / L', variant_id: 5035842507 },
  { nombre: 'GLITCH HOODIE / Dark Heather / XL', variant_id: 5035842509 },
  { nombre: 'GLITCH HOODIE / Charcoal / S', variant_id: 5035842512 },
  { nombre: 'GLITCH HOODIE / Charcoal / M', variant_id: 5035842514 },
  { nombre: 'GLITCH HOODIE / Charcoal / L', variant_id: 5035842515 },
  { nombre: 'GLITCH HOODIE / Charcoal / XL', variant_id: 5035842516 },
  { nombre: 'GLITCH HOODIE / Graphite Heather / S', variant_id: 5035842517 },
  { nombre: 'GLITCH HOODIE / Graphite Heather / M', variant_id: 5035842518 },
  { nombre: 'GLITCH HOODIE / Graphite Heather / L', variant_id: 5035842519 },
  { nombre: 'GLITCH HOODIE / Graphite Heather / XL', variant_id: 5035842520 },
  { nombre: 'GLITCH HOODIE / Military Green / S', variant_id: 5035842521 },
  { nombre: 'GLITCH HOODIE / Military Green / M', variant_id: 5035842522 },
  { nombre: 'GLITCH HOODIE / Military Green / L', variant_id: 5035842523 },
  { nombre: 'GLITCH HOODIE / Military Green / XL', variant_id: 5035842524 },
  { nombre: 'GLITCH HOODIE / Sport Grey / S', variant_id: 5035842525 },
  { nombre: 'GLITCH HOODIE / Sport Grey / M', variant_id: 5035842526 },
  { nombre: 'GLITCH HOODIE / Sport Grey / L', variant_id: 5035842527 },
  { nombre: 'GLITCH HOODIE / Sport Grey / XL', variant_id: 5035842528 },
];

// 🧩 Página principal con formulario para enviar pedido
app.get("/", (req, res) => {
  const opciones = productos
    .map(p => `<option value="${p.variant_id}">${p.nombre}</option>`)
    .join("");

  res.send(`
    <h1>🛍️ Enviar Pedido a Printful</h1>
    <form action="/send-order" method="POST" style="font-family:sans-serif;max-width:400px">
      <label><b>Producto:</b></label><br/>
      <select name="variant_id" style="width:100%;padding:6px;margin:6px 0">${opciones}</select><br/>
      
      <label><b>Cantidad:</b></label><br/>
      <input name="quantity" type="number" min="1" required style="width:100%;padding:6px;margin:6px 0"/><br/>
      
      <button type="submit" style="padding:8px 16px;background:#222;color:#fff;border:none;cursor:pointer">Enviar a Printful</button>
    </form>
  `);
});

// 📦 Ruta para enviar pedidos a Printful
app.post("/send-order", async (req, res) => {
  const { variant_id, quantity } = req.body;

  try {
    const response = await axios.post(
      "https://api.printful.com/orders",
      {
        recipient: {
          name: "Cliente de prueba",
          address1: "Calle Falsa 123",
          city: "Madrid",
          country_code: "ES",
          zip: "28001"
        },
        items: [
          { sync_variant_id: parseInt(variant_id), quantity: parseInt(quantity) } // ✅ aquí usamos sync_variant_id
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.PRINTFUL_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

   res.send(`
  <h2>✅ Pedido enviado correctamente a Printful</h2>
  <pre>${JSON.stringify(response.data, null, 2)}</pre>
  <a href="/">⬅️ Volver al formulario</a>
`);
  } catch (error) {
    console.error("Error enviando pedido:", error.response?.data || error.message);
    res.status(500).send({
      success: false,
      message: "❌ Error enviando pedido",
      details: error.response?.data || error.message
    });
  }
});

// 🚀 Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🖥️ Servidor corriendo en http://localhost:${PORT}`);
});
