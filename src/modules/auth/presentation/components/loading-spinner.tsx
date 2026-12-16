// The ring only spins when the system has not asked for reduced motion.
export function LoadingSpinner() {
  return (
    <div
      role="status"
      className="flex flex-1 flex-col items-center justify-center gap-3"
    >
      <div
        aria-hidden="true"
        className="size-8 rounded-full border-4 border-border border-t-accent motion-safe:animate-spin"
      />
      <span className="text-sm">Cargando…</span>
    </div>
  );
}
