export default function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto px-6 py-20 scroll-mt-24"
    >
      <h2 className="text-5xl font-bold text-center mb-14">
        Education
      </h2>

      <div className="space-y-6">

        <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold mb-2">
            B.Tech – Computer Science & Engineering
          </h3>

          <p className="text-blue-600 font-medium">
            Megha Institute of Engineering and Technology for Women, Hyderabad
          </p>

          <p className="mt-2 text-gray-700">
            CGPA: 7.3 / 10 | 2021 – 2025
          </p>
        </div>

        <div className="bg-[#F3ECF8] rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold mb-2">
            Board of Intermediate Education (Class XII)
          </h3>

          <p className="text-blue-600 font-medium">
            SR Junior College, Karimnagar
          </p>

          <p className="mt-2 text-gray-700">
            85% | 2019 – 2021
          </p>
        </div>

        <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold mb-2">
            Secondary School Certificate (Class X)
          </h3>

          <p className="text-blue-600 font-medium">
            Geetha High School, Bejjanki
          </p>

          <p className="mt-2 text-gray-700">
            CGPA: 9.7 / 10 | 2019
          </p>
        </div>

      </div>
    </section>
  );
}