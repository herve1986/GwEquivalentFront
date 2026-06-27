import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  const [universes, setUniverses] = useState([]);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    async function loadUniverses() {
      try {
        const response = await fetch("https://localhost:7292/api/Universes");
        const data = await response.json();

        setUniverses(data);
      } catch (error) {
        console.error("Erreur lors du chargement des univers :", error);
      }
    }

    const loadAuth = () => {
      const storedUsername = localStorage.getItem("username");
      setUsername(storedUsername);

      if (storedUsername) {
        loadUniverses();
      } else {
        setUniverses([]);
      }
    };

    loadAuth();

    window.addEventListener("authChanged", loadAuth);

    return () => {
      window.removeEventListener("authChanged", loadAuth);
    };
  }, []);

  const goToUniverse = (universeId) => {
  navigate(`/universes/${universeId}/armies`);
  setUniversesOpen(false);
  };

  return (
    <main className="flex-1 flex flex-col justify-center max-w-4xl mx-auto px-6 py-12 relative z-10 w-full space-y-10">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
          WARHAMMER
          <span className="text-[#c5a059] italic font-serif">
            {" "}
            Proxy Tactical
          </span>
        </h1>

        <div className="w-40 h-0.5 bg-[#c5a059] mx-auto opacity-60"></div>

        <p className="text-xs md:text-sm font-sans text-[#a8a892] max-w-xl mx-auto leading-relaxed uppercase tracking-wider">
          Trouvez et centralisez d&apos;excellents plans d&apos;impression 3D
          (fichiers STL) pour servir d&apos;alternatives créatives ou de proxies
          aux figurines et unités officiels Games Workshop.
        </p>
      </div>

      {username ? (
        <div className="border border-[#2a2a2a]/60 rounded-xl bg-[#111112]/40 divide-y divide-[#2a2a2a]/30 overflow-hidden shadow-2xl">
          {universes.map((universe, index) => (
            <button
              key={universe.universeId}
              onClick={() => goToUniverse(universe.universeId)}
              type="button"
              className="group relative flex w-full flex-col justify-between gap-4 px-6 py-5 text-left transition-all duration-300 hover:bg-white/[0.015] md:flex-row md:items-center md:px-8 md:py-6 cursor-pointer"
            >
              <div
                className="absolute left-0 top-0 w-1.5 h-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ backgroundColor: "rgb(197, 160, 89)" }}
              />

              <div className="flex items-center gap-4 md:gap-6">
                <span className="font-mono text-xs text-[#444] group-hover:text-white/80 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl md:text-2xl font-serif font-light text-[#e0e0d6] group-hover:text-white transition-colors">
                      {universe.universeName}
                    </h2>
                  </div>

                  <p className="text-xs text-[#a8a892] max-w-xl group-hover:text-[#c0c0b8] transition-colors line-clamp-1">
                    {universe.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-[#2a2a2a]/40 pt-3 md:pt-0">
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-mono tracking-wider px-2 py-0.5 uppercase rounded border bg-[#c5a059]/10 text-[#c5a059] border-[#c5a059]/20">
                    {universe.tag}
                  </span>
                </div>

                <div
                  className="flex items-center gap-2 text-xs font-mono transition-transform duration-300 group-hover:translate-x-1"
                  style={{ color: "rgb(197, 160, 89)" }}
                >
                  <span className="text-[9px] tracking-widest uppercase font-sans font-bold hidden sm:inline">
                    Explorer
                  </span>

                  <span>→</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="border border-[#2a2a2a]/60 rounded-xl bg-[#111112]/40 p-8 text-center shadow-2xl">
          <p className="text-sm text-[#a8a892] uppercase tracking-wider">
            Connectez-vous pour accéder aux univers.
          </p>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-6 rounded-md border border-[#c5a059]/50 px-6 py-3 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/10 hover:text-[#f5f0df] cursor-pointer"
          >
            Connexion
          </button>
        </div>
      )}
    </main>
  );
}