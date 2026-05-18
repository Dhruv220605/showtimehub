import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, Phone, MapPin } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const roles = ["Full Stack Developer", "DevOps Enthusiast", "React Developer", "Problem Solver"];

  // Handle sticky frosted navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typewriter effect
  useEffect(() => {
    let timeout;
    if (isTyping) {
      if (typewriterText.length < roles[currentRoleIndex].length) {
        timeout = setTimeout(() => {
          setTypewriterText(roles[currentRoleIndex].slice(0, typewriterText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 2000); // pause at end
      }
    } else {
      if (typewriterText.length > 0) {
        timeout = setTimeout(() => {
          setTypewriterText(roles[currentRoleIndex].slice(0, typewriterText.length - 1));
        }, 50);
      } else {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [typewriterText, isTyping, currentRoleIndex, roles]);

  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.fade-in-section');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="brand-name">Dhruv.<span className="accent">G</span></a>

          <div className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
            ))}
          </div>

          <div className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="hero" className="hero-section">
          <div className="hero-content">
            <h2 className="greeting">Hi, I am</h2>
            <h1 className="name">Dhruv Gherwada</h1>
            <div className="typewriter-container">
              <span className="typewriter-text">{typewriterText}</span><span className="cursor">|</span>
            </div>
            <p className="status-badge">Available for internship</p>
            <div className="hero-cta">
              <a href="#contact" className="btn primary-btn">Get In Touch</a>
              <a href="#projects" className="btn secondary-btn">View Work</a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section fade-in-section">
          <div className="section-container">
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  I'm an aspiring software engineer pursuing my B.Tech in Information Technology at Shah and Anchor Kutchhi Engineering College (2023–2027) with a current CGPA of 7.5.
                </p>
                <p>
                  Based in Mumbai, Maharashtra, I am passionate about building robust applications and scalable systems. I have a strong foundation in full-stack development and devops practices.
                </p>
                <div className="contact-info-list">
                  <div className="info-item"><MapPin size={18} className="accent" /> <span>Mumbai, Maharashtra</span></div>
                  <div className="info-item"><Mail size={18} className="accent" /> <span>gherwadadhruv06@gmail.com</span></div>
                  <div className="info-item"><Phone size={18} className="accent" /> <span>+91 9833713868</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section fade-in-section bg-alt">
          <div className="section-container">
            <h2 className="section-title">Technical Skills</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Languages</h3>
                <div className="skill-tags">
                  {['JavaScript', 'Python', 'C/C++', 'HTML', 'CSS'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-category">
                <h3>Frontend</h3>
                <div className="skill-tags">
                  {['React.js', 'Figma', 'Canva'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-category">
                <h3>Backend & DB</h3>
                <div className="skill-tags">
                  {['Node.js', 'Express.js', 'MongoDB', 'MySQL'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-category">
                <h3>DevOps & Tools</h3>
                <div className="skill-tags">
                  {['Git', 'GitHub', 'Docker', 'SonarQube', 'Jenkins', 'Jira'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section fade-in-section">
          <div className="section-container">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">

              <div className="project-card">
                <div className="project-content">
                  <h3 className="project-title">Tiered Emergency Medical Access System</h3>
                  <div className="project-tech">MERN Stack • REST APIs • MongoDB • Cloudinary</div>
                  <p className="project-desc">IEEE Published. QR-based system for secure patient record retrieval with role-based access, dynamic QR rotation/revocation.</p>
                </div>
              </div>

              <div className="project-card">
                <div className="project-content">
                  <h3 className="project-title">ShowTimeHub</h3>
                  <div className="project-tech">MERN Stack • React • Node.js • Express</div>
                  <p className="project-desc">Prototype full-stack movie/TV show browsing platform, React UI with search/filter capabilities and MongoDB integration.</p>
                </div>
              </div>

              <div className="project-card">
                <div className="project-content">
                  <h3 className="project-title">Expense Tracker</h3>
                  <div className="project-tech">Java • Jenkins • Docker • SonarQube</div>
                  <p className="project-desc">Implemented CI/CD pipeline, Dockerized application, SonarQube code quality checks, Nagios monitoring, and Jira sprint tracking.</p>
                </div>
              </div>

              <div className="project-card">
                <div className="project-content">
                  <h3 className="project-title">Financial Service Provider Website</h3>
                  <div className="project-tech">HTML • CSS • JS</div>
                  <p className="project-desc">Multi-page responsive professional website designed and developed for a financial service provider.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="section fade-in-section bg-alt">
          <div className="section-container">
            <h2 className="section-title">Certifications</h2>
            <div className="cert-list">
              <div className="cert-item">
                <h4 className="cert-name">EduSkills</h4>
                <p className="cert-details">Python Full Stack, Ethical Hacking</p>
              </div>
              <div className="cert-item">
                <h4 className="cert-name">Cisco</h4>
                <p className="cert-details">Python, Cybersecurity, Data Science, Networking</p>
              </div>
              <div className="cert-item">
                <h4 className="cert-name">AWS Academy</h4>
                <p className="cert-details">Cloud Foundations, Data Engineering</p>
              </div>
              <div className="cert-item">
                <h4 className="cert-name">Techgen</h4>
                <p className="cert-details">Java, Advanced Java</p>
              </div>
              <div className="cert-item">
                <h4 className="cert-name">Infosys Springboard</h4>
                <p className="cert-details">Python, Cryptography, Pointers in C</p>
              </div>
              <div className="cert-item">
                <h4 className="cert-name">IIT Bombay Spoken Tutorial</h4>
                <p className="cert-details">C, PHP & MySQL</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section fade-in-section">
          <div className="section-container">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-wrapper">
              <div className="contact-info-panel">
                <h3>Let's connect!</h3>
                <p>I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>

                <div className="contact-methods">
                  <div className="contact-method">
                    <Mail className="accent" size={20}/>
                    <span>gherwadadhruv06@gmail.com</span>
                  </div>
                  <div className="contact-method">
                    <Phone className="accent" size={20}/>
                    <span>+91 9833713868</span>
                  </div>
                  <div className="contact-method">
                    <MapPin className="accent" size={20}/>
                    <span>Mumbai, Maharashtra</span>
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" placeholder="Your Name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="Your Email" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" placeholder="Your Message"></textarea>
                </div>
                <button type="submit" className="btn primary-btn submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <div className="brand-name">Dhruv.<span className="accent">G</span></div>
          <p className="copyright">&copy; {new Date().getFullYear()} Dhruv Gherwada. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
