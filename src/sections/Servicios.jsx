import { motion } from "framer-motion";

const servicios = [
  {
    titulo: "Herramientas Eléctricas",
    descripcion: "Taladros, sierras, pulidoras y más de las mejores marcas.",
    icono: "🔌",
  },
  {
    titulo: "Pinturas y Acabados",
    descripcion:
      "Gran variedad de colores y materiales para tu hogar o negocio.",
    icono: "🎨",
  },
  {
    titulo: "Materiales de Construcción",
    descripcion:
      "Cemento, ladrillos, tuberías y todo lo necesario para construir.",
    icono: "🏗️",
  },
];

export default function Servicios() {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-900 text-center">
      <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-10">
        Nuestros Servicios
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {servicios.map((s, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition"
          >
            <div className="text-5xl mb-4">{s.icono}</div>
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
              {s.titulo}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{s.descripcion}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
