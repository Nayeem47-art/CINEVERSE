import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Profile({ user, go, count }) {
  if (!user) return <p className="py-20 text-center">Please login first.</p>;
  const row = (k, v) => <p className="border-b border-white/10 py-2"><span className="text-zinc-400">{k}: </span>{v}</p>;
  return (
    <div className="mx-auto max-w-md rounded-2xl bg-zinc-900 p-6">
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-600 text-3xl font-black">
        {(user.name || user.email)[0].toUpperCase()}
      </div>
      {row("Name", user.name || "Not set")}
      {row("Email", user.email)}
      {row("Member since", user.since)}
      {row("Watchlist movies", count)}
      <button onClick={async () => { await signOut(auth); go("home"); }}
        className="mt-6 w-full rounded-lg bg-red-600 py-2 font-semibold hover:bg-red-500">Logout</button>
    </div>
  );
}
