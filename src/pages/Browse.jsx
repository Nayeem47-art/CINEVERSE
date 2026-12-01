import { useState, useEffect } from "react";
import { GENRES, MOODS } from "../data/movies";
import { Grid } from "../components/MovieCard";
import { listMovies } from "../api/tmdb";
import { useAsync } from "../api/useAsync";

export default function Browse({ f, setF, g }) {
  const [q, setQ] = useState(f.q);
  useEffect(() => { const t = setTimeout(() => q !== f.q && setF({ ...f, q }), 400); return () => clearTimeout(t); }, [q]);
  useEffect(() => setQ(f.q), [f.q]);

  const { data, loading, error } = useAsync(() => listMovies(f), [f.q, f.genre, f.mood]);
  const chips = (key, items) => ["All", ...items].map((v) => (
    <button key={v} onClick={() => setF({ ...f, [key]: v, ...(key === "genre" ? { mood: "All" } : { genre: "All" }) })}
      className={`rounded-full border px-3 py-1 text-sm ${f[key] === v ? "border-red-500 bg-red-600" : "border-white/20 text-zinc-300"}`}>{v}</button>
  ));
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Discover</h1>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title..."
        className="mb-4 w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 outline-none focus:border-red-500" />
      <p className="mb-2 text-sm text-zinc-400">Genre</p>
      <div className="mb-4 flex flex-wrap gap-2">{chips("genre", GENRES)}</div>
      <p className="mb-2 text-sm text-zinc-400">Mood</p>
      <div className="mb-8 flex flex-wrap gap-2">{chips("mood", MOODS)}</div>
      <Grid list={data} loading={loading} error={error} {...g} />
    </div>
  );
}
