const CATEGORY_STYLES = {
  "Organic Waste": "bg-organic/15 text-organic border-organic/40",
  "Plastic Waste": "bg-accent/15 text-accent border-accent/40",
  "Paper Waste": "bg-amber-400/15 text-amber-300 border-amber-400/40",
  "Glass Waste": "bg-cyan-400/15 text-cyan-300 border-cyan-400/40",
  "Metal Waste": "bg-slate-400/15 text-slate-300 border-slate-400/40",
  "E-waste": "bg-ewaste/15 text-ewaste border-ewaste/40",
  "Hazardous Waste": "bg-hazardous/15 text-hazardous border-hazardous/40",
  "General Waste": "bg-muted/15 text-muted border-muted/40",
};

export default function CategoryChip({ category, icon }) {
  const style = CATEGORY_STYLES[category] || CATEGORY_STYLES["General Waste"];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-bold uppercase tracking-wide ${style}`}
    >
      {icon && <span>{icon}</span>}
      {category}
    </span>
  );
}
