export default function Skeleton({ lines = 3 }) {
  return (
    <div>
      {Array.from({ length: lines }, (_, i) => (
        <div className="skeleton-line" key={i} />
      ))}
    </div>
  );
}
