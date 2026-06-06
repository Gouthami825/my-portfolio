export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white/70 rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center">
          Contact
        </h2>

        <div className="space-y-6 text-lg text-center">
          <p>📧 gouthamibamandla@gmail.com</p>

          <p>
            💼
            <a
              href="https://www.linkedin.com/in/gouthami-bamandla-168040312"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 ml-2 hover:underline"
            >
              LinkedIn Profile
            </a>
          </p>

          <p>
            💻
            <a
              href="https://github.com/Gouthami825"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 ml-2 hover:underline"
            >
              GitHub Profile
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}