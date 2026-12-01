import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import Details from "./pages/Details";
import Watchlist from "./pages/Watchlist";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";

const snap = (u) => (u ? { name: u.displayName, email: u.email, uid: u.uid, since: u.metadata.creationTime } : null);

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [movie, setMovie] = useState(null);
  const [watch, setWatch] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cineverse-watch")) || []; } catch { return []; }
  });
  const [reviews, setReviews] = useState({});
  const [f, setF] = useState({ q: "", genre: "All", mood: "All" });

  useEffect(() => onAuthStateChanged(auth, (u) => setUser(snap(u))), []);
  useEffect(() => {
    try { localStorage.setItem("cineverse-watch", JSON.stringify(watch)); } catch {}
  }, [watch]);

  const go = (p, m) => { setPage(p); if (m) setMovie(m); window.scrollTo(0, 0); };
  const isSaved = (id) => watch.some((w) => w.id === id);
  const toggle = (m) => {
    if (!user) return go("auth");
    setWatch((w) => (w.some((x) => x.id === m.id) ? w.filter((x) => x.id !== m.id) : [...w, { id: m.id, title: m.title, year: m.year, rating: m.rating, image: m.image, colors: m.colors, desc: m.desc }]));
  };
  const addReview = (id, r) => setReviews((rs) => ({ ...rs, [id]: [r, ...(rs[id] || [])] }));
  const g = { open: (m) => go("details", m), watch, isSaved, toggle };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar page={page} go={go} user={user} />
      {page === "home" ? <Home go={go} setF={setF} g={g} /> : (
        <main className="mx-auto max-w-6xl px-4 py-8">
          {page === "browse" && <Browse f={f} setF={setF} g={g} />}
          {page === "details" && <Details key={movie?.id} m={movie} user={user} go={go} saved={movie && isSaved(movie.id)} onSave={toggle} reviews={(movie && reviews[movie.id]) || []} onReview={addReview} />}
          {page === "watchlist" && <Watchlist user={user} go={go} g={g} />}
          {page === "profile" && <Profile user={user} go={go} count={watch.length} />}
          {page === "auth" && <Auth go={go} refresh={() => setUser(snap(auth.currentUser))} />}
        </main>
      )}
      <footer className="border-t border-white/10 py-6 text-center text-sm text-zinc-500">
        © Cineverse · Movie data and images from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </div>
  );
}
