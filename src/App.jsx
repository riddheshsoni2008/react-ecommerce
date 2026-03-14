import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/product";
import Mobile from "./pages/mobile.jsx";
import Leptop from "./pages/leptop.jsx";
import Headphone from "./pages/headphone.jsx";
import Accessories from "./pages/Accessories.jsx";
function App() {
  const [cartItems, setCartItems] = useState([]);
  const [openCart, setOpenCart] = useState(false);

  return (
    <BrowserRouter>
      <Navbar
        cartItems={cartItems}
        setCartItems={setCartItems}
        openCart={openCart}
        setOpenCart={setOpenCart}
      />

      <Routes>
        <Route
          path="/"
          element={<Home cartItems={cartItems} setCartItems={setCartItems} />}
        />
        <Route
          path="/product"
          element={
            <Products cartItems={cartItems} setCartItems={setCartItems} />
          }
        />

        <Route path="/mobile" element={<Mobile />} />
        <Route path="/leptop" element={<Leptop />} />
        <Route path="/headphone" element={<Headphone />} />
        <Route path="/Accessories" element={<Accessories />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
