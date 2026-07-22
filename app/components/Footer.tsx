export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h3 className="text-2xl font-bold">
          Accredian Enterprise
        </h3>

        <p className="mt-3 text-gray-400">
          Empowering organizations through modern learning.
        </p>

        <div className="mt-6 flex justify-center gap-6">
          <a href="#">About</a>
          <a href="#">Programs</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
        </div>

        <p className="mt-8 text-gray-500 text-sm">
          © 2026 Accredian Enterprise. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}