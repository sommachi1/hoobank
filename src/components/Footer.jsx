import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Brand */}
        <div>
          <img 
            src="../assets/airbnb.png" 
            alt="Hoobank" 
            className="w-[124px] h-[32px]"
          />
          <p className="mt-3 text-sm max-w-sm">
            Secure and seamless payment solutions built for businesses and individuals.  
            Accept, manage, and track transactions with ease.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-white font-semibold">Quick Links</h3>
          <a href="/product" className="hover:text-white">Product</a>
          <a href="/solutions" className="hover:text-white">Solutions</a>
          <a href="/enterprise" className="hover:text-white">Enterprise</a>
          <a href="/pricing" className="hover:text-white">Pricing</a>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 hover:bg-blue-500 p-3 rounded-full text-white transition"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 hover:bg-blue-700 p-3 rounded-full text-white transition"
            >
              <FaFacebookF size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 hover:bg-pink-500 p-3 rounded-full text-white transition"
            >
              <FaInstagram size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Sommachi Empire. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
