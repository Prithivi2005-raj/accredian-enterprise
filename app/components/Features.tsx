export default function Features() {
  const features = [
    { title: "Custom Programs", desc: "Tailored learning paths for enterprises." },
    { title: "Expert Mentors", desc: "Learn directly from industry leaders." },
    { title: "Scalable Solutions", desc: "Grow seamlessly with your organization." },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <div key={i} className="p-8 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-4">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
