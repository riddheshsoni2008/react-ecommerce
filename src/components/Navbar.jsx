import { Link } from "react-router-dom";

function Navbar({ cartItems, setCartItems, openCart, setOpenCart }) {
  function deleteItem(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <>
      <div className="fixed top-0 left-0 w-full bg-white shadow-md p-4 flex justify-around items-center z-50">
        <h1 className="text-4xl font-bold cursor-pointer">
          <span className="text-gray-800">Your</span>
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Logo
          </span>
        </h1>

        <ul className="flex gap-12 text-gray-600 font-medium text-2xl">
          <Link to="/">
            <li className="cursor-pointer hover:text-blue-500">Home</li>
          </Link>

          <Link to="/product">
            <li className="cursor-pointer hover:text-blue-500">Products</li>
          </Link>

          <Link to="/contact">
            <li className="cursor-pointer hover:text-blue-500">Contact</li>
          </Link>
        </ul>

        <div
          className="relative cursor-pointer text-4xl "
          onClick={() => setOpenCart(!openCart)}
        >
          🛒
          <span className="absolute -top-2 -right-2 px-2 bg-red-500 text-white text-xs rounded-full">
            {cartItems.length}
          </span>
        </div>
      </div>

      {openCart && (
        <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg p-5 overflow-y-auto z-50">
          <div className="flex justify-between flex-row-reverse">
            <button
              onClick={() => setOpenCart(false)}
              className="text-2xl font-bold"
            >
              X
            </button>

            <h2 className="text-xl font-bold">Your Cart</h2>
          </div>

          {cartItems.length === 0 && (
            <p className="text-gray-500 mt-4">Cart is empty</p>
          )}

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 mt-4 border-b pb-3 justify-between items-center"
            >
              <img
                src={item.thumbnail}
                className="w-16 h-16 object-cover rounded"
              />

              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-green-600 font-bold">${item.price}</p>
              </div>

              <button
                className="text-2xl hover:scale-110"
                onClick={() => deleteItem(item.id)}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default Navbar;
