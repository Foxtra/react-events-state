function ShopCard({ card }) {
  return (
    <article className="shop-card">
      <h2 className="shop-name">{card.name}</h2>
      <span className="shop-color">{card.color}</span>
      <img className="shop-card-image" src={card.img} alt={card.name} />
      <div className="shop-footer">
        <span className="shop-price">${card.price}</span>
        <button type="button" className="add-button">
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ShopCard;
