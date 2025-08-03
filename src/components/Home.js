import React, { useState, useEffect } from 'react';
import { Code2, Users, Zap, ArrowRight, Github,Play, Sparkles, Target, Rocket, Heart, Coffee, Terminal } from 'lucide-react';

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentWord, setCurrentWord] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const words = ['innovate', 'collaborate', 'create', 'inspire', 'connect'];

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Typing animation
    const wordInterval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
        setIsTyping(true);
      }, 300);
    }, 2500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(wordInterval);
    };
  }, [words.length]);

  const features = [
    { icon: Code2, text: "Code Together", color: "from-blue-500 to-cyan-500" },
    { icon: Users, text: "Build Network", color: "from-purple-500 to-pink-500" },
    { icon: Zap, text: "Ship Faster", color: "from-orange-500 to-red-500" },
    { icon: Target, text: "Focus Mode", color: "from-green-500 to-emerald-500" }
  ];

  const technologies = [
    { name: 'React', icon: '⚛️', color: 'text-blue-400' },
    { name: 'Node.js', icon: '🟢', color: 'text-green-400' },
    { name: 'Python', icon: '🐍', color: 'text-yellow-400' },
    { name: 'TypeScript', icon: '🔷', color: 'text-blue-500' },
    { name: 'Docker', icon: '🐳', color: 'text-blue-300' },
    { name: 'AWS', icon: '☁️', color: 'text-orange-400' }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Enhanced Background Layers */}
      <div className="absolute inset-0">
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
        
        {/* Dynamic Gradient Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse opacity-70" style={{ animationDuration: '4s' }} />
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-l from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse opacity-60" style={{ animationDuration: '6s', animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-40 w-80 h-80 bg-gradient-to-t from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse opacity-50" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        
        {/* Trendy Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        {/* Floating Code Snippets */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { code: 'const dev = "amazing"', pos: 'top-16 left-16', color: 'text-purple-400/30' },
            { code: 'npm run build', pos: 'top-32 right-24', color: 'text-cyan-400/30' },
            { code: 'git commit -m "✨"', pos: 'bottom-40 left-20', color: 'text-green-400/30' },
            { code: 'docker compose up', pos: 'bottom-32 right-16', color: 'text-blue-400/30' },
            { code: 'yarn dev', pos: 'top-1/2 left-8', color: 'text-pink-400/30' }
          ].map((snippet, i) => (
            <div 
              key={i}
              className={`absolute ${snippet.pos} ${snippet.color} font-mono text-xs animate-bounce`}
              style={{ 
                animationDuration: `${3 + i * 0.5}s`,
                animationDelay: `${i * 0.3}s`
              }}
            >
              {snippet.code}
            </div>
          ))}
        </div>
        
        {/* Glassmorphism Elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl rotate-12 animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl -rotate-12 animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
      </div>

      {/* Interactive Mouse Glow */}
      <div 
        className="absolute w-96 h-96 bg-gradient-radial from-purple-400/20 via-blue-400/10 to-transparent rounded-full blur-3xl transition-all duration-500 ease-out pointer-events-none"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transform: 'translate3d(0, 0, 0)'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Hero Section */}
        <div className={`text-center transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Enhanced Logo */}
          <div className="mb-8 relative group">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-500 group-hover:rotate-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Code2 className="w-12 h-12 text-white relative z-10" />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500 animate-pulse" />
            <div className="absolute -inset-6 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-3xl blur-xl opacity-25 group-hover:opacity-50 transition-opacity duration-500 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          {/* Dynamic Title */}
          <h1 className="text-7xl md:text-9xl font-black mb-6 leading-tight">
            <span className="block bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent transform hover:scale-105 transition-transform duration-300">
              Dev
            </span>
            <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent transform hover:scale-105 transition-transform duration-300 delay-100">
              Connect
            </span>
          </h1>

          {/* Animated Subtitle */}
          <div className="h-20 mb-8 flex items-center justify-center">
            <p className="text-2xl md:text-3xl text-gray-300 font-light">
              Where developers{' '}
              <span className="inline-block min-w-[200px] text-left">
                <span className={`bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold transition-all duration-300 ${isTyping ? 'opacity-100' : 'opacity-0'}`}>
                  {words[currentWord]}
                </span>
              </span>
            </p>
          </div>

          {/* Enhanced Feature Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl transform hover:scale-105 transition-all duration-300 hover:bg-white/10 hover:border-white/20 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: `${0.8 + index * 0.1}s` }}
              >
                <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/90 text-sm font-medium">{feature.text}</p>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button className="group relative px-10 py-5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center gap-3">
                <Rocket className="w-5 h-5" />
                Launch Your Journey
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
            </button>
            
            <button className="group relative px-10 py-5 bg-black/50 backdrop-blur-sm border-2 border-white/20 text-white font-bold rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300 transform hover:scale-110 hover:-translate-y-2">
              <span className="flex items-center gap-3">
                <Play className="w-5 h-5" />
                Watch Demo
                <Sparkles className="w-5 h-5 animate-pulse" />
              </span>
            </button>
          </div>

          {/* Technology Stack */}
          <div className={`mb-12 transition-all duration-1000 delay-1200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-white/60 text-sm mb-4 uppercase tracking-widest">Built with modern tech</p>
            <div className="flex flex-wrap justify-center gap-4">
              {technologies.map((tech, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-105"
                >
                  <span className="text-lg">{tech.icon}</span>
                  <span className={`text-sm font-medium ${tech.color}`}>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Stats */}
          <div className={`flex flex-wrap justify-center gap-8 text-center transition-all duration-1000 delay-1400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { icon: Users, label: "Active Developers", value: "25K+", color: "text-purple-400" },
              { icon: Github, label: "Open Projects", value: "5.2K+", color: "text-blue-400" },
              { icon: Coffee, label: "Cups of Coffee", value: "∞", color: "text-orange-400" },
              { icon: Heart, label: "Success Stories", value: "1.8K+", color: "text-pink-400" }
            ].map((stat, index) => (
              <div key={index} className="group relative">
                <div className="flex flex-col items-center gap-2 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-105">
                  <stat.icon className={`w-8 h-8 ${stat.color} transform group-hover:scale-110 transition-transform duration-300`} />
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/60 uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className={`absolute bottom-8 transition-all duration-1000 delay-1600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="group flex flex-col items-center gap-3 text-white/50 hover:text-white/80 transition-colors duration-300 cursor-pointer">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-mono">Scroll to explore</span>
            </div>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1 group-hover:border-white/50 transition-colors duration-300">
              <div className="w-1 h-3 bg-gradient-to-b from-purple-400 to-cyan-400 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          >
            <div className={`w-2 h-2 rounded-full ${['bg-purple-400/30', 'bg-blue-400/30', 'bg-cyan-400/30', 'bg-pink-400/30'][Math.floor(Math.random() * 4)]}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;