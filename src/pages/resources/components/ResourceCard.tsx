import { Link } from "react-router-dom";

interface ResourceCardProps {
  label: string;
  to: string;
  icon: string;
  description: string;
  index: number;
}

export default function ResourceCard({
  label,
  to,
  icon,
  description,
  index,
}: ResourceCardProps) {
  return (
    <Link
      to={to}
      data-reveal
      data-delay={(index % 3) * 0.06}
      data-cursor-label="Open"
      className="group relative flex flex-col rounded-[28px] bg-background-100 border border-background-200 p-7 md:p-8 card-lift cursor-pointer overflow-hidden"
    >
      <span className="w-12 h-12 rounded-2xl bg-foreground-950 text-background-50 group-hover:bg-primary-500 transition-colors flex items-center justify-center">
        <i className={`${icon} text-xl`} />
      </span>
      <h3 className="mt-6 font-heading font-bold text-xl md:text-2xl text-foreground-950 tracking-[-0.02em]">
        {label}
      </h3>
      <p className="mt-3 text-sm text-foreground-600 leading-relaxed flex-1">
        {description}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] font-label text-foreground-500 group-hover:text-primary-500 transition-colors">
        Open
        <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform" />
      </span>
      <span className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-primary-500/0 group-hover:bg-primary-500/10 transition-colors" />
    </Link>
  );
}
