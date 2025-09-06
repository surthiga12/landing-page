'use client';
import Image from 'next/image';
import type { NextPage } from 'next';

const Home: NextPage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Modern Navigation */}
      <nav className="bg-white/5 backdrop-blur-xl border-b border-white/10 fixed w-full z-50 shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="relative w-14 h-14 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-cyan-400 rounded-2xl rotate-3 animate-glow-pulse group-hover:rotate-6 transition-transform duration-300"></div>
                <div className="absolute inset-0.5 bg-slate-900 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">N</span>
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-200 text-transparent bg-clip-text">
                  Nipix
                </h1>
                <p className="text-sm text-purple-300 font-medium">Technology</p>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-8">
              {['About', 'Courses', 'Programs', 'Blog', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/80 hover:text-white relative group py-2 px-1 transition-all duration-300"
                >
                  {item}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </a>
              ))}
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-full hover:from-purple-500 hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transform hover:scale-105 font-semibold">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button className="p-2 text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative min-h-screen flex items-center">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full" style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}></div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="text-sm font-medium text-purple-300">🚀 Welcome to the Future of Learning</span>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="block text-white">Transform Your</span>
                  <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 text-transparent bg-clip-text animate-gradient-x">
                    Tech Career
                  </span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-white/80 max-w-2xl leading-relaxed">
                  Master cutting-edge technologies with our innovative learning platform. Join thousands of students building the digital future.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-full hover:from-purple-500 hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transform hover:scale-105 font-semibold text-lg">
                  Start Learning Today
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 font-semibold text-lg">
                  Watch Demo
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center group">
                  <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text group-hover:scale-110 transition-transform duration-300">
                    50K+
                  </h3>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">Active Students</p>
                </div>
                <div className="text-center group">
                  <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text group-hover:scale-110 transition-transform duration-300">
                    200+
                  </h3>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">Expert Courses</p>
                </div>
                <div className="text-center group">
                  <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text group-hover:scale-110 transition-transform duration-300">
                    98%
                  </h3>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">Success Rate</p>
                </div>
              </div>
            </div>
            
            {/* Right Content - Interactive Dashboard */}
            <div className="relative hidden lg:block">
              <div className="relative z-10">
                {/* Main Dashboard Card */}
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl transform hover:scale-105 transition-all duration-300">
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Learning Dashboard</h3>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse animation-delay-500"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse animation-delay-1000"></div>
                    </div>
                  </div>
                  
                  {/* Code Editor Mockup */}
                  <div className="bg-slate-900/50 rounded-2xl p-6 mb-6 border border-white/10">
                    <div className="space-y-3 font-mono text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-purple-400">const</span>
                        <span className="text-cyan-400">learningPath</span>
                        <span className="text-white">=</span>
                        <span className="text-orange-400">&apos;advanced&apos;</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-purple-400">function</span>
                        <span className="text-green-400">buildCareer</span>
                        <span className="text-white">() {'{'}</span>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <span className="text-purple-400">return</span>
                        <span className="text-orange-400">&apos;Success!&apos;</span>
                      </div>
                      <div className="text-white">{'}'}</div>
                    </div>
                    <div className="mt-4 h-2 w-2 bg-white animate-pulse"></div>
                  </div>
                  
                  {/* Progress Bars */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-white">JavaScript</span>
                        <span className="text-sm text-purple-300">92%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-2 rounded-full animate-progress-92"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-white">React</span>
                        <span className="text-sm text-purple-300">88%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-400 h-2 rounded-full animate-progress-88"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-white">Node.js</span>
                        <span className="text-sm text-purple-300">76%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-teal-400 h-2 rounded-full animate-progress-76"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center animate-float shadow-lg">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-cyan-500 to-blue-500 w-14 h-14 rounded-2xl flex items-center justify-center animate-float animation-delay-1000 shadow-lg">
                  <span className="text-xl">🚀</span>
                </div>
                <div className="absolute top-1/2 -right-4 bg-gradient-to-r from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center animate-float animation-delay-2000 shadow-lg">
                  <span className="text-lg">⭐</span>
                </div>
              </div>
              
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 blur-3xl rounded-3xl animate-glow-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-white">Our Learning</span>
              <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">Programs</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Choose from our comprehensive programs designed to accelerate your technology career
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🛠️",
                title: "Hands-On Learning",
                description: "Build real projects while learning",
                features: ["Live Coding Sessions", "Project-Based Learning", "Industry Tools"],
                gradient: "from-purple-600 to-pink-600",
                shadowColor: "shadow-purple-500/25"
              },
              {
                icon: "🎓",
                title: "Student Program",
                description: "Structured path for beginners",
                features: ["Step-by-Step Curriculum", "Mentorship Support", "Career Guidance"],
                gradient: "from-cyan-600 to-blue-600",
                shadowColor: "shadow-cyan-500/25"
              },
              {
                icon: "💼",
                title: "Professional Track",
                description: "Advanced skills for professionals",
                features: ["Advanced Concepts", "Industry Networking", "Job Placement"],
                gradient: "from-indigo-600 to-purple-600",
                shadowColor: "shadow-indigo-500/25"
              }
            ].map((program, index) => (
              <div
                key={program.title}
                className={`bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ${program.shadowColor} hover:shadow-2xl group`}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${program.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-white text-2xl">{program.icon}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300">
                  {program.title}
                </h3>
                
                <p className="text-white/70 mb-6 leading-relaxed">
                  {program.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-3 text-white/80">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 bg-gradient-to-r ${program.gradient} text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-semibold`}>
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-white">Why Choose</span>
              <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">Nipix Technology</span>
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              {[
                {
                  icon: "⚡",
                  title: "Lightning Fast Learning",
                  description: "Learn at your own pace with our optimized curriculum"
                },
                {
                  icon: "🎯",
                  title: "Industry-Focused",
                  description: "Skills that matter in today's competitive job market"
                },
                {
                  icon: "🤝",
                  title: "Community Support",
                  description: "Join a thriving community of learners and experts"
                },
                {
                  icon: "🏆",
                  title: "Proven Results",
                  description: "98% of our graduates land tech jobs within 6 months"
                }
              ].map((feature, index) => (
                <div key={feature.title} className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="text-xl">{feature.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">Course Progress</span>
                    <span className="text-purple-300">85%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-3">
                    <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-3 rounded-full w-4/5"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-white/5 rounded-2xl p-4 text-center">
                      <div className="text-2xl font-bold text-white">24</div>
                      <div className="text-white/60 text-sm">Completed</div>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 text-center">
                      <div className="text-2xl font-bold text-white">6</div>
                      <div className="text-white/60 text-sm">Remaining</div>
                    </div>
                  </div>
                  
                  <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-semibold">
                    Continue Learning
                  </button>
                </div>
              </div>
              
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 blur-3xl rounded-3xl animate-glow-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white/5 backdrop-blur-xl border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center">
                  <span className="text-lg font-bold text-white">N</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Nipix</h3>
                  <p className="text-purple-300 text-sm">Technology</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed">
                Empowering the next generation of technologists with cutting-edge education and hands-on experience.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Programs</h4>
              <ul className="space-y-2">
                {['Hands-On Learning', 'Student Program', 'Professional Track', 'Bootcamps'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/70 hover:text-purple-300 transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                {['Documentation', 'Tutorials', 'Community', 'Blog'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/70 hover:text-purple-300 transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Connect</h4>
              <div className="flex space-x-4">
                {[
                  { icon: "🐦", label: "Twitter" },
                  { icon: "💼", label: "LinkedIn" },
                  { icon: "📷", label: "Instagram" },
                  { icon: "📧", label: "Email" }
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 transform hover:scale-110"
                    title={social.label}
                  >
                    <span>{social.icon}</span>
                  </a>
                ))}
              </div>
              <div className="mt-6">
                <p className="text-white/60 text-sm">contact@nipix.tech</p>
                <p className="text-white/60 text-sm">+1 (555) NIPIX-TECH</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center">
            <p className="text-white/60">
              &copy; 2025 Nipix Technology. All rights reserved. Building the future, one developer at a time.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;
