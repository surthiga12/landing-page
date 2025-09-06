'use client';
import type { NextPage } from 'next';
import { 
  Menu, 
  Rocket, 
  Target, 
  Code, 
  Zap, 
  Users, 
  BookOpen, 
  Briefcase, 
  Star, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail,
  ChevronRight,
  PlayCircle,
  CheckCircle,
  Lightbulb,
  Trophy
} from 'lucide-react';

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
              {['About', 'Courses', 'Programs', 'Blog', 'Contact'].map((item) => (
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
              <button className="p-2 text-white" title="Open Menu">
                <Menu className="w-6 h-6" />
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
          <div className="absolute inset-0 opacity-10 grid-pattern"></div>
        </div>
        
        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Rocket className="w-4 h-4 text-purple-400 mr-2" />
                <span className="text-sm font-medium text-purple-300">Welcome to the Future of Learning</span>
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
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white rounded-full hover:from-purple-500 hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transform hover:scale-105 font-semibold text-lg flex items-center justify-center group">
                  Start Learning Today
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 font-semibold text-lg flex items-center justify-center">
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Watch Demo
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center group">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-purple-400 mr-2" />
                    <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text group-hover:scale-110 transition-transform duration-300">
                      50K+
                    </h3>
                  </div>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">Active Students</p>
                </div>
                <div className="text-center group">
                  <div className="flex items-center justify-center mb-2">
                    <BookOpen className="w-6 h-6 text-purple-400 mr-2" />
                    <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text group-hover:scale-110 transition-transform duration-300">
                      200+
                    </h3>
                  </div>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">Expert Courses</p>
                </div>
                <div className="text-center group">
                  <div className="flex items-center justify-center mb-2">
                    <Trophy className="w-6 h-6 text-purple-400 mr-2" />
                    <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text group-hover:scale-110 transition-transform duration-300">
                      98%
                    </h3>
                  </div>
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
                    <div className="flex items-center space-x-2">
                      <Code className="w-5 h-5 text-purple-400" />
                      <h3 className="text-xl font-bold text-white">Learning Dashboard</h3>
                    </div>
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
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-yellow-400 rounded flex items-center justify-center">
                            <span className="text-xs font-bold text-black">JS</span>
                          </div>
                          <span className="text-sm font-medium text-white">JavaScript</span>
                        </div>
                        <span className="text-sm text-purple-300">92%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-2 rounded-full w-11/12"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-cyan-400 rounded flex items-center justify-center">
                            <span className="text-xs font-bold text-black">R</span>
                          </div>
                          <span className="text-sm font-medium text-white">React</span>
                        </div>
                        <span className="text-sm text-purple-300">88%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-400 h-2 rounded-full w-5/6"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-green-400 rounded flex items-center justify-center">
                            <span className="text-xs font-bold text-black">N</span>
                          </div>
                          <span className="text-sm font-medium text-white">Node.js</span>
                        </div>
                        <span className="text-sm text-purple-300">76%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-teal-400 h-2 rounded-full w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center animate-float shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-cyan-500 to-blue-500 w-14 h-14 rounded-2xl flex items-center justify-center animate-float animation-delay-1000 shadow-lg">
                  <Rocket className="w-7 h-7 text-white" />
                </div>
                <div className="absolute top-1/2 -right-4 bg-gradient-to-r from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center animate-float animation-delay-2000 shadow-lg">
                  <Star className="w-6 h-6 text-white" />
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
                icon: Code,
                title: "Hands-On Learning",
                description: "Build real projects while learning",
                features: ["Live Coding Sessions", "Project-Based Learning", "Industry Tools"],
                gradient: "from-purple-600 to-pink-600"
              },
              {
                icon: BookOpen,
                title: "Student Program",
                description: "Structured path for beginners",
                features: ["Step-by-Step Curriculum", "Mentorship Support", "Career Guidance"],
                gradient: "from-cyan-600 to-blue-600"
              },
              {
                icon: Briefcase,
                title: "Professional Track",
                description: "Advanced skills for professionals",
                features: ["Advanced Concepts", "Industry Networking", "Job Placement"],
                gradient: "from-indigo-600 to-purple-600"
              }
            ].map((program) => {
              const IconComponent = program.icon;
              return (
                <div
                  key={program.title}
                  className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 shadow-2xl group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${program.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <IconComponent className="w-8 h-8 text-white" />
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
                        <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 bg-gradient-to-r ${program.gradient} text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-semibold flex items-center justify-center group/btn`}>
                    Learn More
                    <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              );
            })}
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
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Experience the future of tech education with our innovative approach
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast Learning",
                description: "Accelerated curriculum designed for rapid skill acquisition"
              },
              {
                icon: Target,
                title: "Industry-Focused",
                description: "Skills that matter in today's competitive job market"
              },
              {
                icon: Users,
                title: "Expert Community",
                description: "Learn from industry professionals and collaborate with peers"
              },
              {
                icon: Trophy,
                title: "Proven Results",
                description: "98% of graduates secure tech positions within 6 months"
              }
            ].map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={feature.title} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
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
                  { icon: Twitter, label: "Twitter", href: "#" },
                  { icon: Linkedin, label: "LinkedIn", href: "#" },
                  { icon: Instagram, label: "Instagram", href: "#" },
                  { icon: Mail, label: "Email", href: "mailto:contact@nipix.tech" }
                ].map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 transform hover:scale-110 group"
                      title={social.label}
                    >
                      <IconComponent className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  );
                })}
              </div>
              <div className="mt-6">
                <p className="text-white/60 text-sm flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  contact@nipix.tech
                </p>
                <p className="text-white/60 text-sm mt-1">+1 (555) NIPIX-TECH</p>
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
