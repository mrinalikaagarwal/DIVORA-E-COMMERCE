function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-orange-500">
            Mehandi Poojan
          </h2>

          <p className="mt-4 text-gray-300">
            Complete pooja kits and premium pooja samagri delivered
            directly to your home.
          </p>
        </div>


        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>Home</li>
            <li>Products</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>


        {/* Customer Support */}
        <div>
          <h3 className="text-xl font-semibold">
            Customer Support
          </h3>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>Shipping Policy</li>
            <li>Return Policy</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>


        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold">
            Contact Us
          </h3>

          <p className="mt-4 text-gray-300">
            📞 +91 98765 43210
          </p>

          <p className="mt-2 text-gray-300">
            ✉️ support@mehandipoojan.com
          </p>
        </div>

      </div>


      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-400">
        © 2026 Mehandi Poojan. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;