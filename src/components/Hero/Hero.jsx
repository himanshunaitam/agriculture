import "./Hero.css";
import heroImage from "../../assets/HeroImage.jpg"; // change name if needed

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay"></div>

      <div className="layout-container hero-content">
        <p className="hero-subtitle">WELCOME TO KRUSHICARE FARMING</p>

        <h1 className="hero-title">
          Agriculture <br />
          & Eco Farming
        </h1>

        <p className="hero-text">
          We provide smart agriculture solutions and eco-friendly farming
          practices for a sustainable future.
        </p>

        <button className="hero-btn">Discover More</button>
      </div>
    </section>
  );
}
