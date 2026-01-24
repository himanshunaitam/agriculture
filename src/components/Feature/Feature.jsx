import "./Feature.css";
import useScrollAnimation from "../../Hooks/useScrollAnimation";

export default function Features() {
  useScrollAnimation();

  return (
    <section className="features-wrapper">
      <div className="layout-container features">
        <div className="feature-card fade-up delay-1">
          <h3>Modern Agriculture</h3>
          <p>
            We use modern tools and techniques to increase farm productivity
            sustainably.
          </p>
        </div>

        <div className="feature-card fade-up delay-2">
          <h3>Organic Products</h3>
          <p>
            100% organic and chemical-free products directly from trusted
            farmers.
          </p>
        </div>

        <div className="feature-card fade-up delay-3">
          <h3>Smart Farming</h3>
          <p>
            Technology-driven farming solutions for better yield and growth.
          </p>
        </div>
      </div>
    </section>
  );
}
