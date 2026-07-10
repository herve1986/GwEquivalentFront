
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://localhost:7292";

export default function Navbar() {
  const navigate = useNavigate();

  const [universesOpen, setUniversesOpen] = useState(false);
  const [universes, setUniverses] = useState([]);
  const [username, setUsername] = useState(null);
  const [avatar, setAvatar] = useState("");
  const [avatarError, setAvatarError] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    async function loadUniverses() {
      try {
        const response = await fetch(
          `${API_URL}/api/Universes`
        );

        if (!response.ok) {
          throw new Error(
            "Erreur lors du chargement des univers."
          );
        }

        const data = await response.json();

        setUniverses(
          Array.isArray(data) ? data : []
        );
      } catch (error) {
        console.error(
          "Erreur lors du chargement des univers :",
          error
        );

        setUniverses([]);
      }
    }

    const loadAuth = () => {
      const storedUsername =
        localStorage.getItem("username");

      const storedAvatar =
        localStorage.getItem("avatar");

      setUsername(storedUsername);
      setAvatar(storedAvatar ?? "");
      setAvatarError(false);

      if (storedUsername) {
        loadUniverses();
      } else {
        setUniverses([]);
        setUniversesOpen(false);
        setUserMenuOpen(false);
      }
    };

    loadAuth();

    window.addEventListener(
      "authChanged",
      loadAuth
    );

    return () => {
      window.removeEventListener(
        "authChanged",
        loadAuth
      );
    };
  }, []);

  const avatarUrl = avatar
    ? avatar.startsWith("http")
      ? avatar
      : `${API_URL}${avatar}`
    : "";

  const goToUniverse = (universeId) => {
    navigate(`/universes/${universeId}/armies`);
    setUniversesOpen(false);
  };

  const goToProfile = () => {
    setUserMenuOpen(false);
    navigate("/profil");
  };

  const goToAdmin = () => {
    setUserMenuOpen(false);
    navigate("/admin");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("avatar");

    setUsername(null);
    setAvatar("");
    setAvatarError(false);
    setUniverses([]);
    setUniversesOpen(false);
    setUserMenuOpen(false);

    window.dispatchEvent(
      new Event("authChanged")
    );

    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-[#3d3d33] bg-[#0a0a0b]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-5 md:flex-row md:py-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="cursor-pointer space-y-1 text-center md:text-left"
        >
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#a8a892]">
            Imperial Archives
          </p>

          <h1
            id="app-main-title"
            className="font-serif text-3xl font-light tracking-tight text-[#e0e0d6] md:text-4xl"
          >
            Warhammer{" "}
            <span className="font-serif italic text-[#c5a059]">
              Proxy Tactical
            </span>
          </h1>

          <p className="font-mono text-xs text-[#a8a892]/80">
            Index des plans d&apos;impression 3D pour
            Warhammer
          </p>
        </button>

        <div className="flex items-center gap-4">
          {username && (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setUniversesOpen(
                    (currentValue) => !currentValue
                  );

                  setUserMenuOpen(false);
                }}
                className="h-12 cursor-pointer rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-5 py-2 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df]"
              >
                Choisir un univers
              </button>

              {universesOpen && (
                <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl">
                  {universes.length > 0 ? (
                    universes.map((universe) => (
                      <button
                        key={
                          universe.universeId ??
                          universe.id
                        }
                        type="button"
                        onClick={() =>
                          goToUniverse(
                            universe.universeId ??
                              universe.id
                          )
                        }
                        className="h-12 block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                      >
                        {universe.universeName ??
                          universe.name}
                      </button>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-xs text-[#666]">
                      Aucun univers disponible.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {username ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(
                    (currentValue) => !currentValue
                  );

                  setUniversesOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-3 py-2 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c5a059]/50 bg-[#141416]">
                  {avatarUrl && !avatarError ? (
                    <img
                      src={avatarUrl}
                      alt={`Avatar de ${username}`}
                      onError={() =>
                        setAvatarError(true)
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-serif text-sm text-[#c5a059]">
                      {username
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                  )}
                </div>

                <span className="max-w-32 truncate">
                  {username}
                </span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl">
                  <div className="flex items-center gap-3 border-b border-[#2a2a2a] px-4 py-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c5a059]/50 bg-[#141416]">
                      {avatarUrl && !avatarError ? (
                        <img
                          src={avatarUrl}
                          alt={`Avatar de ${username}`}
                          onError={() =>
                            setAvatarError(true)
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-serif text-base text-[#c5a059]">
                          {username
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      )}
                    </div>

                    <span className="truncate text-xs text-[#e0e0d6]">
                      {username}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={goToProfile}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                  >
                    Profil
                  </button>

                  <button
                    type="button"
                    onClick={goToAdmin}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                  >
                    Admin
                  </button>

                  <button
                    type="button"
                    onClick={logout}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-red-400 transition hover:bg-[#141416] hover:text-red-300"
                  >
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="cursor-pointer rounded-md border border-[#c5a059]/50 px-5 py-2 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/10 hover:text-[#f5f0df]"
            >
              Connexion
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

