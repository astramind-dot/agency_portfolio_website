export default function Loading() {
  return (
    <main className="page-loading" role="status" aria-live="polite" aria-label="Loading page">
      <span className="loading-orbit" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="loading-brand">ASTRAMIND</span>
      <span className="loading-caption">Gathering the good things</span>
    </main>
  );
}
