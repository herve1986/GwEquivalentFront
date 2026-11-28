
import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../../config/apiFetch";
import { API_URL } from "../../../config/api";

export default function Navbar() {
  const navigate = useNavigate();

  const universesMenuRef = useRef(null);
  const userMenuRef = useRef(null);

  const [universesOpen, setUniversesOpen] = useState(false);
  const [universes, setUniverses] = useState([]);

  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");
  const [avatarVersion, setAvatarVersion] = useState(Date.now());
  const [avatarError, setAvatarError] = useState(false);

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [universesLoading, setUniversesLoading] = useState(false);

  /*
   * Construit l'URL complète de l'avatar.
   */
  const getAvatarUrl = useCallback(
    (avatarPath) => {
      if (!avatarPath) {
        return "";
      }

      const separator = avatarPath.includes("?") ? "&" : "?";

      if (
        avatarPath.startsWith("http://") ||
        avatarPath.startsWith("https://")
      ) {
        return `${avatarPath}${separator}v=${avatarVersion}`;
      }

      const normalizedPath = avatarPath.replace(/^\/+/, "");

      return `${API_URL.replace(/\/+$/, "")}/${normalizedPath}${separator}v=${avatarVersion}`;
    },
    [avatarVersion]
  );

  const avatarUrl = getAvatarUrl(avatar);

  /*
   * Charge les univers disponibles.
   */
  const loadUniverses = useCallback(async () => {
    try {
      setUniversesLoading(true);

      const response = await apiFetch("/api/Universes", {
        method: "GET",
      });

      if (response.status === 401) {
        throw new Error(
          "Votre session a expiré. Veuillez vous reconnecter."
        );
      }

      if (!response.ok) {
        const responseText = await response.text();

        throw new Error(
          responseText || `Erreur HTTP ${response.status}`
        );
      }

      const data = await response.json();

      setUniverses(Array.isArray(data) ? data : []);
    } catch (loadError) {
      console.error(
        "Erreur lors du chargement des univers :",
        loadError
      );

      setUniverses([]);
    } finally {
      setUniversesLoading(false);
    }
  }, []);

  /*
   * Recharge les informations utilisateur.
   */
  useEffect(() => {
    let isMounted = true;

    const refreshAuth = async () => {
      const storedUsername =
        localStorage.getItem("username") ?? "";

      const storedAvatar =
        localStorage.getItem("avatar") ?? "";

      const storedToken =
        localStorage.getItem("token");

      if (!isMounted) return;

      setUsername(storedUsername);
      setAvatar(storedAvatar);
      setAvatarVersion(Date.now());
      setAvatarError(false);

      if (storedUsername && storedToken) {
        await loadUniverses();
      } else {
        setUniverses([]);
        setUniversesOpen(false);
        setUserMenuOpen(false);
      }
    };

    refreshAuth();

    const handleStorage = (event) => {
      if (
        !event ||
        ["token", "username", "avatar"].includes(event.key)
      ) {
        refreshAuth();
      }
    };

    const handleAuthChanged = () => {
      refreshAuth();
    };

    window.addEventListener("authChanged", handleAuthChanged);
    window.addEventListener("storage", handleStorage);

    return () => {
      isMounted = false;

      window.removeEventListener(
        "authChanged",
        handleAuthChanged
      );

      window.removeEventListener("storage", handleStorage);
    };
  }, [loadUniverses]);

  /*
   * Ferme les menus lorsque l'utilisateur clique
   * en dehors de ceux-ci.
   */
  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedOutsideUniversesMenu =
        universesMenuRef.current &&
        !universesMenuRef.current.contains(event.target);

      const clickedOutsideUserMenu =
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target);

      if (clickedOutsideUniversesMenu) {
        setUniversesOpen(false);
      }

      if (clickedOutsideUserMenu) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  /*
   * Ferme les menus avec la touche Escape.
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setUniversesOpen(false);
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /*
   * Navigation vers un univers.
   */
  const goToUniverse = (universeId) => {
    if (!universeId) {
      return;
    }

    setUniversesOpen(false);
    setUserMenuOpen(false);

    navigate(`/universes/${universeId}/armies`);
  };

  /*
   * Navigation vers le profil.
   */
  const goToProfile = () => {
    setUserMenuOpen(false);
    setUniversesOpen(false);

    navigate("/profil");
  };

  /*
   * Navigation vers l'administration.
   */
  const goToAdmin = () => {
    setUserMenuOpen(false);
    setUniversesOpen(false);

    navigate("/admin");
  };

  /*
   * Déconnexion.
   */
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("avatar");

    setUsername("");
    setAvatar("");
    setAvatarVersion(Date.now());
    setAvatarError(false);

    setUniverses([]);
    setUniversesOpen(false);
    setUserMenuOpen(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/");
  };

  /*
   * Retour à l'accueil.
   */
  const goToHome = () => {
    setUniversesOpen(false);
    setUserMenuOpen(false);

    navigate("/");
  };

  /*
   * Affichage de l'avatar ou de l'initiale.
   */
  const renderAvatar = (className, textClassName) => {
    if (avatarUrl && !avatarError) {
      return (
        <img
          key={avatarUrl}
          src={avatarUrl}
          alt={`Avatar de ${username}`}
          onError={() => setAvatarError(true)}
          className={className}
        />
      );
    }

    return (
      <span className={textClassName}>
        {username.charAt(0).toUpperCase()}
      </span>
    );
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-[#3d3d33] bg-[#0a0a0b]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-5 md:flex-row md:py-6">

        {/* Logo */}
        <button
          type="button"
          onClick={goToHome}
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
            Index des plans d&apos;impression 3D
            pour Warhammer
          </p>
        </button>

        {/* Navigation */}
        <div className="flex items-center gap-4">

          {/* Menu des univers */}
          {username && (
            <div
              ref={universesMenuRef}
              className="relative"
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={universesOpen}
                onClick={() => {
                  setUniversesOpen((currentValue) => !currentValue);
                  setUserMenuOpen(false);
                }}
                className="h-12 cursor-pointer rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-5 py-2 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df]"
              >
                Choisir un univers
              </button>

              {universesOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl"
                >
                  {universesLoading ? (
                    <p className="px-4 py-3 text-xs text-[#888]">
                      Chargement des univers...
                    </p>
                  ) : universes.length > 0 ? (
                    universes.map((universe) => {
                      const universeId =
                        universe.universeId ?? universe.id;

                      const universeName =
                        universe.universeName ??
                        universe.name ??
                        "Univers sans nom";

                      if (!universeId) {
                        return null;
                      }

                      return (
                        <button
                          key={universeId}
                          type="button"
                          role="menuitem"
                          onClick={() => goToUniverse(universeId)}
                          className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                        >
                          {universeName}
                        </button>
                      );
                    })
                  ) : (
                    <p className="px-4 py-3 text-xs text-[#666]">
                      Aucun univers disponible.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Menu utilisateur */}
          {username ? (
            <div
              ref={userMenuRef}
              className="relative"
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
                onClick={() => {
                  setUserMenuOpen((currentValue) => !currentValue);
                  setUniversesOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-3 py-2 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c5a059]/50 bg-[#141416]">
                  {renderAvatar(
                    "h-full w-full object-cover",
                    "font-serif text-sm text-[#c5a059]"
                  )}
                </div>

                <span className="max-w-32 truncate">
                  {username}
                </span>
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl"
                >
                  {/* Informations utilisateur */}
                  <div className="flex items-center gap-3 border-b border-[#2a2a2a] px-4 py-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c5a059]/50 bg-[#141416]">
                      {renderAvatar(
                        "h-full w-full object-cover",
                        "font-serif text-base text-[#c5a059]"
                      )}
                    </div>

                    <span className="truncate text-xs text-[#e0e0d6]">
                      {username}
                    </span>
                  </div>

                  {/* Profil */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={goToProfile}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                  >
                    Profil
                  </button>

                  {/* Administration */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={goToAdmin}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                  >
                    Admin
                  </button>

                  {/* Déconnexion */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={logout}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-red-400 transition hover:bg-[#141416] hover:text-red-300"
                  >
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Connexion */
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
