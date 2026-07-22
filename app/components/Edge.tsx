import {
  Brain,
  GraduationCap,
  Users,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: <Brain size={40} />,
    title: "AI-Powered Learning",
    desc: "Industry-focused AI & ML programs designed for enterprise teams.",
  },
  {
    icon: <GraduationCap size={40} />,
    title: "Expert Mentors",
    desc: "Learn from experienced professionals and industry leaders.",
  },
  {
    icon: <Users size={40} />,
    title: "Collaborative Training",
    desc: "Interactive workshops and real-world case studies for teams.",
  },
  {
    icon: <BadgeCheck size={40} />,
    title: "Proven Results",
    desc: "Track learning outcomes with measurable business impact.",
  },
];

export default function Edge() {
  return (
    <section id="edge" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-extrabold text-center text-gray-900">
          The Accredian Edge
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Empowering enterprises with innovative learning experiences.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div
              key={item.title}
              className="
group
bg-white
rounded-2xl
p-8
shadow-lg
hover:shadow-2xl
hover:-translate-y-2
transition-all
duration-300
border
border-gray-200
hover:border-blue-600
"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}