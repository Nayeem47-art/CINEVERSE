import { useState } from "react";
import { Poster } from "../components/MovieCard";
import { movieDetails } from "../api/tmdb";
import { useAsync } from "../api/useAsync";

export default function Details({ m: base, user, go, saved, onSave, reviews, onReview }) {
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [play, setPlay] = useState(false);
  const { data, loading, error } = useAsync(() => (base ? movieDetails(base.id) : Promise.resolve(null)), [base?.id]);
  if (!base) return <p>No movie selected.</p>;
  const m = { ...base, ...(data || {}) };

  const submit = (e) => {
    e.preventDefault();
    setOk("");
    if (!user) return go("auth");
    if (text.trim().length < 10) return setErr("Review must be at least 10 characters.");
    setErr("");
    onReview(m.id, { name: user.name || user.email, stars, text: text.trim() });
    setText("");
    setOk("Review posted!");
  };

  return (
    <div className="-mx-4 -mt-8">
      {/* Hero / intro image */}
      <div className="relative h-64 w-full overflow-hidden md:h-96">
        {m.backdrop && <img src={m.backdrop} alt="" className="h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
        {m.trailerKey && (
          <button onClick={() => setPlay(true)} aria-label="Play trailer"
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600/90 text-3xl shadow-xl hover:bg-red-500">▶</button>
        )}
      </div>

      <div className="px-4">
        <div className="-mt-24 grid gap-8 md:grid-cols-3">
          <Poster m={m} className="relative z-10 aspect-[2/3] rounded-xl shadow-2xl" />
          <div className="md:col-span-2 md:pt-24">
            <h1 className="text-4xl font-black">{m.title}</h1>
            {m.tagline && <p className="mt-1 italic text-zinc-400">{m.tagline}</p>}
            <p className="mt-2 text-zinc-400">
              {m.year} · ★ {m.rating}{m.runtime ? ` · ${Math.floor(m.runtime / 60)}h ${m.runtime % 60}m` : ""}{m.genres?.length ? ` · ${m.genres.join(", ")}` : ""}
            </p>
            {error && <p className="mt-2 text-sm text-red-400">Could not load full details: {error.message}</p>}
            <p className="mt-4 text-zinc-200">{m.desc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {m.trailerKey && <button onClick={() => setPlay(true)} className="rounded-full bg-red-600 px-6 py-2 font-semibold hover:bg-red-500">▶ Watch Trailer</button>}
              <button onClick={() => onSave(m)} className="rounded-full border border-white/20 px-6 py-2 font-semibold hover:border-red-500">
                {saved ? "Remove from Watchlist" : "+ Add to Watchlist"}
              </button>
              {m.imdbId && <a href={`https://www.imdb.com/title/${m.imdbId}/`} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-6 py-2 font-semibold hover:border-yellow-400">IMDb ↗</a>}
            </div>
          </div>
        </div>

        {loading && <p className="mt-8 text-zinc-400">Loading details...</p>}

        {play && m.trailerKey && (
          <div className="mt-8">
            <div className="aspect-video overflow-hidden rounded-xl bg-black">
              <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${m.trailerKey}?autoplay=1`} title="Trailer"
                allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
          </div>
        )}

        {m.cast?.length > 0 && (
          <>
            <h2 className="mb-3 mt-10 text-2xl font-bold">Cast</h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {m.cast.map((c) => (
                <div key={c.name + c.role} className="w-24 shrink-0 text-center">
                  <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-zinc-800">
                    {c.photo && <img src={c.photo} alt={c.name} loading="lazy" className="h-full w-full object-cover" />}
                  </div>
                  <p className="mt-2 text-xs font-semibold">{c.name}</p>
                  <p className="text-xs text-zinc-400">{c.role}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {data && (
          <>
            <h2 className="mb-3 mt-10 text-2xl font-bold">Where to watch</h2>
            {m.providers?.groups?.length ? (
              <div className="space-y-3 rounded-xl bg-zinc-900 p-4">
                {m.providers.groups.map((gr) => (
                  <div key={gr.label}>
                    <p className="mb-2 text-sm text-zinc-400">{gr.label}</p>
                    <div className="flex flex-wrap gap-3">
                      {gr.list.map((p) => (
                        <a key={p.name} href={m.providers.link} target="_blank" rel="noreferrer" title={p.name} className="flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-2 text-sm hover:bg-zinc-700">
                          {p.logo && <img src={p.logo} alt="" className="h-6 w-6 rounded" />}{p.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="text-xs text-zinc-500">Availability data by JustWatch via TMDB.</p>
              </div>
            ) : <p className="text-zinc-400">No streaming info available for your region.</p>}
          </>
        )}

        <h2 className="mb-3 mt-10 text-2xl font-bold">Reviews</h2>
        <form onSubmit={submit} className="space-y-3 rounded-xl bg-zinc-900 p-4">
          <select value={stars} onChange={(e) => setStars(Number(e.target.value))} className="rounded bg-zinc-800 p-2">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}
          </select>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder="Write your review..."
            className="w-full rounded bg-zinc-800 p-3 outline-none focus:ring-1 focus:ring-red-500" />
          {err && <p className="text-sm text-red-400">{err}</p>}
          {ok && <p className="text-sm text-green-400">{ok}</p>}
          <button className="rounded bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-500">{user ? "Post Review" : "Login to review"}</button>
        </form>
        <div className="mt-4 space-y-3 pb-8">
          {reviews.length === 0 && <p className="text-zinc-400">No reviews yet. Be the first!</p>}
          {reviews.map((r, i) => (
            <div key={i} className="rounded-xl bg-zinc-900 p-4">
              <p className="font-semibold">{r.name} <span className="text-yellow-400">{"★".repeat(r.stars)}</span></p>
              <p className="mt-1 text-zinc-300">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
