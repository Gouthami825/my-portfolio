export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">

      <h2 className="text-4xl font-bold mb-4 text-center">
        Projects
      </h2>

      <p className="text-center text-gray-600 mb-12">
        AI, Machine Learning, Deep Learning, NLP, and Computer Vision projects.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

<div className="bg-white/60 backdrop-blur-md rounded-3xl shadow-lg p-8">          <h3 className="text-2xl font-semibold mb-3">
            Vectorless RAG Pipeline
          </h3>

          <p className="text-gray-700 leading-7">
            Built a Vectorless RAG Pipeline using Groq LLM, EasyOCR, and
            structured JSON to query scanned academic PDFs without using
            vector databases.
          </p>

          <p className="mt-4 text-sm font-medium text-blue-600">
            Python • Groq LLM • EasyOCR • NLP • RAG
          </p>
        </div>

        <div className="bg-white/70 rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold mb-3">
            Voice Bridge – Multilingual Translation System
          </h3>

          <p className="text-gray-700 leading-7">
            Developed a multilingual speech-to-speech translation system
            integrating Google ASR, googletrans, and gTTS supporting
            100+ languages.
          </p>

          <p className="mt-4 text-sm font-medium text-green-600">
            Python • Google ASR • googletrans • gTTS • NLP
          </p>
        </div>

        <div className="bg-white/70 rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold mb-3">
            Brain Tumor Detection System
          </h3>

          <p className="text-gray-700 leading-7">
            Developed a Brain Tumor Detection system using Deep Learning
            and CNN models on MRI scan images with approximately 95%
            prediction accuracy.
          </p>

          <p className="mt-4 text-sm font-medium text-purple-600">
            Python • TensorFlow • Keras • OpenCV • CNN • Streamlit
          </p>
        </div>

        <div className="bg-white/70 rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold mb-3">
            Forest Fire Detection
          </h3>

          <p className="text-gray-700 leading-7">
            Designed and trained a CNN model to classify fire and non-fire
            images, achieving 92%+ accuracy for early fire detection.
          </p>

          <p className="mt-4 text-sm font-medium text-red-600">
            Python • TensorFlow • Keras • OpenCV • CNN
          </p>
        </div>

      </div>

    </section>
  );
}