import { useState } from "react";

export default function Navbar({ page, go, user }) {
  const [open, setOpen] = useState(false);
  const links = [["home", "Home"], ["browse", "Discover"], ["watchlist", "Watchlist"], user ? ["profile", "Profile"] : ["auth", "Login"]];
  const item = ([k, l]) => (
    <button key={k} onClick={() => { go(k); setOpen(false); }}
      className={`px-3 py-2 text-left text-sm ${page === k ? "text-red-400" : "text-zinc-300 hover:text-white"}`}>{l}</button>
  );
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => go("home")} className="text-xl font-black tracking-widest text-red-500">CINEVERSE</button>
        <nav className="hidden gap-1 md:flex">{links.map(item)}</nav>
        <button className="text-2xl md:hidden" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && <nav className="flex flex-col border-t border-white/10 px-4 pb-3 md:hidden">{links.map(item)}</nav>}
    </header>
  );
}
