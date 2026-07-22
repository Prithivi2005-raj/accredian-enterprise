const testimonials = [
  {
    name: "Rahul Sharma",
    role: "HR Manager",
    review:
      "Excellent learning platform with practical AI training.",
  },
  {
    name: "Priya Verma",
    role: "Team Lead",
    review:
      "Very engaging sessions with experienced mentors.",
  },
  {
    name: "Ankit Singh",
    role: "Software Engineer",
    review:
      "Helped our team quickly upskill in modern technologies.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
             key={item.name}
             className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8"
            >
              <p>"{item.review}"</p>

              <h3 className="mt-6 font-bold">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.role}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}