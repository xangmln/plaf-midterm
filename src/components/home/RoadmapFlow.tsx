type RoadmapStep = {
  id: string;
  title: string;
  description: string;
};

export default function RoadmapFlow({ steps }: { steps: readonly RoadmapStep[] }) {
  return (
    <ol className="roadmap-flow">
      {steps.map((step, index) => (
        <li key={step.id} className="roadmap-flow__item">
          <span className="roadmap-flow__index">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
