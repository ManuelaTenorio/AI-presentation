export default function AIPresentation() {
  const sections = [
    {
      title: "What is Artificial Intelligence?",
      text: "Artificial Intelligence is a technology that allows machines to simulate human intelligence, solve problems, recognize patterns, and make decisions.",
      icon: "🤖",
    },
    {
      title: "How Does AI Learn?",
      text: "AI learns from data. It analyzes information, identifies patterns, and improves through repetition and training.",
      icon: "🧠",
    },
    {
      title: "Machine Learning Types",
      text: "Supervised Learning, Unsupervised Learning, and Reinforcement Learning are the main ways AI systems are trained.",
      icon: "📚",
    },
    {
      title: "Real World Examples",
      text: "Netflix, Spotify, TikTok, Google Maps, and ChatGPT all use AI to personalize experiences and predictions.",
      icon: "🌎",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden font-sans scroll-smooth">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-cyan-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 blur-3xl rounded-full" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-cyan-400 font-bold text-xl tracking-widest">
            AI.LEARN
          </h1>

          <div className="flex gap-6 text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-cyan-400 transition">
              AI
            </a>
            <a href="#learning" className="hover:text-cyan-400 transition">
              Learning
            </a>
            <a href="#examples" className="hover:text-cyan-400 transition">
              Examples
            </a>
            <a href="#quiz" className="hover:text-cyan-400 transition">
              Quiz
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <div className="animate-pulse text-cyan-400 text-sm uppercase tracking-[8px] mb-6">
          FUTURE OF TECHNOLOGY
        </div>

        <h1 className="text-5xl md:text-7xl font-black leading-tight max-w-5xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text">
          HOW DOES
          <br />
          ARTIFICIAL INTELLIGENCE
          <br />
          LEARN?
        </h1>

        <p className="max-w-2xl text-gray-300 mt-8 text-lg leading-relaxed">
          Discover how machines learn from data, recognize patterns, and become smarter through experience.
        </p>

        <a
          href="#about"
          className="mt-10 px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition text-black font-bold shadow-[0_0_25px_rgba(34,211,238,0.7)]"
        >
          Start Presentation
        </a>
      </section>

      {/* Cards Section */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Understanding Artificial Intelligence
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {sections.map((section, index) => (
              <div
                key={index}
                className="group p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400/50 transition duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-6">{section.icon}</div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition">
                  {section.title}
                </h3>

                <p className="text-gray-300 leading-relaxed text-lg">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Learning Flow */}
      <section id="learning" className="relative z-10 py-28 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
            How AI Learns
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg mb-20 leading-relaxed">
            Artificial Intelligence learns by analyzing large amounts of data, identifying patterns, and improving predictions over time.
          </p>

          <div className="grid md:grid-cols-4 gap-6 items-center">
            {[
              'Collect Data',
              'Train the Model',
              'Recognize Patterns',
              'Make Predictions',
            ].map((step, index) => (
              <div
                key={index}
                className="relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition"
              >
                <div className="text-cyan-400 text-5xl font-black mb-4">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-bold">{step}</h3>

                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 text-cyan-400 text-4xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machine Learning Types */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            Types of Machine Learning
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-400/20 rounded-3xl p-8 hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                Supervised Learning
              </h3>
              <p className="text-gray-300 leading-relaxed">
                The AI learns using labeled data. It receives examples with correct answers and improves over time.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-400/20 rounded-3xl p-8 hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                Unsupervised Learning
              </h3>
              <p className="text-gray-300 leading-relaxed">
                The AI identifies patterns and relationships without labeled answers.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-400/20 rounded-3xl p-8 hover:scale-105 transition duration-300">
              <h3 className="text-2xl font-bold text-pink-400 mb-4">
                Reinforcement Learning
              </h3>
              <p className="text-gray-300 leading-relaxed">
                The AI learns through rewards and mistakes, improving decisions through experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section id="examples" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">
            AI in Everyday Life
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['Netflix', 'Spotify', 'TikTok', 'Google Maps', 'ChatGPT'].map(
              (app, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
                >
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="font-bold text-lg">{app}</h3>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section id="quiz" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-white/5 border border-white/10 rounded-[40px] p-12 backdrop-blur-xl">
          <div className="text-6xl mb-8">🧠</div>

          <h2 className="text-5xl font-black mb-8">
            Quick Quiz
          </h2>

          <p className="text-xl text-gray-300 mb-10">
            What does AI need to learn?
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <button className="p-5 rounded-2xl border border-white/10 bg-black/40 hover:bg-cyan-500 hover:text-black transition font-bold text-lg">
              Data
            </button>

            <button className="p-5 rounded-2xl border border-white/10 bg-black/40 hover:bg-cyan-500 hover:text-black transition font-bold text-lg">
              Magic
            </button>

            <button className="p-5 rounded-2xl border border-white/10 bg-black/40 hover:bg-cyan-500 hover:text-black transition font-bold text-lg">
              Random Guesses
            </button>

            <button className="p-5 rounded-2xl border border-white/10 bg-black/40 hover:bg-cyan-500 hover:text-black transition font-bold text-lg">
              Luck
            </button>
          </div>

          <p className="text-cyan-400 mt-10 text-lg">
            Correct answer: Data ✔
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-14 text-center border-t border-white/10 text-gray-400">
        <h3 className="text-2xl font-bold text-white mb-4">
          Artificial Intelligence learns just like humans:
        </h3>

        <p className="text-lg max-w-3xl mx-auto">
          through data, experience, practice, and continuous improvement.
        </p>

        <div className="mt-10 text-cyan-400 uppercase tracking-[6px] text-sm">
          Presentation by Manuela
        </div>
      </footer>
    </div>
  );
}
