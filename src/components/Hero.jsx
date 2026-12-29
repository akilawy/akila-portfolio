import profileImage from "../assets/portfolio.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT CONTENT */}
      <div className="hero-content">

        <p className="hero-tag">
          ✦ WELCOME TO MY WORLD
        </p>

        <h1>
          Hello, I'm <span>Akila.</span>
          <br />
          A Creative
          <br />
          Developer.
        </h1>

        <p className="hero-description">
          Engineering student with a curious mind,
          a creative soul and a passion for technology.
          I love turning ideas into meaningful
          digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work ↗
          </a>

          <a href="#about" className="secondary-btn">
            More About Me
          </a>
        </div>

        <div className="hero-footer">
          <span>ECE STUDENT</span>
          <span>✦</span>
          <span>ASPIRING FULL STACK DEVELOPER</span>
        </div>

      </div>

      {/* RIGHT OCEAN VISUAL */}
      <div className="hero-art">

        <div className="profile-frame">
          <img
            src={profileImage}
            alt="Akila"
            className="profile-image"
          />
        </div>

      </div>

      <div className="floating-star star-one">✦</div>
      <div className="floating-star star-two">✧</div>
      <div className="floating-star star-three">✦</div>

      <div className="floating-text">
        MADE WITH CURIOSITY ♡
      </div>


    </section>
  );
}

export default Hero;
