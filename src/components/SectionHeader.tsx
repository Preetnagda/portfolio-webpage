export default function SectionHeader({ label }: { label: string }) {
  return (
    <>
      <div className="sec-cmd">
        <span className="arrow">❯</span>
        <div className="sec-label">{label}</div>
      </div>
    </>
  );
}
