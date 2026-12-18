export default function SectionLabel({
  index,
  text,
}: {
  index: string;
  text: string;
}) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <span aria-hidden="true">/</span>
      <span>{text}</span>
    </div>
  );
}
