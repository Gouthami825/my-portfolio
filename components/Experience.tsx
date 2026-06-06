export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-6 py-20 scroll-mt-24"
    >
      <h2 className="text-5xl font-bold text-center mb-14">
        Experience
      </h2>

      <div className="bg-white rounded-3xl shadow-lg p-10 border border-gray-200">

        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
          <div>
            <h3 className="text-3xl font-bold text-gray-900">
              AI Engineer Intern
            </h3>

            <p className="text-blue-600 font-medium mt-1">
              Helios AI Labs
            </p>
          </div>

          <div className="text-gray-500 mt-2 md:mt-0">
            2026 | Siddipet, India
          </div>
        </div>

        {/* Project 1 */}
        <div className="mb-8">
          <h4 className="text-2xl font-semibold text-gray-900 mb-3">
            Vectorless RAG Pipeline
          </h4>

          <ul className="space-y-3 text-gray-700 leading-7">
            <li>
              • Built a Vectorless RAG Pipeline using Groq LLM,
              EasyOCR, and structured JSON to query scanned
              academic PDFs without vector databases.
            </li>

            <li>
              • Enabled accurate document retrieval and
              question-answering over unstructured PDF content
              without embedding-based search.
            </li>
          </ul>
        </div>

        {/* Project 2 */}
        <div>
          <h4 className="text-2xl font-semibold text-gray-900 mb-3">
            Voice Bridge – Multilingual Translation System
          </h4>

          <ul className="space-y-3 text-gray-700 leading-7">
            <li>
              • Developed a multilingual translation system
              integrating Google ASR, googletrans, and gTTS
              into a speech-to-speech pipeline supporting
              100+ languages.
            </li>

            <li>
              • Enabled real-time voice input, language
              detection, translation, and audio output in a
              seamless end-to-end pipeline.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}