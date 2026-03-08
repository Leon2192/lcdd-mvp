export default function CategoryPills({ items }) {
  return (
    <div className="pill-list">
      {items.map((item) => (
        <span className="pill pill--soft" key={item}>{item}</span>
      ))}
    </div>
  );
}
