import { Grid } from "../components/MovieCard";

export default function Watchlist({ user, go, g }) {
  if (!user) return (
    <div className="py-20 text-center">
      <p className="mb-4 text-zinc-300">Please login to use your watchlist.</p>
      <button onClick={() => go("auth")} className="rounded-full bg-red-600 px-6 py-2 font-semibold">Login</button>
    </div>
  );
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">My Watchlist</h1>
      {g.watch.length ? <Grid list={g.watch} {...g} /> : <p className="text-zinc-400">Your watchlist is empty. Tap the heart on any movie.</p>}
    </div>
  );
}
