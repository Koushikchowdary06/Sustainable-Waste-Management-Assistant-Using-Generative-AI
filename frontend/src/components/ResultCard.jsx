import CategoryChip from "./CategoryChip.jsx";

export default function ResultCard({ result, source }) {
  if (!result) return null;

  const {
    item,
    category,
    category_icon,
    is_recyclable,
    is_hazardous,
    is_reusable,
    disposal_instructions,
    recycling_steps = [],
    hazard_warning,
    eco_suggestions = [],
    accepted_at = [],
  } = result;

  return (
    <div className="bg-surface border border-border rounded-xl p-6 mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-condensed font-bold text-2xl capitalize">{item}</h2>
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryChip category={category} icon={category_icon} />
          {is_recyclable && (
            <span className="px-2.5 py-1 rounded-full bg-accent/15 text-accent border border-accent/40 text-xs font-mono uppercase">
              ♻ Recyclable
            </span>
          )}
          {is_hazardous && (
            <span className="px-2.5 py-1 rounded-full bg-hazardous/15 text-hazardous border border-hazardous/40 text-xs font-mono uppercase">
              ☣ Hazardous
            </span>
          )}
          {is_reusable && (
            <span className="px-2.5 py-1 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/40 text-xs font-mono uppercase">
              🔁 Reusable
            </span>
          )}
        </div>
      </div>

      {source === "static_fallback" && (
        <div className="mt-3 text-xs font-mono text-warn">
          ⚠ AI service unavailable — showing a general fallback guide.
        </div>
      )}

      {hazard_warning && (
        <div className="mt-4 bg-warn/10 border border-warn/40 text-amber-200 rounded-lg px-4 py-3 text-sm">
          ⚠️ {hazard_warning}
        </div>
      )}

      <section className="mt-5">
        <h3 className="text-accent font-mono text-xs uppercase tracking-wider mb-2">
          Disposal Instructions
        </h3>
        <p className="text-sm text-gray-200 leading-relaxed">{disposal_instructions}</p>
      </section>

      {recycling_steps.length > 0 && (
        <section className="mt-5">
          <h3 className="text-accent font-mono text-xs uppercase tracking-wider mb-2">
            Recycling Steps
          </h3>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-gray-200">
            {recycling_steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {eco_suggestions.length > 0 && (
        <section className="mt-5">
          <h3 className="text-accent font-mono text-xs uppercase tracking-wider mb-2">
            Eco-Friendly Suggestions
          </h3>
          <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-200">
            {eco_suggestions.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </section>
      )}

      {accepted_at.length > 0 && (
        <section className="mt-5">
          <h3 className="text-accent font-mono text-xs uppercase tracking-wider mb-2">
            Accepted At
          </h3>
          <div className="flex flex-wrap gap-2">
            {accepted_at.map((facility, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-surface2 border border-border text-xs font-mono text-muted"
              >
                {facility}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
