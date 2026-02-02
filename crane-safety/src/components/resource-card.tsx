type Resource = {
  title: string;
  summary: string;
  link: string;
};

export function ResourceCard({ title, summary, link }: Resource) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white/70 p-6 transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
    >
      <span className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-500">
        Resource
      </span>
      <h3 className="text-xl font-semibold text-zinc-900 transition group-hover:text-emerald-600 dark:text-white">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {summary}
      </p>
      <span className="text-sm font-semibold text-emerald-600 group-hover:underline">
        Open resource →
      </span>
    </a>
  );
}
