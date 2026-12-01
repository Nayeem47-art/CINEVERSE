import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";

export default function Auth({ go, refresh }) {
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [err, setErr] = useState({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (reg && !f.name.trim()) e.name = "Name is required.";
    if (!f.email) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (!f.password) e.password = "Password is required.";
    else if (f.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (reg && f.confirm !== f.password) e.confirm = "Passwords do not match.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setMsg("");
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      if (reg) {
        const c = await createUserWithEmailAndPassword(auth, f.email, f.password);
        await updateProfile(c.user, { displayName: f.name.trim() });
        refresh();
      } else {
        await signInWithEmailAndPassword(auth, f.email, f.password);
      }
      setMsg(reg ? "Account created! Redirecting..." : "Login successful! Redirecting...");
      setTimeout(() => go("home"), 800);
    } catch (x) {
      setErr({ form: (x.code || "Something went wrong").replace("auth/", "").replace(/-/g, " ") });
    }
    setBusy(false);
  };

  const field = (name, label, type = "text") => (
    <div key={name}>
      <label className="mb-1 block text-sm text-zinc-300">{label}</label>
      <input name={name} type={type} value={f[name]} onChange={change}
        className="w-full rounded-lg bg-zinc-800 px-3 py-2 outline-none focus:ring-1 focus:ring-red-500" />
      {err[name] && <p className="mt-1 text-sm text-red-400">{err[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-2xl bg-zinc-900 p-6">
      <h1 className="text-2xl font-bold">{reg ? "Create account" : "Welcome back"}</h1>
      {reg && field("name", "Full name")}
      {field("email", "Email", "email")}
      {field("password", "Password", "password")}
      {reg && field("confirm", "Confirm password", "password")}
      {err.form && <p className="rounded bg-red-950 p-2 text-sm capitalize text-red-300">{err.form}</p>}
      {msg && <p className="rounded bg-green-950 p-2 text-sm text-green-300">{msg}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-red-600 py-2 font-semibold hover:bg-red-500 disabled:opacity-50">
        {busy ? "Please wait..." : reg ? "Register" : "Login"}
      </button>
      <p className="text-center text-sm text-zinc-400">
        {reg ? "Already have an account?" : "New to Cineverse?"}{" "}
        <button type="button" onClick={() => { setReg(!reg); setErr({}); setMsg(""); }} className="text-red-400 underline">
          {reg ? "Login" : "Register"}
        </button>
      </p>
    </form>
  );
}
