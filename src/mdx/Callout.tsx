export function Callout({ children }: { children: any }) {
  return (
    <div className="my-3 rounded-lg border border-blue-400/40 bg-blue-500/10 px-4 py-3 text-blue-200">
      {children}
    </div>
  );
}
