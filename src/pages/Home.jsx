import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Product from "./product";
import { Link } from "react-router-dom";

function Home({ cartItems, setCartItems }) {
  const [products, setProducts] = useState([]);

  function handleAddbtn(product) {
    setCartItems((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  }

  function increaseQty(id) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  }

  function decreaseQty(id) {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  }

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);
  return (
    <div className="bg-gray-100 min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 text-center mt-2">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold"
        >
          Welcome to Rspire Store
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-lg"
        >
          Best Products • Best Prices • Fast Delivery
        </motion.p>

        <Link to="/product">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300"
          >
            Shop Now
          </motion.button>
        </Link>
      </section>

      <section className="p-10">  
        <h2 className="text-3xl font-bold mb-6 text-center">
          Shop by Category
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <Link to="/mobile">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3 className="font-bold text-lg cursor-pointer">Phones</h3>
            </motion.div>
          </Link>

          <Link to="/leptop">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3 className="font-bold text-lg cursor-pointer">Laptops</h3>
            </motion.div>
          </Link>

          <Link to="/headphone">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3 className="font-bold text-lg cursor-pointer">Headphones</h3>
            </motion.div>
          </Link>

          <Link to="/Accessories">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3 className="font-bold text-lg cursor-pointer">Accessories</h3>
            </motion.div>
          </Link>
        </div>
      </section>

      <section className="p-10 bg-white">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ scale: 1.05 }}
              className="border rounded-xl p-4 shadow hover:shadow-lg"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover rounded-lg"
              />

              <h3 className="mt-3 font-semibold">{product.title}</h3>

              <p className="text-gray-500 text-sm line-clamp-2">
                {product.description}
              </p>

              <p className="text-blue-600 font-bold mt-2">${product.price}</p>

              <button
                onClick={() => handleAddbtn(product)}
                className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
              >
                Add to Cart
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
