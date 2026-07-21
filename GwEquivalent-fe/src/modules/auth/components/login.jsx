
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../../config/api";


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
      const response = await fetch(
        `${API_URL}7292/api/User/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: form.username.trim(),
            password: form.password,
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          "Erreur renvoyée par l’API :",
          errorText
        );

        setError(
          "Nom d'utilisateur ou mot de passe incorrect."
        );

        return;
      }

      const data = await response.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.userName);
      localStorage.setItem("userId", data.userId);

      if (data.avatar) {
        localStorage.setItem("avatar", data.avatar);
      } else {
        localStorage.removeItem("avatar");
      }

      window.dispatchEvent(new Event("authChanged"));

      navigate("/");

      console.log("Réponse de connexion :", data);

      const token = data.token ?? "";

      const username =
        data.userName ??
        data.username ??
        "";

      const avatar =
        data.avatar ??
        data.avatarPath ??
        "";

      if (!token) {
        throw new Error(
          "Le serveur n’a pas renvoyé de token."
        );
      }

      localStorage.setItem("token", token);

      if (username) {
        localStorage.setItem("username", username);
      } else {
        localStorage.removeItem("username");
      }

      if (avatar) {
        localStorage.setItem("avatar", avatar);
      } else {
        localStorage.removeItem("avatar");
      }

      window.dispatchEvent(
        new Event("authChanged")
      );

      navigate("/");
    } catch (loginError) {
      console.error(
        "Erreur lors de la connexion :",
        loginError
      );

      setError(
        loginError.message ||
          "Impossible de se connecter au serveur."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative z-10 mx-auto max-w-md px-6 py-16">
      <section className="rounded-xl border border-[#2a2a2a]/80 bg-[#141416] p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#a8a892]">
            Imperial Archives
          </p>

          <h1 className="mt-3 font-serif text-3xl font-light text-white">
            Connexion
          </h1>

          <p className="mt-3 font-mono text-xs text-[#a8a892]/80">
            Accédez à votre compte Warhammer Proxy Tactical
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block font-sans text-xs uppercase tracking-widest text-[#c5a059]"
            >
              Nom d&apos;utilisateur
            </label>

            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
              disabled={loading}
              placeholder="Votre pseudo"
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0b] px-4 py-3 text-sm text-[#e0e0d6] outline-none transition placeholder:text-[#666] focus:border-[#c5a059] disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block font-sans text-xs uppercase tracking-widest text-[#c5a059]"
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
              autoComplete="current-password"
              disabled={loading}
              placeholder="Votre mot de passe"
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0b] px-4 py-3 text-sm text-[#e0e0d6] outline-none transition placeholder:text-[#666] focus:border-[#c5a059] disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {error && (
            <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3">
              <p className="text-xs text-red-300">
                {error}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-md border border-[#c5a059]/50 bg-[#c5a059]/10 px-5 py-3 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/20 hover:text-[#f5f0df] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Connexion..."
              : "Se connecter"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            disabled={loading}
            className="cursor-pointer text-xs text-[#a8a892] transition hover:text-[#c5a059] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Retour à l&apos;accueil
          </button>
        </div>
      </section>
    </main>
  );
}

