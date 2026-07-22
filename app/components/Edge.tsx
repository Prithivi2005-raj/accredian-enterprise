const features = [
  {
    title: "Industry Experts",
    desc: "Learn directly from experienced professionals.",
  },
  {
    title: "Hands-on Projects",
    desc: "Work on real-world enterprise use cases.",
  },
  {
    title: "Flexible Learning",
    desc: "Online programs designed for working professionals.",
  },
  {
    title: "Career Support",
    desc: "Dedicated mentors and placement assistance.",
  },
];

export default function Edge() {
  return (
    <section className="py-20 bg-gray-100">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Accredian?
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {features.map((item) => (
            <div
                key={item.title}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8"
             >
              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}