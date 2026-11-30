export default function SectionHead({
  index,
  label,
  heading,
}: {
  index: string;
  label: string;
  heading: string;
}) {
  return (
    <div className="sectionHead">
      <p className="sectionLabel">
        <span className="sectionIndex">{index}</span>
        {label}
      </p>
      <h2 className="sectionHeading">{heading}</h2>
    </div>
  );
}
