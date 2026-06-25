import foodData from "../data/foodData";

function Menu({ addToCart }) {
  return (
    <div className="menu-container">
      <h1 className="menu-title">Our Menu</h1>

      <div className="food-grid">
        {foodData.map((food) => (
          <div className="food-card" key={food.id}>
            <img src={food.image} alt={food.name} />

            <div className="food-content">
              <h3>{food.name}</h3>
              <p>Rs {food.price}</p>

              <button onClick={() => addToCart(food)}>
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;