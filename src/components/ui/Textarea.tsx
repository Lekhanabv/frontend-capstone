import { cn } from "@/lib/utils";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export function Textarea({
  className,
  error,
  id,
  ...props
}: TextareaProps): React.ReactElement {
  const errorId = error && id ? `${id}-error` : undefined;

  return (
    <div className="w-full">
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={cn(
          "w-full resize-y rounded-lg border bg-surface px-3 py-2 text-sm text-text shadow-sm transition-colors",
          "placeholder:text-text-muted",
          "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
          "disabled:cursor-not-allowed disabled:opacity-60",
          "min-h-[96px]",
          error
            ? "border-danger focus:border-danger focus:ring-danger/20"
            : "border-border",
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
