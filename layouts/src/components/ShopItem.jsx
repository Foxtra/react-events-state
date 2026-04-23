function ShopItem({ item }) {
  return (
    <article className="shop-item">
      <img className="shop-item-image" src={item.img} alt={item.name} />
      <h2 className="shop-item-name">{item.name}</h2>
      <span className="shop-item-color">{item.color}</span>
      <span className="shop-item-price">${item.price}</span>
      <button type="button" className="add-button">
        Add to cart
      </button>
    </article>
  );
}

export default ShopItem;
