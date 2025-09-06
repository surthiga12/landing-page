'use client';
import Image from 'next/image';
import type { NextPage } from 'next';

const Home: NextPage = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="bg-black/80 backdrop-blur-lg border-b border-purple-900/20 fixed w-full z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-violet-400 rounded-xl rotate-6 animate-glow-pulse"></div>
                <div className="absolute inset-0.5 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">N</span>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  <span className="gradient-text">Nipix</span>
                </h1>
                <p className="text-sm text-purple-400 animate-text-glow">Tech Evolution</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Courses', 'Programs', 'Blog', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-300 hover:text-purple-400 relative group"
                >
                  {item}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-purple-400 to-violet-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 animate-gradient-shift"></span>
                </a>
              ))}
              <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-violet-500 text-white rounded-lg hover:from-purple-500 hover:to-violet-400 transition-all duration-300 shadow-lg shadow-purple-500/25 animate-glow-pulse relative overflow-hidden group">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden min-h-screen flex items-center">
        {/* Advanced Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-black"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-r from-violet-600/30 to-blue-600/30 rounded-full mix-blend-screen filter blur-3xl animate-blob-delayed"></div>
          <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-gradient-to-r from-cyan-600/20 to-teal-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob-slow"></div>
        </div>
        
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 grid-background"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-6 px-4 py-1 bg-purple-900/30 backdrop-blur-sm rounded-full border border-purple-500/20 glass-effect">
                <span className="text-purple-400 animate-text-glow">🚀 Future of Tech Education</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Transform Your
                <span className="block mt-2 gradient-text">
                  Tech Journey
                </span>
              </h1>
              <p className="text-xl mb-8 text-gray-400 max-w-2xl">
                Master cutting-edge technologies with our innovative learning platform. Join a community of tech enthusiasts shaping the digital future.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-500 text-white rounded-lg hover:from-purple-500 hover:to-violet-400 transition-all duration-300 shadow-lg shadow-purple-500/25 animate-glow-pulse relative overflow-hidden group transform hover:scale-105">
                  <span className="relative z-10">Start Your Journey</span>
                  <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                <button className="px-8 py-4 glass-effect text-purple-400 rounded-lg border border-purple-500/20 hover:bg-purple-900/50 transition-all duration-300 transform hover:scale-105">
                  Watch Demo
                </button>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-8">
                <div className="text-center group cursor-pointer">
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-violet-400 text-transparent bg-clip-text group-hover:animate-text-glow">
                    50K+
                  </h3>
                  <p className="text-gray-400 group-hover:text-purple-300 transition-colors duration-300">Students</p>
                </div>
                <div className="text-center group cursor-pointer">
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-violet-400 text-transparent bg-clip-text group-hover:animate-text-glow">
                    100+
                  </h3>
                  <p className="text-gray-400 group-hover:text-purple-300 transition-colors duration-300">Courses</p>
                </div>
                <div className="text-center group cursor-pointer">
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-violet-400 text-transparent bg-clip-text group-hover:animate-text-glow">
                    95%
                  </h3>
                  <p className="text-gray-400 group-hover:text-purple-300 transition-colors duration-300">Success Rate</p>
                </div>
              </div>
            </div>
            
            <div className="relative hidden md:block">
              <div className="relative z-10 rounded-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-violet-500 opacity-20 group-hover:opacity-30 transition-opacity duration-300 animate-gradient-shift"></div>
                <div className="w-full h-[600px] bg-gradient-to-br from-purple-900 via-blue-900 to-violet-900 rounded-2xl flex items-center justify-center relative overflow-hidden neo-card transform hover:scale-105 transition-transform duration-300">
                  {/* Code Editor Simulation */}
                  <div className="absolute inset-4 bg-gray-900/80 rounded-lg border border-gray-700/50 glass-effect">
                    {/* Editor Header */}
                    <div className="flex items-center justify-between p-3 border-b border-gray-700/50">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse-delayed"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-slow"></div>
                      </div>
                      <div className="text-gray-400 text-sm font-mono">learning-platform.jsx</div>
                      <div className="w-6"></div>
                    </div>
                    
                    {/* Editor Content */}
                    <div className="p-4 font-mono text-sm leading-relaxed">
                      <div className="text-purple-400 mb-2">
                        <span className="text-blue-400">import</span> <span className="text-green-400">{'{ Learning }'}</span> <span className="text-blue-400">from</span> <span className="text-orange-400">&apos;./future&apos;</span>
                      </div>
                      <div className="text-gray-300 mb-1">
                        <span className="text-blue-400">const</span> <span className="text-yellow-400">TechEducation</span> = () =&gt; {'{'}
                      </div>
                      <div className="text-gray-300 ml-4 mb-1">
                        <span className="text-blue-400">return</span> (
                      </div>
                      <div className="text-gray-300 ml-8 mb-1">
                        &lt;<span className="text-red-400">Innovation</span>&gt;
                      </div>
                      <div className="text-gray-300 ml-12 mb-1">
                        &lt;<span className="text-green-400">Skills</span> <span className="text-yellow-400">level</span>=<span className="text-orange-400">&quot;expert&quot;</span> /&gt;
                      </div>
                      <div className="text-gray-300 ml-12 mb-1">
                        &lt;<span className="text-blue-400">Career</span> <span className="text-yellow-400">path</span>=<span className="text-orange-400">&quot;unlimited&quot;</span> /&gt;
                      </div>
                      <div className="text-gray-300 ml-8 mb-1">
                        &lt;/<span className="text-red-400">Innovation</span>&gt;
                      </div>
                      <div className="text-gray-300 ml-4">
                        )
                      </div>
                      <div className="text-gray-300">{'}'}</div>
                    </div>
                    
                    {/* Cursor Animation */}
                    <div className="absolute bottom-6 right-6 w-2 h-5 bg-white animate-pulse"></div>
                  </div>
                  
                  {/* Learning Progress Indicators */}
                  <div className="absolute top-8 right-8 bg-black/60 glass-effect rounded-lg p-3 border border-purple-500/30">
                    <div className="text-purple-400 text-xs font-semibold mb-2">LEARNING PROGRESS</div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <div className="text-white text-xs">JavaScript</div>
                        <div className="text-green-400 text-xs">95%</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                        <div className="text-white text-xs">React</div>
                        <div className="text-blue-400 text-xs">87%</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                        <div className="text-white text-xs">Python</div>
                        <div className="text-yellow-400 text-xs">73%</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Knowledge Nodes */}
                  <div className="absolute bottom-8 left-8 bg-black/60 glass-effect rounded-lg p-3 border border-violet-500/30">
                    <div className="text-violet-400 text-xs font-semibold mb-2">SKILL NETWORK</div>
                    <div className="flex space-x-2">
                      <div className="w-8 h-8 bg-purple-500/40 rounded-full flex items-center justify-center animate-float">
                        <span className="text-xs">🎯</span>
                      </div>
                      <div className="w-8 h-8 bg-blue-500/40 rounded-full flex items-center justify-center animate-float-delayed">
                        <span className="text-xs">📚</span>
                      </div>
                      <div className="w-8 h-8 bg-green-500/40 rounded-full flex items-center justify-center animate-float">
                        <span className="text-xs">💡</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-32 right-20 w-12 h-12 bg-violet-500/30 rounded-full glass-effect border border-violet-300/30 flex items-center justify-center animate-float-delayed">
                    <span className="text-xl">💡</span>
                  </div>
                  <div className="absolute bottom-24 left-20 w-14 h-14 bg-blue-500/30 rounded-lg glass-effect border border-blue-300/30 flex items-center justify-center animate-float">
                    <span className="text-xl">🚀</span>
                  </div>
                  <div className="absolute bottom-16 right-16 w-10 h-10 bg-pink-500/30 rounded-full glass-effect border border-pink-300/30 flex items-center justify-center animate-float-delayed">
                    <span className="text-lg">⭐</span>
                  </div>
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-violet-500 opacity-30 blur-3xl -z-10 animate-glow-pulse"></div>
              </div>
              
              {/* Floating Tech Icons */}
              <div className="absolute -right-4 top-10 bg-black/50 glass-effect p-4 rounded-xl border border-purple-500/20 animate-float">
                <div className="text-2xl">🚀</div>
                <p className="text-sm text-purple-400 mt-1">Advanced Tech</p>
              </div>

              <div className="absolute -left-4 bottom-10 bg-black/50 glass-effect p-4 rounded-xl border border-purple-500/20 animate-float-delayed">
                <div className="text-2xl">💡</div>
                <p className="text-sm text-purple-400 mt-1">Innovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Programs Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold mb-2">OUR FLAGSHIP PROGRAMS</p>
            <h2 className="text-3xl font-bold text-gray-900">Learn. Lead. Launch with Nipix</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🛠️", title: "Hands On", color: "blue", items: ["Practical learning experience", "Industry-relevant projects", "Real-world applications"] },
              { icon: "🎓", title: "Student Program", color: "yellow", items: ["Structured learning path", "Expert mentorship", "Career guidance"] },
              { icon: "💼", title: "Intern Program", color: "pink", items: ["Industry exposure", "Hands-on projects", "Job placement support"] }
            ].map((program, index) => (
              <div
                key={program.title}
                className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group neo-card transform hover:scale-105"
              >
                <div className={`w-16 h-16 bg-${program.color}-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-2xl">{program.icon}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{program.title}</h3>
                <ul className="space-y-3 text-gray-600">
                  {program.items.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
                <button className={`mt-6 w-full bg-${program.color}-600 text-white py-3 rounded-full hover:bg-${program.color}-700 transition-colors relative overflow-hidden group/btn transform hover:scale-105`}>
                  <span className="relative z-10">Learn More</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-4 gradient-text">Nipix Technology</h4>
              <p className="text-gray-400">Empowering students with cutting-edge technology education and practical skills for the future.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Programs</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Hands On</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Student Program</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Intern Program</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Certifications</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contact@nipix.tech</li>
                <li>+1 (888) NIPIX-TECH</li>
                <li>123 Education Avenue</li>
                <li>Tech Valley, CA 94025</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="bg-gray-800 p-2 rounded-full hover:bg-purple-600 transition-colors transform hover:scale-110" 
                  title="Twitter"
                >
                  <span className="text-white text-xl">🐦</span>
                </a>
                <a 
                  href="#" 
                  className="bg-gray-800 p-2 rounded-full hover:bg-purple-600 transition-colors transform hover:scale-110" 
                  title="LinkedIn"
                >
                  <span className="text-white text-xl">💼</span>
                </a>
                <a 
                  href="#" 
                  className="bg-gray-800 p-2 rounded-full hover:bg-purple-600 transition-colors transform hover:scale-110" 
                  title="Instagram"
                >
                  <span className="text-white text-xl">📷</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Nipix Technology. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;
