const clients = [
  "Google",
  "Microsoft",
  "Amazon",
  "Infosys",
  "TCS",
  "Wipro",
];

export default function Clients() {
  return (
    <section id="clients" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Trusted by Leading Companies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {clients.map((client) => (
           <div
  key={client}
  className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8 text-center"
>
              <h3 className="text-2xl font-semibold text-gray-700">
                {client}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}