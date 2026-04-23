 import cartIcon from "../assets/shopping-cart.png";

const Navbar = ({ cartCount, goToCart }) => {
  return (
    <div className="navbar bg-base-100 shadow-sm">

      <div className="navbar-start">
        <a className="btn btn-ghost text-4xl font-bold text-[#4F39f6]">
          DigiTools
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-4 font-semibold">
          <li><a>Products</a></li>
          <li><a>Features</a></li>
          <li><a>Pricing</a></li>
          <li><a>Testimonials</a></li>
          <li><a>FAQ</a></li>
        </ul>
      </div>

      <div className="navbar-end flex gap-5 items-center">

        
        <div className="relative cursor-pointer" onClick={goToCart}>
          <img src={cartIcon} alt="cart" className="w-6 h-6" />

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              {cartCount}
            </span>
          )}
        </div>

        <a>Login</a>
        <a className="btn bg-blue-800 text-white">Get Started</a>
      </div>

    </div>
  );
};

export default Navbar;