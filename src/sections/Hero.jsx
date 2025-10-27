export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center h-screen text-center text-white"
      style={{
        backgroundImage: "url('/ferreteria.jpeg')", // asegúrate que el nombre coincide
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Sombra suave solo para mejorar lectura del texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)] text-yellow-400">
          Ferretería El Mortiño
        </h1>
        <p className="mt-5 text-lg md:text-xl text-gray-100 font-medium">
          Especialistas en materiales de construcción — calidad, confianza y
          servicio.
        </p>
      </div>
    </section>
  );
}
