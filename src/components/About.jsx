
function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <p className="section-tag">✦ A LITTLE ABOUT ME</p>
        <h2>Curious Mind. <span>Creative Soul.</span></h2>
      </div>

      <div className="about-content">

        <div className="about-card">
          <span className="about-icon">✧</span>
          <h3>Who Am I?</h3>

          <p>
            I'm Akila, an Electronics and Communication
  Engineering student at Sri Ramakrishna Engineering
  College. I joined through lateral entry after
  completing my diploma in Electrical and
  Electronics Engineering.
          </p>

          <p>
            From electronics to something new .I just wanna learn more to develop my skills.
          </p>
        </div>

        <div className="about-details">

          <div className="detail-card">
            <span>🎓</span>
            <div>
              <h3>Education</h3>
              <p>Diploma in EEE</p>
              <p>Currently pursuing B.E. ECE</p>
            </div>
          </div>

          <div className="detail-card">
            <span>💻</span>
            <div>
              <h3>Development</h3>
              <p>Learning Full Stack Development</p>
              <p>Exploring React and modern web technologies</p>
            </div>
          </div>

          <div className="detail-card">
            <span>🌊</span>
            <div>
              <h3>Beyond Technology</h3>
              <p>I love ocean & art </p>
              <p>crafts and continuous learning.</p>
            </div>
          </div>
          <div className="about-navigation">
            <a href="#skills" className="about-next-btn">
                Explore My Skills
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}

export default About;
