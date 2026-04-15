import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Database, Brain, TrendingUp, ChevronDown, Menu, X } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };
  const projects = [
    {
      title: "JSE Financial Health Scoring Engine",
      period: "2026",
      description: "Ingested 5 years of financial statements for 23 JSE-listed companies via yfinance API into SQLite. Engineered 42 features across liquidity, leverage, profitability, and cash flow. Trained XGBoost multi-class classifier (F1: 0.569) — outperforming rule-based Altman Z-Score baseline. Flagged Pick n Pay as most at-risk, consistent with real-world R4bn emergency rights issue in 2024. Deployed 5-chart interactive React + Recharts dashboard to GitHub Pages.",
      tech: ["Python", "XGBoost", "React", "Recharts", "SQLite", "yfinance"],
      icon: <TrendingUp className="w-6 h-6" />,
      github: "https://github.com/LomaniSino/financial-health-engine"
    },
    {
      title: "Numerical Modelling of Volatility Options Using Rough Volatility Models with a focus on Pricing and Hedging",
      period: "Current",
      description: "Advanced financial derivatives simulation using Rough Heston, SABR, and stochastic volatility models. Comparative analysis with Black-Scholes using numerical methods.",
      tech: ["Monte Carlo", "SDEs", "Stochastic Models", "Python"],
      icon: <TrendingUp className="w-6 h-6" />,
      github: "https://github.com/LomaniSino/volatility-options"
    },
    {
      title: "Store Sales Analysis & Forecasting",
      period: "Mar - May 2024",
      description: "End-to-end data analysis pipeline for supermarket sales, generating actionable insights and building predictive models for sales forecasting.",
      tech: ["Pandas", "XGBoost", "Matplotlib", "Jupyter"],
      icon: <Database className="w-6 h-6" />,
      github: "https://github.com/LomaniSino/Sinoxolo-Sales-Analysis/tree/master"
    },
    {
      title: "Market Volatility Estimation",
      period: "Jul 2024",
      description: "LSTM neural network implementation for JSE stock volatility prediction using time-series analysis and deep learning techniques.",
      tech: ["LSTM", "TensorFlow", "Python", "Time-Series"],
      icon: <Brain className="w-6 h-6" />,
      github: "https://github.com/LomaniSino/market-volatility-lstm"
    },
    {
      title: "Monte Carlo Financial Risk Simulation",
      period: "Jun 2024",
      description: "Custom probabilistic simulations for market risk assessment, supporting data-driven financial decision-making under uncertainty.",
      tech: ["Python", "NumPy", "Risk Analytics", "Statistical Modeling"],
      icon: <Code className="w-6 h-6" />,
      github: "https://github.com/LomaniSino/monte-carlo-risk"
    }
  ];

  const skills = {
    "Programming": ["Python", "Java", "JavaScript", "SQL", "HTML/CSS"],
    "Data Science": ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "TensorFlow"],
    "Web Development": ["React", "Node.js", "Express.js", "REST APIs"],
    "Tools": ["Git", "VS Code", "PyCharm", "Tableau", "Power BI", "Excel"],
    "Professional": ["Agile", "Data Storytelling", "Business Writing"]
  };

  const experience = [
    {
      title: "Undergraduate Mathematics Tutor",
      company: "University of the Western Cape",
      period: "Present",
      points: [
        "Provide personalized tutoring in Algebra, Calculus, and Probability",
        "Design lesson plans and academic strategies to improve student performance"
      ]
    },
    {
      title: "Computer Science Tutor",
      company: "University of the Western Cape",
      period: "Feb - Nov 2023",
      points: [
        "Taught data structures, algorithms, and time complexity",
        "Conducted coding workshops and practice sessions to build technical skills"
      ]
    }
  ];

  return (
    <div className="bg-slate-900 text-gray-100 min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              SL
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-colors ${activeSection === item.toLowerCase() ? 'text-blue-400' : 'text-gray-300 hover:text-blue-400'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-blue-400 hover:bg-slate-700 rounded"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-900 to-purple-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          {/* Profile Picture */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-xl opacity-50"></div>
              <img 
                src="./Profile.jpg" 
                alt="Sinoxolo Lomani" 
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-slate-700 shadow-2xl"
              />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold mb-4 animate-fade-in">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Sinoxolo Lomani
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-6">Data Scientist · Data Analyst</p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Building data-driven solutions with machine learning and AI to solve real-world challenges in finance, education, and technology.
          </p>
          
          <div className="flex justify-center space-x-4 mb-12">
            <a href="https://github.com/LomaniSino" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/sinoxolo-lomani-026196258/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:siinoxololomani@gmail.com" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <button onClick={() => scrollToSection('about')} className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-blue-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="bg-slate-800 rounded-lg p-8 shadow-xl border border-slate-700">
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Proactive and detail-oriented Data Scientist with a strong foundation in computer science and mathematics. I'm passionate about building data-driven solutions and applying machine learning and AI to solve real-world challenges, especially in finance, education, and technology.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Known for simplifying complex concepts through teaching and leading collaborative projects. I combine technical depth with clear communication in fast-paced, impact-driven environments.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Think of me as a digital detective, I hunt for hidden patterns in massive datasets and translate complex machine logic into actionable human stories.
              </p>
            
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-slate-700 rounded-lg">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <p className="text-sm text-gray-400">Location</p>
                <p className="font-semibold">Cape Town, ZA</p>
              </div>
              <div className="text-center p-4 bg-slate-700 rounded-lg">
                <Phone className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <p className="text-sm text-gray-400">Phone</p>
                <p className="font-semibold">073 707 4261</p>
              </div>
              <div className="text-center p-4 bg-slate-700 rounded-lg">
                <Mail className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-semibold text-sm">siinoxololomani@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div key={index} className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 hover:border-blue-500 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-blue-400">{job.title}</h3>
                    <p className="text-gray-400">{job.company}</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-slate-700 px-3 py-1 rounded">{job.period}</span>
                </div>
                <ul className="space-y-2">
                  {job.points.map((point, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className="text-blue-400 mr-2">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
                <div className="flex items-start mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg mr-4">
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                    <p className="text-sm text-gray-500">{project.period}</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs px-3 py-1 bg-slate-700 text-blue-400 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
                <h3 className="text-xl font-semibold mb-4 text-blue-400">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-700 text-gray-300 rounded text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
            <h3 className="text-xl font-semibold mb-4 text-purple-400">Soft Skills</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {["Analytical thinking and problem-solving", "Effective time management and organization", "Team collaboration and leadership", "Strong communication and teaching ability", "Outcome-oriented with continuous improvement focus"].map((skill, i) => (
                <div key={i} className="flex items-center text-gray-300">
                  <span className="text-purple-400 mr-2">✓</span>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-semibold text-blue-400">BSc Honours in Mathematical Sciences</h3>
                <span className="text-sm text-gray-500 bg-slate-700 px-3 py-1 rounded">Jan 2025 – Present</span>
              </div>
              <p className="text-gray-400">University of the Western Cape, Cape Town</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-semibold text-blue-400">BSc in Computer Science</h3>
                <span className="text-sm text-gray-500 bg-slate-700 px-3 py-1 rounded">Jan 2020 – Nov 2024</span>
              </div>
              <p className="text-gray-400">University of the Western Cape, Cape Town</p>
            </div>

            <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-semibold text-blue-400">National Senior Certificate</h3>
                <span className="text-sm text-gray-500 bg-slate-700 px-3 py-1 rounded">Jan 2015 – Nov 2019</span>
              </div>
              <p className="text-gray-400">Soqhayisa Senior Secondary School, Gqeberha</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-gray-300 text-lg mb-12">
            I'm always open to discussing new projects, opportunities, or collaborations in data science and machine learning.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:siinoxololomani@gmail.com" className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              <Mail className="w-5 h-5 mr-2" />
              Email Me
            </a>
            <a href="https://github.com/LomaniSino" target="_blank" rel="noopener noreferrer" className="flex items-center px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/sinoxolo-lomani-026196258/" target="_blank" rel="noopener noreferrer" className="flex items-center px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center text-gray-400">
          <p>© 2025 Sinoxolo Lomani.</p>
        </div>
      </footer>
    </div>
  );
}