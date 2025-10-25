import "./App.css";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Products from "./sections/Products";
import Servicios from "./sections/Servicios";

function App() {
  return (
    <div className="font-sans bg-gray-200">
      <Hero />
      <Servicios />
      <Products />
      <Contact />
    </div>
  );
}

export default App;
