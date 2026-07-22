export default function CAT() {
  return (
    <section id="cat" className="py-20 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold mb-12">CAT Framework</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="p-6 bg-white shadow rounded">
          <h3 className="text-xl font-semibold">Concept</h3>
          <p>Foundational knowledge for deep subject understanding.</p>
        </div>
        <div className="p-6 bg-white shadow rounded">
          <h3 className="text-xl font-semibold">Application</h3>
          <p>Practical implementation through real-world scenarios.</p>
        </div>
        <div className="p-6 bg-white shadow rounded">
          <h3 className="text-xl font-semibold">Tools</h3>
          <p>Resources and techniques for effective skill mastery.</p>
        </div>
      </div>
    </section>
  );
}
