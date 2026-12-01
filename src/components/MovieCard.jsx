import { useState } from "react";

export function Poster({ m, className = "" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(m.image) && !imgFailed;

  return (
    <div
      className={`group relative flex items-end overflow-hidden ${showImage ? "" : "p-3"} ${className}`}
      style={{ background: `linear-gradient(160deg, ${m.colors?.[0] || "#27272a"}, ${m.colors?.[1] || "#52525b"})` }}
    >
      {showImage ? (
        <img
          src={m.image}
          alt={m.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="relative z-10 w-full rounded-lg bg-black/55 px-2.5 py-1.5 backdrop-blur-[2px]">
          <span className="text-lg font-black leading-tight text-white drop-shadow-lg">{m.title}</span>
        </div>
      )}
    </div>
  );
}

export default function MovieCard({ m, onOpen, saved, onSave }) {
  return (
    <div className="overflow-hidden rounded-xl bg-zinc-900 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-red-900/30">
      <button onClick={() => onOpen(m)} className="block w-full text-left">
        <Poster m={m} className="aspect-[2/3]" />
      </button>
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{m.title}</p>
          <p className="text-xs text-zinc-400">{m.year} · ★ {m.rating}</p>
        </div>
        <button onClick={() => onSave(m)} title="Watchlist" className="text-xl">{saved ? "❤️" : "🤍"}</button>
      </div>
    </div>
  );
}

export function Grid({ list, open, isSaved, toggle, loading, error }) {
  if (error) return <p className="text-red-400">Could not load movies: {error.message}</p>;
  if (loading) return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[2/3] animate-pulse rounded-xl bg-zinc-900" />)}
    </div>
  );
  if (!list?.length) return <p className="text-zinc-400">No movies found.</p>;
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {list.map((m) => <MovieCard key={m.id} m={m} onOpen={open} saved={isSaved(m.id)} onSave={toggle} />)}
    </div>
  );
}
