export function Spinner({ size = 'md', className = '' }) {
  const dims =
    size === 'sm' ? 'h-4 w-4 border-2' : size === 'lg' ? 'h-8 w-8 border-[3px]' : 'h-5 w-5 border-2';

  return (
    <span
      className={`inline-block animate-spin rounded-full border-slate-300 border-t-indigo-600 ${dims} ${className}`}
      aria-label="Loading"
    />
  );
}
