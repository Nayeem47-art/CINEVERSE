const KEY = import.meta.env.VITE_TMDB_KEY;
const BASE = "https://api.themoviedb.org/3";

export const img = (p, size = "w500") => (p ? `https://image.tmdb.org/t/p/${size}${p}` : null);

// Mood -> TMDB genre ids ("|" means OR)
const MOOD_GENRES = {
  Happy: "35|16",
  Romantic: "10749",
  Emotional: "18",
  Thrilling: "53|28",
  Relaxing: "16|10751|99",
};
export const GENRE_IDS = { Action: 28, Drama: 18, Comedy: 35, Romance: 10749, "Sci-Fi": 878, Thriller: 53, Animation: 16 };

async function get(path, params = {}) {
  if (!KEY) throw new Error("Missing VITE_TMDB_KEY. Add it to .env and to Vercel environment variables.");
  const u = new URL(BASE + path);
  u.searchParams.set("api_key", KEY);
  Object.entries(params).forEach(([k, v]) => v != null && v !== "" && u.searchParams.set(k, v));
  const r = await fetch(u);
  if (!r.ok) throw new Error(`TMDB error ${r.status}`);
  return r.json();
}

const norm = (m) => ({
  id: m.id,
  title: m.title,
  year: (m.release_date || "").slice(0, 4) || "—",
  rating: m.vote_average ? Number(m.vote_average.toFixed(1)) : "N/A",
  image: img(m.poster_path),
  backdrop: img(m.backdrop_path, "w1280"),
  desc: m.overview || "No description available.",
  colors: ["#27272a", "#52525b"],
});

export async function listMovies({ q = "", genre = "All", mood = "All", page = 1 } = {}) {
  let data;
  if (q.trim()) {
    data = await get("/search/movie", { query: q.trim(), page, include_adult: false });
  } else if (genre !== "All" || mood !== "All") {
    const with_genres = genre !== "All" ? GENRE_IDS[genre] : MOOD_GENRES[mood];
    data = await get("/discover/movie", { with_genres, sort_by: "popularity.desc", "vote_count.gte": 200, page, include_adult: false });
  } else {
    data = await get("/movie/popular", { page });
  }
  return data.results.map(norm);
}

export async function topRated() {
  return (await get("/movie/top_rated")).results.slice(0, 8).map(norm);
}

export async function trending() {
  return (await get("/trending/movie/week")).results.slice(0, 8).map(norm);
}

export async function movieDetails(id, region = "BD") {
  const d = await get(`/movie/${id}`, { append_to_response: "videos,credits,watch/providers,external_ids" });
  const vids = d.videos?.results || [];
  const trailer = vids.find((v) => v.site === "YouTube" && v.type === "Trailer") || vids.find((v) => v.site === "YouTube");
  const wp = d["watch/providers"]?.results || {};
  const p = wp[region] || wp.US || null;
  return {
    ...norm(d),
    genres: (d.genres || []).map((g) => g.name),
    runtime: d.runtime,
    tagline: d.tagline,
    imdbId: d.external_ids?.imdb_id,
    trailerKey: trailer?.key || null,
    cast: (d.credits?.cast || []).slice(0, 10).map((c) => ({ name: c.name, role: c.character, photo: img(c.profile_path, "w185") })),
    providers: p
      ? {
          link: p.link,
          groups: [["Stream", p.flatrate], ["Rent", p.rent], ["Buy", p.buy]]
            .filter(([, list]) => list?.length)
            .map(([label, list]) => ({ label, list: list.map((x) => ({ name: x.provider_name, logo: img(x.logo_path, "w92") })) })),
        }
      : null,
  };
}
