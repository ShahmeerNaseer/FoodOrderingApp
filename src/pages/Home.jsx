import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
  <div className="hero-icon">🍔</div>

  <h1>Delicious Food Delivered Fast</h1>

  <p>
    Explore our menu and order your favorite burgers,
    pizzas, sandwiches and more.
  </p>

  <Link to="/menu">
    <button className="hero-btn">
      Order Now
    </button>
  </Link>
</div>
      </section>

      <section className="features">
        <h2>Why Choose Us?</h2>

        <div className="feature-cards">
          <div className="feature-card">
            <h3>🚀 Fast Delivery</h3>
            <p>
              Get your food delivered quickly and
              fresh.
            </p>
          </div>

          <div className="feature-card">
            <h3>🍕 Quality Food</h3>
            <p>
              Made with fresh ingredients and top
              quality standards.
            </p>
          </div>

          <div className="feature-card">
            <h3>💳 Easy Ordering</h3>
            <p>
              Add items to cart and checkout in
              seconds.
            </p>
          </div>
        </div>
      </section>
      <section className="popular-foods">
        <h2>Popular Items</h2>
        <div className="popular-grid">
          <div className="popular-item">
  <span>🍔</span>
  <h3>Burger</h3>
</div>

<div className="popular-item">
  <span>🍕</span>
  <h3>Pizza</h3>
</div>

<div className="popular-item">
  <span>🍟</span>
  <h3>Fries</h3>
</div>

<div className="popular-item">
  <span>🥪</span>
  <h3>Sandwich</h3>
</div>
</div>
      </section>
    </>
  );
}

export default Home;