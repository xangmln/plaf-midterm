export default function CultureStrip({ statements }: { statements: readonly string[] }) {
  return (
    <div className="culture-strip">
      {statements.map((statement) => (
        <p key={statement} className="culture-strip__statement">
          {statement}
        </p>
      ))}
    </div>
  );
}
