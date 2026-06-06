export default function Skills() {
  const skills = [
    "Python",
    "SQL",
    "PyTorch",
    "TensorFlow",
    "Scikit-Learn",
    "Transformers",
    "Pandas",
    "NumPy",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "OpenCV",
    "Docker",
    "Git",
    "GitHub",
    "RAG",
    "NLP",
    "Power BI",
  ];

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20">

      <h2 className="text-4xl font-bold text-center mb-10">
        Technical Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-gray-100 border rounded-full text-sm hover:bg-gray-200 transition"
          >
            {skill}
          </span>
        ))}
      </div>

    </section>
  );
}