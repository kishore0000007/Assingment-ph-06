const Footer = () => {
  return (
    <footer className="bg-[#0b1220] text-gray-300">


<div className="max-w-6xl max-h-80 mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
  
  
  <div className="md:col-span-2">
    <h2 className="text-white text-2xl font-bold mb-4">DigiTools</h2>
    <p className="text-sm text-gray-400">
      Premium digital tools for creators, professionals, and businesses.
      Work smarter with our suite of powerful tools.
    </p>
  </div>

   
  <div>
    <h3 className="text-white font-semibold mb-4">Product</h3>
    <ul className="space-y-2 text-sm">
      <li className="hover:text-white cursor-pointer">Features</li>
      <li className="hover:text-white cursor-pointer">Pricing</li>
      <li className="hover:text-white cursor-pointer">Templates</li>
      <li className="hover:text-white cursor-pointer">Integrations</li>
    </ul>
  </div>

  
  <div>
    <h3 className="text-white font-semibold mb-4">Company</h3>
    <ul className="space-y-2 text-sm">
      <li className="hover:text-white cursor-pointer">About</li>
      <li className="hover:text-white cursor-pointer">Blog</li>
      <li className="hover:text-white cursor-pointer">Careers</li>
      <li className="hover:text-white cursor-pointer">Press</li>
    </ul>
  </div>

 
  <div>
    <h3 className="text-white font-semibold mb-4">Resources</h3>
    <ul className="space-y-2 text-sm">
      <li className="hover:text-white cursor-pointer">Documentation</li>
      <li className="hover:text-white cursor-pointer">Help Center</li>
      <li className="hover:text-white cursor-pointer">Community</li>
      <li className="hover:text-white cursor-pointer">Contact</li>
    </ul>
  </div>


  <div className="flex flex-col items-start md:items-end">
    <h3 className="text-white font-semibold mb-4">Social Links</h3>

    <div className="flex gap-3">
      <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 hover:bg-white hover:text-black cursor-pointer transition">
        F
      </div>
      <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 hover:bg-white hover:text-black cursor-pointer transition">
        T
      </div>
      <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 hover:bg-white hover:text-black cursor-pointer transition">
        X
      </div>
    </div>
  </div>
</div>


<div className="border-t border-gray-700">
  <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
    
    <p>© 2026 DigiTools. All rights reserved.</p>

    <div className="flex gap-6 mt-4 md:mt-0">
      <span className="hover:text-white cursor-pointer">Privacy Policy</span>
      <span className="hover:text-white cursor-pointer">Terms of Service</span>
      <span className="hover:text-white cursor-pointer">Cookies</span>
    </div>

  </div>
</div>

    </footer>
  );
};

export default Footer;