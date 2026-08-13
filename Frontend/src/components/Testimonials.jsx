function Testimonials() {

  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      review:
        "Very good quality pooja kit. All items were packed properly.",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: 2,
      name: "Rahul Singh",
      review:
        "Complete pooja samagri available at one place. Delivery was fast.",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: 3,
      name: "Neha Joshi",
      review:
        "Products quality is amazing. Highly recommended.",
      rating: "⭐⭐⭐⭐⭐"
    }
  ];


  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center text-gray-800">
          Customer Reviews
        </h2>

        <p className="text-center text-gray-600 mt-3">
          What our customers say about us
        </p>


        <div className="grid md:grid-cols-3 gap-8 mt-10">

          {
            reviews.map((item) => (

              <div
                key={item.id}
                className="bg-orange-50 p-6 rounded-xl shadow-md"
              >

                <div className="text-xl">
                  {item.rating}
                </div>

                <p className="text-gray-600 mt-4">
                  "{item.review}"
                </p>


                <h3 className="font-bold text-gray-800 mt-5">
                  {item.name}
                </h3>

              </div>

            ))
          }

        </div>

      </div>

    </section>
  );
}


export default Testimonials;