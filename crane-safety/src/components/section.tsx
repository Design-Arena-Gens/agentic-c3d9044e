import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  description?: string;
  children?: ReactNode;
};

export function Section({
  id,
  title,
  eyebrow,
  description,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="rounded-3xl border border-zinc-200 bg-white/60 p-8 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 lg:p-10"
    >
      <div className="flex flex-col gap-4">
        {eyebrow ? (
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
            {eyebrow}
          </span>
        ) : null}
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white lg:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {children ? <div className="mt-8 space-y-6">{children}</div> : null}
    </section>
  );
}
