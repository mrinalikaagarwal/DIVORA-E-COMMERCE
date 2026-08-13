const categories = [
  {
    name: "Pooja Kit",
    image: "https://via.placeholder.com/200?text=Pooja+Kit",
  },
  {
    name: "Hawan Samagri",
    image: "https://via.placeholder.com/200?text=Hawan",
  },
  {
    name: "Kumkum",
    image: "https://via.placeholder.com/200?text=Kumkum",
  },
  {
    name: "Dhoop",
    image: "https://via.placeholder.com/200?text=Dhoop",
  },
  {
    name: "Ghee",
    image: "https://via.placeholder.com/200?text=Ghee",
  },
  {
    name: "Diya",
    image: "https://via.placeholder.com/200?text=Diya",
  },
];

function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10">
          Shop by Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((item, index) => (
            <div
              key={index}
              className="bg-orange-50 rounded-xl shadow hover:shadow-xl transition duration-300 p-4 text-center cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-36 object-cover rounded-lg"
              />

              <h3 className="mt-4 font-semibold text-lg">
                {item.name}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
);
}

export default Categories;