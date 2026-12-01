import { MOODS } from "../data/movies";
import { Grid } from "../components/MovieCard";
import { topRated, trending, listMovies } from "../api/tmdb";
import { useAsync } from "../api/useAsync";

function MoodRow({ mood, g }) {
  const { data, loading, error } = useAsync(() => listMovies({ mood }).then((l) => l.slice(0, 4)), [mood]);
  return (
    <div className="rounded-2xl border border-cineverse-border bg-cineverse-surface/70 p-5">
      <h3 className="mb-4 text-lg font-bold text-zinc-100">{mood}</h3>
      <Grid list={data} loading={loading} error={error} {...g} />
    </div>
  );
}

export default function Home({ go, setF, g }) {
  const top = useAsync(topRated, []);
  const hot = useAsync(trending, []);

  return (
    <div>
      <section className="bg-gradient-to-br from-red-950 via-zinc-950 to-indigo-950 px-4 py-20 text-center md:py-32">
        <h1 className="text-4xl font-black md:text-6xl">Find your next <span className="text-red-500">favourite</span> movie</h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-300">Explore by genre or mood, watch trailers, read reviews and build your own watchlist.</p>
        <button onClick={() => go("browse")} className="mt-8 rounded-full bg-red-600 px-8 py-3 font-semibold hover:bg-red-500">Start Exploring</button>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-4 text-2xl font-bold">What is your mood?</h2>
        <div className="flex flex-wrap gap-3">
          {MOODS.map((m) => (
            <button key={m} onClick={() => { setF({ q: "", genre: "All", mood: m }); go("browse"); }}
              className="rounded-xl border border-white/10 bg-zinc-900 px-5 py-3 hover:border-red-500">{m}</button>
          ))}
        </div>
        <h2 className="mb-4 mt-12 text-2xl font-bold">Trending This Week</h2>
        <Grid list={hot.data?.slice(0, 4)} loading={hot.loading} error={hot.error} {...g} />
        <h2 className="mb-4 mt-12 text-2xl font-bold">Top Rated</h2>
        <Grid list={top.data?.slice(0, 4)} loading={top.loading} error={top.error} {...g} />
      </section>
      <section aria-label="Cineverse Mood Collections" className="mx-auto max-w-6xl border-t border-white/10 px-4 py-10">
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">Cineverse Mood Lists</h2>
        <div className="space-y-8">{MOODS.map((m) => <MoodRow key={m} mood={m} g={g} />)}</div>
      </section>
    </div>
  );
}
