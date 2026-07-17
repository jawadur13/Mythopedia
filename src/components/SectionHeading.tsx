import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { to: string; label: string };
}) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
        <h2 className="font-display text-2xl font-semibold tracking-tight text-content sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-xl font-serif text-content-soft">{description}</p>
        )}
      </div>
      {action && (
        <Link
          to={action.to}
          className="group hidden flex-none items-center gap-1.5 font-sans text-sm font-medium text-accent sm:flex"
        >
          {action.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
