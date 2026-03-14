import { useEffect, useState } from "react";

function Product({ cartItems, setCartItems }) {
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
    <div className="max-w-full mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-6 mt-24">
      {products.map((product) => {
        const cartItem = cartItems?.find((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
          >
            <img
              src={product.thumbnail}
              alt={product.title} 
              className="w-full h-48 object-cover hover:scale-105 transition duration-300"
            />

            <div className="p-4">
              <h2 className="font-semibold text-lg line-clamp-1">
                {product.title}
              </h2>

              <p className="text-green-600 font-bold text-xl mt-2">
                ${product.price}
              </p>

              <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                {product.description}
              </p>
              {!cartItem ? (
                <button
                  onClick={() => handleAddbtn(product)}
                  className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900"
                >
                  Add to Cart
                </button>
               ) : (
                <div className="mt-4 flex items-center justify-center gap-4 bg-gray-100 py-2 rounded-lg">
                  <button
                    onClick={() => decreaseQty(product.id)}
                    className="px-3 py-1 bg-black text-white rounded"
                  >
                    -
                  </button>

                  <span className="font-bold">{cartItem.qty}</span>

                  <button
                    onClick={() => increaseQty(product.id)}
                    className="px-3 py-1 bg-black text-white rounded"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Product;
