const items = [
  'Free Shipping on Orders Over ₹5000',
  'New Arrivals Every Thursday',
  'Complimentary Gift Wrapping',
  'Sustainable Luxury — Carbon Neutral by 2027',
  'Returns & Exchanges Within 30 Days',
  'Handcrafted in Limited Quantities',
  'Members Enjoy 15% Off First Order',
];

export default function Ticker() {
  // Double the items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="ticker" aria-label="Announcements" role="marquee">
      <div className="ticker__track" aria-hidden="true">
        {doubled.map((item, i) => (
          <span className="ticker__item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
