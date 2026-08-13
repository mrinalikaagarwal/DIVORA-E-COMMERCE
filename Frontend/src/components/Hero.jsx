function Hero() {
  return (
    <section className="bg-orange-50">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between">

        {/* Left Side */}
        <div className="md:w-1/2">

          <h1 className="text-5xl font-bold text-gray-800 leading-tight">
            Complete
            <span className="text-orange-600">
              {" "}Mehandi Poojan{" "}
            </span>
            Kits
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Buy complete pooja kits with premium quality products
            delivered directly to your home.
          </p>

          <div className="mt-8 flex gap-4">

            <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700">
              Shop Now
            </button>

            <button className="border border-orange-600 text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-100">
              Explore
            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1605379399642-870262d3d051?w=700"
            alt="Pooja Kit"
            className="rounded-xl shadow-lg w-[450px]"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;