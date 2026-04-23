import ShopCard from "./ShopCard";

function CardsView({ cards }) {
  return (
    <section className="cards-view">
      {cards.map((card) => (
        <ShopCard key={`${card.name}-${card.color}`} card={card} />
      ))}
    </section>
  );
}

export default CardsView;
