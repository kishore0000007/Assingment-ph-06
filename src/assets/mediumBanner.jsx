      const MediumBanner = ({ cartCount, activeTab, showCart, showProducts }) => {
  return (
    <div className="hero bg-base-200 mt-20">
      <div className="hero-content text-center">
        <div className="max-w-xl">

          <h1 className="text-4xl font-bold">
            Premium Digital Tools
          </h1>

          <div className="flex gap-4 justify-center mt-6">

            <button
              onClick={showProducts}
              className={`btn rounded-full px-6 ${
                activeTab === "products" ? "btn-primary text-white" : ""
              }`}
            >
              Products
            </button>

            <button
              onClick={showCart}
              className={`btn rounded-full px-6 ${
                activeTab === "cart" ? "btn-primary text-white" : ""
              }`}
            >
              Cart ({cartCount})
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default MediumBanner;