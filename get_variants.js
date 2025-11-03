const axios = require("axios");
require("dotenv").config();

async function obtenerProductos() {
  try {
    const response = await axios.get("https://api.printful.com/store/products", {
      headers: {
        "Authorization": `Bearer ${process.env.PRINTFUL_API_KEY}`,
      },
    });

    const productos = response.data.result;

    for (const producto of productos) {
      console.log(`\n🧾 Producto: ${producto.name}`);
      console.log(`ID: ${producto.id}`);
      console.log("Variantes:");

      const resVariantes = await axios.get(`https://api.printful.com/store/products/${producto.id}`, {
        headers: {
          "Authorization": `Bearer ${process.env.PRINTFUL_API_KEY}`,
        },
      });

      resVariantes.data.result.sync_variants.forEach(v => {
        console.log(`  - ${v.name} → sync_variant_id: ${v.id}`);
      });
    }

  } catch (error) {
    console.error("❌ Error:", error.response?.data || error.message);
  }
}

obtenerProductos();
