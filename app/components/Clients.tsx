import Image from "next/image";

const companies = [
  { name: "Google", logo: "/google.png" },
  { name: "Microsoft", logo: "/microsoft.png" },
  { name: "Amazon", logo: "/amazon.png" },
  { name: "Infosys", logo: "/infosys.png" },
  { name: "TCS", logo: "/tcs.png" },
  { name: "Wipro", logo: "/wipro.png" },
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-extrabold text-center text-gray-900">
          Trusted by Leading Companies
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Our enterprise learning solutions empower organizations worldwide.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">

          {companies.map((company) => (
            <div
              key={company.name}
              className="group bg-white rounded-2xl p-8 shadow-lg border border-transparent hover:border-blue-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex items-center justify-center"
            >
              <Image
                src={company.logo}
                alt={company.name}
                width={160}
                height={70}
                className="object-contain grayscale group-hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}