import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [universesOpen, setUniversesOpen] = useState(false);
  const [universes, setUniverses] = useState([]);
  const [username, setUsername] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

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
        setUniversesOpen(false);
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

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");

  setUsername(null);
  setUniverses([]);
  setUniversesOpen(false);
  setUserMenuOpen(false);

  window.dispatchEvent(new Event("authChanged"));

  navigate("/");
};

  return (
    <nav className="border-b border-[#3d3d33] bg-[#0a0a0b]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-5 md:py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <button
          onClick={() => navigate("/")}
          type="button"
          className="space-y-1 text-center md:text-left cursor-pointer"
        >
          <p className="text-[#a8a892] uppercase tracking-[0.3em] text-[10px] font-sans">
            Imperial Archives
          </p>

          <div>
            <h1
              id="app-main-title"
              className="text-3xl md:text-4xl font-serif font-light tracking-tight text-[#e0e0d6]"
            >
              Warhammer{" "}
              <span className="text-[#c5a059] italic font-serif">
                Proxy Tactical
              </span>
            </h1>
          </div>

          <p className="text-xs text-[#a8a892]/80 font-mono">
            Index des plans d'impression 3D pour Warhammer
          </p>
        </button>

        <div className="flex items-center gap-4">
          {username && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setUniversesOpen(!universesOpen)}
              className="rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-5 py-2 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df] cursor-pointer"
            >
              Choisir un univers
            </button>

            {universesOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl z-50 overflow-hidden">
                {universes.map((universe) => (
                  <button
                    key={universe.universeId}
                    type="button"
                    onClick={() => goToUniverse(universe.universeId)}
                    className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-[#c5a059] hover:bg-[#141416] hover:text-[#f5f0df] cursor-pointer"
                  >
                    {universe.universeName}
                  </button>
                ))}
              </div>
            )}
          </div>
          )}

          {username ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-5 py-2 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df] cursor-pointer"
            >
              {username}
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl z-50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => navigate("/profil")}
                  className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-[#c5a059] hover:bg-[#141416] hover:text-[#f5f0df] cursor-pointer"
                >
                  Profil
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/admin")}
                  className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-[#c5a059] hover:bg-[#141416] hover:text-[#f5f0df] cursor-pointer"
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-red-400 hover:bg-[#141416] hover:text-red-300 cursor-pointer"
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            type="button"
            className="rounded-md border border-[#c5a059]/50 px-5 py-2 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/10 hover:text-[#f5f0df] cursor-pointer"
          >
            Connexion
          </button>
        )}
        </div>
      </div>
    </nav>
  );
}