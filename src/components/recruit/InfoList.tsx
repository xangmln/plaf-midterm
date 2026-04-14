type InfoListProps = {
  title: string;
  items: readonly string[];
};

export default function InfoList({ title, items }: InfoListProps) {
  return (
    <section className="info-list">
      <h3 className="info-list__title">{title}</h3>
      <ul className="info-list__items">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
