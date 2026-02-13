import { Sparkles, TrendingUp } from "lucide-react";

export default function SearchSuggest({ q, suggestions, trending, onPick }) {
  const show = q.trim().length > 0;
  return (
    <div className="absolute left-0 right-0 top-[calc(100%+10px)] glass rounded-2xl p-3">
      <div className="text-xs text-white/60 mb-2 flex items-center gap-2">
        <Sparkles size={14} /> Smart suggestions
      </div>

      {show ? (
        <div className="space-y-1">
          {suggestions.slice(0, 6).map(s => (
            <button
              key={s}
              className="w-full text-left rounded-xl px-3 py-2 hover:bg-white/10 transition"
              onClick={() => onPick(s)}
            >
              {s}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="text-xs text-white/60 mb-2 flex items-center gap-2 mt-2">
            <TrendingUp size={14} /> Trending
          </div>
          <div className="flex flex-wrap gap-2">
            {trending.map(t => (
              <button key={t} className="btn-ghost text-sm px-3 py-2" onClick={() => onPick(t)}>
                {t}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
