import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Products() {
  // Por ahora usaremos un array local, luego se reemplaza con una API o base de datos.
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simulación temporal de productos (luego esto vendrá desde backend o archivo JSON)
    setProducts([
      {
        id: 1,
        name: "Cemento Portland",
        image: "/Argos-50KG.png",
      },
      {
        id: 2,
        name: "Varilla de Hierro",
        image: "/varillas-hierro.png",
      },
      {
        id: 3,
        name: "Pintura interior y exterior",
        image: "/Pintura-Viniltex-cuñete.jpg",
      },
      {
        id: 4,
        name: "Ladrillos y faroles",
        image: "/ladrillo común.jpg",
      },
      {
        id: 5,
        name: "Tubos PVC",
        image: "tubos-pvc.jpg",
      },
      {
        id: 6,
        name: "Arena de río",
        image: "arena-de-rio.jpg",
      },
    ]);
  }, []);

  return (
    <section className="py-20 bg-gray-50 text-gray-800" id="productos">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-yellow-500"
        >
          Explora nuestros productos
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-2xl font-semibold text-yellow-400 drop-shadow-lg">
                  {p.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
