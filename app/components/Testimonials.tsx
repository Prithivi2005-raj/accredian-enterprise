const testimonials = [
  {
    name: "Rahul Sharma",
    role: "HR Manager",
    review:
      "Excellent learning platform with practical AI & ML training. Our employees gained valuable real-world skills.",
  },
  {
    name: "Priya Verma",
    role: "Team Lead",
    review:
      "Very engaging sessions with experienced mentors. The hands-on projects made learning enjoyable and effective.",
  },
  {
    name: "Ankit Singh",
    role: "Software Engineer",
    review:
      "Accredian helped our team quickly upskill in modern technologies. Highly recommended for enterprise learning.",
  },
];

export default function Testimonials() {
  return (
    <section 
    id="testimonials"
    className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900">
          What Our Clients Say
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14 text-lg">
          Hear from professionals who transformed their careers with Accredian.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
            >
              {/* Stars */}
              <div className="text-yellow-400 text-xl mb-5">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-7 italic">
                "{item.review}"
              </p>

              {/* Divider */}
              <div className="w-16 h-1 bg-blue-600 rounded-full mt-6 mb-5"></div>

              {/* Name */}
              <h3 className="text-xl font-bold text-gray-900">
                {item.name}
              </h3>

              {/* Role */}
              <p className="text-blue-600 font-medium">
                {item.role}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}