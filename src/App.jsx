import { useState } from "react";
import Navbar from "./assets/nebo.jsx"; 
import Banner from "./assets/Banner.jsx";
import SmallBanner from "./assets/smallBanner.jsx";
import MediumBanner from "./assets/mediumBanner.jsx";
import Card from "./assets/Card.jsx";
import Login from "./assets/login.jsx";
import Uo from "./assets/uo.jsx";
import SmallB from "./assets/mediumb.jsx";
import Footer from "./assets/footer.jsx";;
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const getModels = async () => {
  const res = await fetch("/models.json");
  return res.json();
};

const modelPromise = getModels();

function App() {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState("products");
  const [activeId, setActiveId] = useState(null);

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) {
        toast.info("Already in cart");
        return prev;
      }
      toast.success(`${item.title} added to cart 🛒`);
      return [...prev, item];
    });
    setActiveId(item.id);
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const removedItem = prev.find((item) => item.id === id);
      if (removedItem) {
        toast.error(`${removedItem.title} removed ❌`);
      }
      return prev.filter((item) => item.id !== id);
    });
    if (activeId === id) {
      setActiveId(null);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.info("Cart is empty");
      return;
    }
    toast.success("Checkout successful 🎉");
    setCart([]);
    setActiveId(null);
    setActiveTab("products");
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar
        cartCount={cart.length}
        goToCart={() => setActiveTab("cart")}
      />

      <Banner />
      <SmallBanner />

      <MediumBanner
        cartCount={cart.length}
        activeTab={activeTab}
        showCart={() => setActiveTab("cart")}
        showProducts={() => setActiveTab("products")}
      />

      {activeTab === "products" ? (
        <>
          <Card
            modelPromise={modelPromise}
            addToCart={addToCart}
            activeId={activeId}
          />
          <Login />
          <Uo />
          <SmallB />
        </>
      ) : (
        <div className="min-h-screen flex justify-center items-start bg-gray-100 p-6">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-6 mt-10">
            <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

            {cart.length === 0 ? (
              <p className="text-gray-500">No items in cart</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-4"
                  >
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-gray-500">
                        {item.price === 0 ? "Free" : `$${item.price}`}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="flex justify-between mt-6 font-semibold text-lg">
                  <span>Total:</span>
                  <span>${total}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full mt-6 bg-purple-600 text-white py-3 rounded-full hover:bg-purple-700 transition"
                >
                  Proceed To Checkout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;