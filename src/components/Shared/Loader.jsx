export default function Loader() {
  return (
    <div className="flex h-full w-full flex-1 items-center justify-center py-24">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 rounded-full border-[3px] border-primary border-t-transparent animate-spin" />
        <span className="text-xs text-muted-foreground">Loading…</span>
      </div>
    </div>
  );
}
