import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="hero-tag">
          Trusted Home Services
        </span>

        <h1>
          Book Trusted <br />
          Home Services <br />
          At Your Doorstep
        </h1>

        <p>
          Electricians, Plumbers, Carpenters, AC Repair,
          Cleaning and many more professional services
          with verified experts.
        </p>

        <div className="hero-buttons">

          <button className="book-btn">
            Book a Service
          </button>

          <button className="partner-btn">
            Become a Partner
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700"
          alt="Hero"
        />

      </div>

    </section>
  );
};

export default Hero;