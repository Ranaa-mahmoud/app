import "./App.css";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import HowIt from "./components/HowIt";
import Testimonials from "./components/Testimonials";
import Home from "./pages/Home";
import ProductsApi from "./pages/ProductsApi";
import RenralDeals from "./pages/RenralDeals";

function App() {
  return (
    <>
      <Home />

      <RenralDeals /> 
           <HowIt />

<ProductsApi/>
      <Testimonials />
      <Contacts />
      <Footer />
    </>
  );
}

export default App;
