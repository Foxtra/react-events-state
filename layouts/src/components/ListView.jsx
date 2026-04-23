import ShopItem from "./ShopItem";

function ListView({ items }) {
  return (
    <section className="list-view">
      {items.map((item) => (
        <ShopItem key={`${item.name}-${item.color}`} item={item} />
      ))}
    </section>
  );
}

export default ListView;
