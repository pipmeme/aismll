import React, { useEffect, useState } from 'react';
import { Zap, Brain, Battery, Users, Telescope, Puzzle, Rocket, ArrowRight, Globe, Cpu, Leaf, HandHeart, Sparkles, Building, Lightbulb } from 'lucide-react';
import './App.css';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    setIsLoaded(true);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      {/* Custom Cursor */}
      <div 
        className="custom-cursor"
        style={{ 
          left: mousePosition.x - 10, 
          top: mousePosition.y - 10 
        }}
      />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="particle-system">
            {Array.from({ length: 50 }).map((_, i) => (
              <div 
                key={i} 
                className="particle" 
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
          <div className="neural-grid">
            <div className="grid-lines horizontal">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="grid-line" style={{ top: `${i * 5}%` }} />
              ))}
            </div>
            <div className="grid-lines vertical">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="grid-line" style={{ left: `${i * 5}%` }} />
              ))}
            </div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="logo-container">
            <h1 className="main-logo">SMLL.ai</h1>
            <div className="logo-glow"></div>
          </div>
          
          <p className="tagline typewriter">
            The Sum of All Intelligence.
          </p>
          
          <div className="hero-buttons">
            <button className="cta-button primary">
              <span>Explore the Future</span>
              <ArrowRight className="button-icon" />
            </button>
            <button className="cta-button secondary">
              <span>Partner With Us</span>
            </button>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <div className="scroll-text">Scroll to discover</div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title glow-text">The R&D Home of the Future</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <p className="large-text">
                SMLL.ai is where artificial intelligence, sustainable energy, and next-generation 
                technologies converge. We are not just a lab — we are the birthplace of tomorrow's breakthroughs.
              </p>
            </div>
            
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number glow-text">100+</div>
                <div className="stat-label">AI Researchers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number glow-text">50+</div>
                <div className="stat-label">Active Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number glow-text">10+</div>
                <div className="stat-label">Breakthrough Patents</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="focus-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Focus Areas</h2>
            <p className="section-subtitle">Where intelligence meets innovation</p>
          </div>
          
          <div className="focus-grid">
            <div className="focus-card">
              <div className="card-icon">
                <Brain className="icon" />
                <div className="icon-glow"></div>
              </div>
              <h3 className="card-title">Artificial Intelligence</h3>
              <p className="card-description">
                Advanced neural networks and machine learning systems that push the boundaries of what's possible.
              </p>
              <div className="card-animation neural-animation"></div>
            </div>
            
            <div className="focus-card">
              <div className="card-icon">
                <Battery className="icon" />
                <div className="icon-glow green"></div>
              </div>
              <h3 className="card-title">Energy & Sustainability</h3>
              <p className="card-description">
                Revolutionary energy storage and generation technologies for a sustainable future.
              </p>
              <div className="card-animation energy-animation"></div>
            </div>
            
            <div className="focus-card">
              <div className="card-icon">
                <HandHeart className="icon" />
                <div className="icon-glow blue"></div>
              </div>
              <h3 className="card-title">Human-AI Future</h3>
              <p className="card-description">
                Bridging the gap between human creativity and artificial intelligence capabilities.
              </p>
              <div className="card-animation human-ai-animation"></div>
            </div>
            
            <div className="focus-card">
              <div className="card-icon">
                <Sparkles className="icon" />
                <div className="icon-glow gold"></div>
              </div>
              <h3 className="card-title">Moonshots</h3>
              <p className="card-description">
                Ambitious projects that aim to solve humanity's greatest challenges through breakthrough innovation.
              </p>
              <div className="card-animation moonshot-animation"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Model Section */}
      <section className="revenue-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title glow-text">How We Power the Future</h2>
          </div>
          
          <div className="revenue-grid">
            <div className="revenue-item">
              <Building className="revenue-icon" />
              <h4>Enterprise AI Solutions</h4>
            </div>
            <div className="revenue-item">
              <Zap className="revenue-icon" />
              <h4>Energy AI Systems</h4>
            </div>
            <div className="revenue-item">
              <Users className="revenue-icon" />
              <h4>Research Partnerships</h4>
            </div>
            <div className="revenue-item">
              <Rocket className="revenue-icon" />
              <h4>Spin-off Startups</h4>
            </div>
            <div className="revenue-item">
              <Cpu className="revenue-icon" />
              <h4>Premium APIs & Platforms</h4>
            </div>
            <div className="revenue-item">
              <Lightbulb className="revenue-icon" />
              <h4>Intellectual Property</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="starfield-background">
          {Array.from({ length: 100 }).map((_, i) => (
            <div 
              key={i} 
              className="star" 
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }}
            />
          ))}
        </div>
        
        <div className="vision-content">
          <div className="vision-text cinematic-text">
            <span>At SMLL.ai, we unite artificial intelligence, human creativity, and limitless energy into one force.</span>
            <span>The future is not built in parts — it is the sum of all.</span>
            <span>From small sparks to global revolutions, SMLL.ai is where intelligence becomes everything.</span>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="values-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Core Values</h2>
          </div>
          
          <div className="values-grid">
            <div className="value-pillar">
              <div className="pillar-icon">
                <Telescope className="icon" />
                <div className="pillar-glow"></div>
              </div>
              <h3 className="pillar-title">Discovery</h3>
              <p className="pillar-description">
                Pushing the boundaries of knowledge through relentless exploration and innovation.
              </p>
            </div>
            
            <div className="value-pillar">
              <div className="pillar-icon">
                <Puzzle className="icon" />
                <div className="pillar-glow"></div>
              </div>
              <h3 className="pillar-title">Integration</h3>
              <p className="pillar-description">
                Connecting diverse technologies and ideas to create unified, powerful solutions.
              </p>
            </div>
            
            <div className="value-pillar">
              <div className="pillar-icon">
                <Rocket className="icon" />
                <div className="pillar-glow"></div>
              </div>
              <h3 className="pillar-title">Acceleration</h3>
              <p className="pillar-description">
                Rapidly transforming breakthrough research into real-world impact and solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="holographic-tunnel">
          <div className="tunnel-rings">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="tunnel-ring" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
        
        <div className="cta-content">
          <h2 className="cta-title">Inventing the Future, Together.</h2>
          <div className="cta-buttons">
            <button className="cta-button primary">
              <span>Partner with Us</span>
              <ArrowRight className="button-icon" />
            </button>
            <button className="cta-button secondary">
              <span>Explore Research</span>
            </button>
            <button className="cta-button tertiary">
              <span>Invest in the Future</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-glow"></div>
        <div className="footer-content">
          <div className="footer-logo">
            <h3>SMLL.ai</h3>
            <p>The Sum of All Intelligence.</p>
          </div>
          
          <nav className="footer-nav">
            <a href="#about">About</a>
            <a href="#research">Research</a>
            <a href="#partnerships">Partnerships</a>
            <a href="#careers">Careers</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 SMLL.ai. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;