
function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <p className="section-tag">✦ MY TECHNICAL WORLD</p>
        <h2>Skills & <span>Technologies.</span></h2>
        <p>
          Tools I've explored, technologies I'm learning
          and skills I'm building along the way.
        </p>
      </div>

      <div className="skills-grid">

        <div className="skill-card">
          <span className="skill-icon">🔌</span>
          <h3>KiCad</h3>
          <p>PCB & Circuit Design</p>
          <span className="skill-category">Electronics</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">💻</span>
          <h3>Keil uVision 5</h3>
          <p>Embedded Development</p>
          <span className="skill-category">Electronics</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">📐</span>
          <h3>AutoCAD</h3>
          <p>Computer-Aided Design</p>
          <span className="skill-category">Design</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">🧊</span>
          <h3>Fusion 360</h3>
          <p>3D Modelling & Design</p>
          <span className="skill-category">Design</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">🧩</span>
          <h3>LeetCode</h3>
          <p>Coding Practice & Problem Solving</p>
          <span className="skill-category">Problem Solving</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">🌐</span>
          <h3>HTML & CSS</h3>
          <p>Web Structure & Styling</p>
          <span className="skill-category">Web Development</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">⚡</span>
          <h3>JavaScript</h3>
          <p>Interactive Web Development</p>
          <span className="skill-category">Web Development</span>
        </div>

        <div className="skill-card">
          <span className="skill-icon">⚛️</span>
          <h3>React.js</h3>
          <p>Component-Based Development</p>
          <span className="skill-category">Web Development</span>
        </div>

      </div>

      <div className="skills-note">
        <span>✦</span>
        Always learning. Always creating. Always exploring.
      </div>

      <div className="skills-next">
        <a href="#contact" className="skills-next-btn">
            Let's Connect 
        </a>

      </div>

    </section>
  );
}

export default Skills;
