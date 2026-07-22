import { FaUsers, FaBuilding, FaAward, FaGraduationCap } from "react-icons/fa";

const stats = [
  {
    icon: <FaBuilding className="text-5xl text-blue-600 mx-auto mb-5" />,
    number: "100+",
    title: "Enterprise Clients",
  },
  {
    icon: <FaUsers className="text-5xl text-blue-600 mx-auto mb-5" />,
    number: "50K+",
    title: "Professionals Trained",
  },
  {
    icon: <FaGraduationCap className="text-5xl text-blue-600 mx-auto mb-5" />,
    number: "1000+",
    title: "Learning Sessions",
  },
  {
    icon: <FaAward className="text-5xl text-blue-600 mx-auto mb-5" />,
    number: "95%",
    title: "Success Rate",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-extrabold text-center text-gray-900 mb-4">
  Trusted by Leading Enterprises
        </h2>

        <p className="text-center text-gray-600 mb-14">
          Empowering organizations with future-ready workforce training.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.title}
              className="
bg-white
rounded-2xl
p-8
shadow-lg
border
border-transparent
hover:border-blue-500
hover:shadow-2xl
hover:-translate-y-2
transition-all
duration-300
text-center
"
            >
              {item.icon}

              <h3 className="text-5xl font-extrabold text-blue-600 transition-transform duration-300 group-hover:scale-110">
                <h3 className="text-5xl font-extrabold text-blue-600 tracking-tight"> </h3>
                {item.number}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.title}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}