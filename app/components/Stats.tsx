import { FaUsers, FaGraduationCap, FaStar, FaBuilding } from "react-icons/fa";

const stats = [
  {
    icon: <FaBuilding className="text-4xl text-blue-600 mx-auto mb-4" />,
    value: "100+",
    label: "Enterprise Clients",
  },
  {
    icon: <FaUsers className="text-4xl text-blue-600 mx-auto mb-4" />,
    value: "50K+",
    label: "Learners",
  },
  {
    icon: <FaGraduationCap className="text-4xl text-blue-600 mx-auto mb-4" />,
    value: "95%",
    label: "Completion Rate",
  },
  {
    icon: <FaStar className="text-4xl text-blue-600 mx-auto mb-4" />,
    value: "4.8",
    label: "Average Rating",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Impact
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item) => (
           <div
                key={item.label}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8 text-center"
            >
              {item.icon}
              <h3 className="text-4xl font-bold text-blue-600">
                {item.value}
              </h3>
              <p className="mt-3 text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}