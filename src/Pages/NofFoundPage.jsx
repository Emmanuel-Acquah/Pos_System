import { useNavigate } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-5 bg-background px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <SearchX className="h-8 w-8 text-muted-foreground" />
      </span>

      <div className="flex flex-col gap-1.5">
        <span className="text-6xl font-black text-foreground/10 leading-none select-none">404</span>
        <h1 className="text-lg font-bold text-foreground">Page not found</h1>
        <p className="text-sm text-muted-foreground max-w-xs">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Go back
        </button>
        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Dashboard
        </button>
      </div>
    </div>
  );
}
