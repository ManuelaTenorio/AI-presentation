import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import {
  Brain,
  Bot,
  Cpu,
  Database,
  Sparkles,
} from 'lucide-react';

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

export default function AIPresentation() {
  const [typedText, setTypedText] = useState('');
  const [terminalText, setTerminalText] = useState('');
  const [chatText, setChatText] = useState('');
  const [bootComplete, setBootComplete] = useState(false);

  const title = 'HOW DOES ARTIFICIAL INTELLIGENCE LEARN?';

  // CURSOR EFFECT
  useEffect(() => {
    const moveCursor = (e) => {
      document.documentElement.style.setProperty(
        '--cursor-x',
        `${e.clientX}px`
      );

      document.documentElement.style.setProperty(
        '--cursor-y',
        `${e.clientY}px`
      );
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  // BOOT
  useEffect(() => {
    setTimeout(() => {
      setBootComplete(true);
    }, 3500);
  }, []);

  // TYPING + TERMINAL
  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      setTypedText(title.slice(0, i));
      i++;

      if (i > title.length) {
        clearInterval(typing);
      }
    }, 45);

    const lines = [
      '> Initializing AI Core...',
      '> Loading neural systems...',
      '> Connecting machine learning...',
      '> Processing deep learning...',
      '> AI synchronized ✔',
    ];

    let line = 0;

    const terminal = setInterval(() => {
      setTerminalText(lines.slice(0, line + 1).join('\n'));

      line++;

      if (line >= lines.length) {
        clearInterval(terminal);
      }
    }, 900);

    const bot =
      'Artificial Intelligence learns using data, neural networks, algorithms, and continuous training.';

    let c = 0;

    const chatbot = setInterval(() => {
      setChatText(bot.slice(0, c));

      c++;

      if (c > bot.length) {
        clearInterval(chatbot);
      }
    }, 35);

    return () => {
      clearInterval(typing);
      clearInterval(terminal);
      clearInterval(chatbot);
    };
  }, []);

  const data = [
    { name: 'Day 1', learning: 15 },
    { name: 'Day 2', learning: 35 },
    { name: 'Day 3', learning: 60 },
    { name: 'Day 4', learning: 85 },
    { name: 'Day 5', learning: 98 },
  ];

  if (!bootComplete) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-cyan-400 font-mono text-lg sm:text-2xl relative overflow-hidden px-6">

        <div className="scanline"></div>

        <div className="space-y-5 text-center z-10">
          <p>INITIALIZING AI SYSTEM...</p>
          <p>LOADING NEURAL NETWORKS...</p>
          <p>CONNECTING DATABASE...</p>
          <p>ACCESS GRANTED ✔</p>
          <p>WELCOME MANUELA</p>
        </div>

      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth overflow-x-hidden font-sans relative">

      {/* BACKGROUND */}
      <div className="fixed inset-0 z-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-cyan-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-purple-500/10 blur-3xl rounded-full" />

        <div className="absolute inset-0 opacity-10 text-cyan-400 text-xs whitespace-pre-wrap leading-5 overflow-hidden p-5 md:p-10 font-mono">
          {Array(120)
            .fill('0101010101010101010101010101010101')
            .join('\n')}
        </div>

      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6 py-4">

          <h1 className="text-cyan-400 font-black tracking-[3px] md:tracking-[6px] text-sm md:text-base">
            AI.SYSTEM
          </h1>

          <div className="hidden md:flex gap-6 uppercase text-xs tracking-[3px]">
            <a href="#home">Home</a>
            <a href="#brain">Brain</a>
            <a href="#learning">Learning</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#terminal">Terminal</a>
            <a href="#future">Future</a>
          </div>

        </div>

      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center text-center px-4 md:px-6 py-24"
      >

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-cyan-400 uppercase tracking-[3px] md:tracking-[10px] text-xs sm:text-sm mb-6"
        >
          AI SYSTEM ACTIVE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-3xl sm:text-5xl md:text-8xl font-black leading-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text max-w-6xl min-h-[160px] md:min-h-[220px]"
        >

          {typedText}

          <span className="animate-pulse text-cyan-400">|</span>

        </motion.h1>

        <p className="max-w-3xl text-gray-300 text-base sm:text-lg md:text-2xl mt-8 md:mt-10 leading-relaxed">

          Artificial Intelligence simulates human learning through
          data, neural networks, pattern recognition,
          and continuous improvement.

        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 md:mt-14 w-full max-w-5xl">

          {[
            ['Machine Learning', '98%'],
            ['Neural Networks', '95%'],
            ['Automation', '99%'],
          ].map((item, index) => (

            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 backdrop-blur-xl hover:border-cyan-400 transition-all duration-500 glow"
            >

              <Cpu className="text-cyan-400 mb-5" size={45} />

              <div className="text-4xl md:text-5xl font-black text-cyan-400">
                {item[1]}
              </div>

              <p className="mt-4 text-gray-300 uppercase tracking-widest text-sm">
                {item[0]}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* AI VS HUMAN */}
      <section
        id="brain"
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center px-4 md:px-6 py-24"
      >

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black mb-16 text-center bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">

          AI vs Human Brain

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full">

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-xl"
          >

            <Brain className="text-cyan-400 mb-6" size={60} />

            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Human Brain
            </h3>

            <ul className="space-y-4 text-gray-300 text-base md:text-lg">
              <li>• Learns through experiences</li>
              <li>• Uses creativity</li>
              <li>• Emotional intelligence</li>
              <li>• Adapts naturally</li>
            </ul>

          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-xl"
          >

            <Bot className="text-cyan-400 mb-6" size={60} />

            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Artificial Intelligence
            </h3>

            <ul className="space-y-4 text-gray-300 text-base md:text-lg">
              <li>• Learns from massive data</li>
              <li>• Detects patterns instantly</li>
              <li>• Improves predictions</li>
              <li>• Automates complex tasks</li>
            </ul>

          </motion.div>

        </div>

      </section>

      {/* HOW AI LEARNS */}
      <section
        id="learning"
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center px-4 md:px-6 py-24"
      >

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black mb-16 text-center bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">

          How AI Learns

        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl w-full">

          {[
            {
              icon: <Database size={45} />,
              title: 'Collect Data',
              text: 'AI analyzes huge amounts of information.',
            },

            {
              icon: <Cpu size={45} />,
              title: 'Training',
              text: 'Algorithms learn patterns through repetition.',
            },

            {
              icon: <Brain size={45} />,
              title: 'Neural Networks',
              text: 'AI simulates interconnected brain systems.',
            },

            {
              icon: <Sparkles size={45} />,
              title: 'Prediction',
              text: 'AI predicts outcomes and improves continuously.',
            },
          ].map((item, index) => (

            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 backdrop-blur-xl"
            >

              <div className="text-cyan-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                {item.text}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* GRAPH */}
      <section

      id="dashboard"
  className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center px-4 md:px-6 py-24"
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center px-4 md:px-6 py-24"
      >

        <h2 className="text-3xl sm:text-5xl font-black mb-16 text-center bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">

          AI Learning Progress

        </h2>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-10 backdrop-blur-xl w-full max-w-5xl h-[300px] md:h-[500px]">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>

              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="learning"
                stroke="#22d3ee"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </section>

      {/* TERMINAL */}
      <section
        id="terminal"
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center px-4 md:px-6 py-24"
      >

        <div className="w-full max-w-5xl bg-black/70 border border-cyan-400/20 rounded-3xl overflow-hidden">

          <div className="flex items-center gap-2 bg-white/5 px-5 py-3 border-b border-white/10">

            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>

          </div>

          <div className="p-5 md:p-10 min-h-[250px] md:min-h-[350px]">

            <pre className="text-cyan-400 text-sm sm:text-base md:text-xl whitespace-pre-wrap leading-loose">
              {terminalText}
            </pre>

          </div>

        </div>

      </section>

      {/* CHATBOT */}
      <section
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center px-4 md:px-6 py-24"
      >

        <div className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-3xl p-5 md:p-8 backdrop-blur-xl">

          <div className="flex items-center gap-4 mb-8">

            <div className="w-14 h-14 rounded-full bg-cyan-400/20 flex items-center justify-center">
              <Bot className="text-cyan-400" />
            </div>

            <div>
              <h3 className="font-bold text-xl md:text-2xl">
                AI Assistant
              </h3>

              <p className="text-cyan-400 text-sm">
                Online now
              </p>
            </div>

          </div>

          <div className="space-y-6">

            <div className="bg-black/40 border border-white/10 rounded-2xl p-5 ml-auto max-w-[90%] md:max-w-[70%]">
              <p>How does AI learn?</p>
            </div>

            <div className="bg-cyan-400/10 border border-cyan-400/20 rounded-2xl p-5 max-w-[95%] md:max-w-[80%]">

              <p className="text-cyan-100 leading-relaxed">
                {chatText}
                <span className="animate-pulse">|</span>
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FINAL */}
      <section
        id="future"
        className="relative z-10 min-h-screen snap-start flex flex-col justify-center items-center text-center px-4 md:px-6 py-24"
      >

        <div className="absolute w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-400/10 blur-3xl rounded-full animate-pulse" />

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="w-36 h-36 md:w-52 md:h-52 rounded-full border border-cyan-400/30 flex items-center justify-center backdrop-blur-xl bg-cyan-400/5 shadow-[0_0_80px_rgba(34,211,238,0.3)] mb-12"
        >

          <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 animate-pulse" />

        </motion.div>

        <h2 className="text-3xl sm:text-5xl md:text-8xl font-black mb-10 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text">

          THE FUTURE IS AI

        </h2>

        <p className="max-w-4xl text-base sm:text-lg md:text-2xl text-gray-300 leading-relaxed">

          Artificial Intelligence is transforming healthcare,
          education, communication, robotics,
          cybersecurity, automation, and humanity itself.

        </p>

        <div className="mt-14 border border-cyan-400/20 bg-white/5 backdrop-blur-xl rounded-3xl px-6 md:px-10 py-6 max-w-3xl">

          <p className="text-cyan-300 text-base md:text-xl italic">

            “AI is not replacing humans.
            It is evolving with them.”

          </p>

        </div>

        <div className="absolute bottom-10 text-gray-500 uppercase tracking-[3px] md:tracking-[6px] text-xs md:text-sm">
          Presentation by Manuela
        </div>

      </section>

    </div>
  );
}