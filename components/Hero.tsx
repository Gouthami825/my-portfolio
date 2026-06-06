// import Image from "next/image";

// export default function Hero() {
//   return (
//     <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-br from-blue-50 via-white to-purple-100">

//       <Image
//         src="/profile.jpg"
//         alt="Gouthami"
//         width={220}
//         height={220}
//         className="rounded-full shadow-2xl border-4 border-white mb-8 object-cover"
//       />

//       <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
//         Hello, I'm Gouthami
//       </h1>

//       <p className="mt-4 text-xl md:text-2xl text-gray-600">
//         AI/ML Engineer | Generative AI Enthusiast
//       </p>

//       <p className="mt-6 max-w-3xl text-lg text-gray-500 leading-8">
//         Aspiring AI/ML Engineer specializing in Generative AI, NLP,
//         RAG Systems, FastAPI, and Machine Learning. Passionate about
//         building intelligent applications and transforming innovative
//         ideas into impactful AI solutions.
//       </p>

//       <div className="mt-10 flex flex-wrap gap-4 justify-center">

//         <a
//           href="#projects"
//           className="px-6 py-3 rounded-lg bg-black text-white hover:bg-gray-800 transition"
//         >
//           View Projects
//         </a>

//         <a
//           href="/resume.pdf"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
//         >
//           Resume
//         </a>

//         <a
//           href="https://github.com/Gouthami825"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
//         >
//           GitHub
//         </a>

//         <a
//           href="https://www.linkedin.com/in/gouthami-bamandla-168040312"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
//         >
//           LinkedIn
//         </a>

//       </div>

//     </section>
//   );
// }
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
    >
      <Image
        src="/profile.jpg"
        alt="Gouthami"
        width={200}
        height={200}
        className="rounded-full border-4 border-white shadow-xl mb-8"
      />

      <h1 className="text-5xl md:text-6xl font-bold mb-4">        
        Hello, I'm Gouthami
      </h1>

      <h2 className="text-xl md:text-2xl text-gray-700 mb-6">        
        AI/ML Engineer | Generative AI Enthusiast
      </h2>

      <p className="max-w-3xl text-lg text-gray-700 leading-8">        
        Aspiring AI/ML Engineer specializing in Generative AI, NLP, RAG
        Systems, FastAPI, and Machine Learning. Passionate about building
        intelligent applications and transforming innovative ideas into
        impactful AI solutions.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mt-10">
        <a
          href="#projects"
          className="px-8 py-4 bg-black text-white rounded-xl hover:opacity-90 transition"
        >
          View Projects
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 border border-gray-400 rounded-xl hover:bg-white transition"
        >
          Resume
        </a>

        <a
          href="https://github.com/Gouthami825"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 border border-gray-400 rounded-xl hover:bg-white transition"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/gouthami-bamandla-168040312"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 border border-gray-400 rounded-xl hover:bg-white transition"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}