function WhyChooseUs() {

  const features = [
    {
      id: 1,
      title: "Premium Quality Products",
      description:
        "We provide high quality pooja items carefully selected for your rituals.",
      icon: "🪔"
    },
    {
      id: 2,
      title: "Complete Pooja Kits",
      description:
        "Get all required pooja samagri in one complete package.",
      icon: "📦"
    },
    {
      id: 3,
      title: "Fast Home Delivery",
      description:
        "Your pooja essentials delivered safely at your doorstep.",
      icon: "🚚"
    },
    {
      id: 4,
      title: "Trusted Service",
      description:
        "Thousands of customers trust our quality and service.",
      icon: "⭐"
    }
  ];


  return (
    <section className="bg-orange-50 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center text-gray-800">
          Why Choose Us?
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Everything you need for your sacred rituals
        </p>


        <div className="grid md:grid-cols-4 gap-6 mt-10">

          {
            features.map((item) => (

              <div
                key={item.id}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition"
              >

                <div className="text-4xl">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold mt-4 text-gray-800">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-3">
                  {item.description}
                </p>

              </div>

            ))
          }

        </div>

      </div>

    </section>
  );
}


export default WhyChooseUs;