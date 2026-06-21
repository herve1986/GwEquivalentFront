import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("https://localhost:7292/api/User/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        }),
      });

      if (!response.ok) {
        setError("Nom d'utilisateur ou mot de passe incorrect.");
        return;
      }

      const data = await response.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.userName) {
        localStorage.setItem("username", data.userName);
      }

      window.dispatchEvent(new Event("authChanged"));

      navigate("/");

    } catch (error) {
      console.error("Erreur lors de la connexion :", error);
      setError("Impossible de se connecter au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-md mx-auto px-6 py-16 relative z-10">
      <section className="border border-[#2a2a2a]/80 rounded-xl bg-[#141416] p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <p className="text-[#a8a892] uppercase tracking-[0.3em] text-[10px] font-sans">
            Imperial Archives
          </p>

          <h1 className="mt-3 text-3xl font-serif font-light text-white">
            Connexion
          </h1>

          <p className="mt-3 text-xs text-[#a8a892]/80 font-mono">
            Accédez à votre compte Warhammer Proxy Tactical
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-xs uppercase tracking-widest text-[#c5a059] font-sans"
            >
              Nom d'utilisateur
            </label>

            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0b] px-4 py-3 text-sm text-[#e0e0d6] placeholder-[#666] outline-none transition focus:border-[#c5a059]"
              placeholder="Votre pseudo"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs uppercase tracking-widest text-[#c5a059] font-sans"
            >
              Mot de passe
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0b] px-4 py-3 text-sm text-[#e0e0d6] placeholder-[#666] outline-none transition focus:border-[#c5a059]"
              placeholder="Votre mot de passe"
            />
          </div>

          {error && (
            <p className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md border border-[#c5a059]/50 bg-[#c5a059]/10 px-5 py-3 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/20 hover:text-[#f5f0df] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-xs text-[#a8a892] hover:text-[#c5a059] transition cursor-pointer"
          >
            Retour à l'accueil
          </button>
        </div>
      </section>
    </main>
  );
}