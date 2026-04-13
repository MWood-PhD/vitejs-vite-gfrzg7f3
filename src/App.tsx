function App() {
  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="logo">Cyberwood eLearning</div>
          <div className="nav-links">
            <a href="#learning">Learning Paths</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-content">
            <p className="eyebrow">Cybersecurity and information science education</p>
            <h1>Grow Your Cyber Future in the Woods of Knowledge</h1>
            <p className="hero-text">
              Cyberwood eLearning makes cybersecurity and information science
              learning accessible, practical, and inspiring for everyone, from
              curious beginners to professionals sharpening their cyber defense skills.
            </p>

            <div className="hero-actions">
              <button onClick={() => alert("Welcome to Cyberwood eLearning!")}>
                Start Learning
              </button>
              <a
                href="https://cyberwoodlab.com"
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
              >
                Visit Blog
              </a>
            </div>
          </div>

          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
              alt="Cyber learning workspace"
            />
          </div>
        </div>
      </header>

      <main>
        <section id="learning" className="section">
          <h2>What You’ll Find Here</h2>
          <p className="section-intro">
            Courses, articles, and tutorials designed to help knowledge grow naturally.
          </p>

          <div className="cards">
            <div className="card">
              <div className="icon">Cyber</div>
              <h3>Cybersecurity Foundations</h3>
              <p>
                Learn the core principles of cybersecurity, digital safety, and
                digital forensics in a clear and approachable way.
              </p>
            </div>

            <div className="card">
              <div className="icon">AI</div>
              <h3>AI in Cyber Defense</h3>
              <p>
                Explore how artificial intelligence and machine learning are
                shaping modern cyber defense and threat analysis.
              </p>
            </div>

            <div className="card">
              <div className="icon">Labs</div>
              <h3>Hands-On Labs</h3>
              <p>
                Build real-world experience through practical exercises,
                simulations, and guided learning activities.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-grid">
            <div className="hero-image-card about-image-card">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                alt="Cyberwood eLearning learning community illustration"
              />
            </div>

            <div>
              <h2>Why Cyberwood Is Different</h2>
              <p>
                Cyberwood eLearning is more than an online platform. It is a
                growing learning community where cyber enthusiasts, students,
                and professionals can explore ideas, challenges, and breakthroughs together.
              </p>
              <p>
                Learning here goes beyond reading. It is about doing,
                experimenting, collaborating, and staying current with emerging
                technologies and industry trends.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Why Learners Choose Cyberwood</h2>
          <div className="cards">
            <div className="card">
              <div className="icon">Grow</div>
              <h3>Accessible Learning</h3>
              <p>
                Content built for different experience levels, from first steps
                in digital literacy to advanced skill growth.
              </p>
            </div>

            <div className="card">
              <div className="icon">Build</div>
              <h3>Practical and Inspiring</h3>
              <p>
                Lessons are grounded in real cyber topics while still feeling
                motivating and easy to follow.
              </p>
            </div>

            <div className="card">
              <div className="icon">Community</div>
              <h3>Grow Together</h3>
              <p>
                A community-focused approach that encourages exploration,
                curiosity, and steady growth.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <h2>Contact Cyberwood</h2>
          <p className="section-intro">
            Ask about courses, tutorials, collaborations, or upcoming cyber challenges.
          </p>
          <p className="contact-email">
            Email: <a href="mailto:cyberwoodlab@gmail.com">cyberwoodlab@gmail.com</a>
          </p>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks for reaching out to Cyberwood eLearning.");
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="text" placeholder="Organization or School" />
            <textarea
              placeholder="Tell us what you want to learn or build."
              rows={5}
              required
            />
            <button type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Cyberwood eLearning. Welcome to the woods of knowledge.</p>
      </footer>
    </div>
  );
}

export default App;
