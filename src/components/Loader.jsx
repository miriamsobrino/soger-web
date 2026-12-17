export default function Loader() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-text/20 border-t-text" />
    </div>
  );
}
