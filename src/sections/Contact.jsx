import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contacto() {
  return (
    <section id="contacto" className="py-20 bg-gray-900 text-white px-6">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center text-yellow-400 mb-12"
      >
        Contáctanos
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Información de contacto */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-semibold text-yellow-400">
            ¡Estamos aquí para ayudarte!
          </h3>
          <p className="text-gray-300">
            Si tienes dudas o deseas hacer un pedido, contáctanos por teléfono,
            correo o visítanos en nuestra tienda.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="text-yellow-400" />
              <span>+57 310 840 1709</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-yellow-400" />
              <span>ferreteriaelmortinocali@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-yellow-400" />
              <span>Calle 45a #7N31 B/Popular, Cali, Colombia</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="text-yellow-400" />
              <span>
                Lunes a Viernes: 8:00 a.m. - 6:00 p.m. Sábados: 8:00 a.m. - 2:00
                p.m.
              </span>
            </div>
          </div>
        </motion.div>

        {/* Mapa */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl overflow-hidden shadow-lg border-2 border-yellow-400"
        >
          <iframe
            title="Ubicación Ferretería Moderna"
            src="https://www.google.com/maps?q=Calle+45a+%237N31+B%2Fpopular,+Cali,+Colombia&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>

      {/* Botón flotante centrado de WhatsApp */}
      <a
        href="https://wa.me/573108401709?text=¡Hola!%20Quiero%20hacer%20un%20pedido%20en%20Ferretería%20Mortino."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 z-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
          fill="currentColor"
          className="w-7 h-7"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 224.6 32 106.5 32 10.7 127.8 10.7 245.9c0 42.2 11 83.2 32 119.1L0 480l117.1-42.4c34.8 19 74.1 29.1 115.5 29.1h.1c118.1 0 213.9-95.8 213.9-213.9 0-58.6-23.1-114.4-65.7-156.7zm-156.3 319c-35.9 0-71.2-9.6-102-27.7l-7.3-4.3-69.4 25.1L81 343.1l-4.8-7.5c-19.3-30.2-29.5-65.2-29.5-101.5 0-104.2 84.8-189 189-189 50.5 0 97.9 19.7 133.6 55.4 35.6 35.6 55.4 83.1 55.4 133.5-.1 104.2-84.9 189.1-189.1 189.1zm104.7-139.8c-5.6-2.8-33.1-16.3-38.2-18.1-5.1-1.9-8.8-2.8-12.5 2.8s-14.4 18.1-17.7 21.9c-3.2 3.7-6.5 4.2-12.1 1.4s-23.6-8.7-44.9-27.8c-16.6-14.8-27.8-33.1-31-38.7-3.2-5.6-.3-8.6 2.4-11.4 2.5-2.5 5.6-6.5 8.3-9.7s3.7-5.6 5.6-9.3c1.9-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.1 31.5 11.6 13.2 4.2 25.2 3.6 34.7 2.2 10.6-1.6 33.1-13.5 37.8-26.6 4.7-13 4.7-24.1 3.2-26.6-1.3-2.4-5.1-3.8-10.6-6.6z" />
        </svg>
      </a>
    </section>
  );
}
