type ChecklistProps = {
  title: string;
  items: string[];
};

export function Checklist({ title, items }: ChecklistProps) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-emerald-900 shadow-inner dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-200">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
