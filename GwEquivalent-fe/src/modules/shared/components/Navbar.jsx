import {
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://localhost:7292";

export default function Navbar() {
  const navigate = useNavigate();

  const universesMenuRef = useRef(null);
  const userMenuRef = useRef(null);

  const [universesOpen, setUniversesOpen] =
    useState(false);

  const [universes, setUniverses] =
    useState([]);

  const [username, setUsername] =
    useState("");

  const [avatar, setAvatar] =
    useState("");

  const [avatarVersion, setAvatarVersion] =
    useState(Date.now());

  const [avatarError, setAvatarError] =
    useState(false);

  const [userMenuOpen, setUserMenuOpen] =
    useState(false);

  const [universesLoading, setUniversesLoading] =
    useState(false);

  /*
   * Construit l’URL complète de l’avatar.
   */
  const getAvatarUrl = (avatarPath) => {
    if (!avatarPath) {
      return "";
    }

    const separator = avatarPath.includes("?")
      ? "&"
      : "?";

    if (
      avatarPath.startsWith("http://") ||
      avatarPath.startsWith("https://")
    ) {
      return `${avatarPath}${separator}v=${avatarVersion}`;
    }

    const normalizedPath = avatarPath.replace(
      /^\/+/,
      ""
    );

    return `${API_URL}/${normalizedPath}${separator}v=${avatarVersion}`;
  };

  const avatarUrl = getAvatarUrl(avatar);

  /*
   * Charge les univers disponibles.
   */
  const loadUniverses = async () => {
    try {
      setUniversesLoading(true);

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/Universes`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",

            ...(token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {}),
          },
        }
      );

      if (!response.ok) {
        const responseText =
          await response.text();

        throw new Error(
          responseText ||
            `Erreur HTTP ${response.status}`
        );
      }

      const data = await response.json();

      setUniverses(
        Array.isArray(data) ? data : []
      );
    } catch (loadError) {
      console.error(
        "Erreur lors du chargement des univers :",
        loadError
      );

      setUniverses([]);
    } finally {
      setUniversesLoading(false);
    }
  };

  /*
   * Recharge les informations utilisateur.
   */
  useEffect(() => {
    const refreshAuth = () => {
      const storedUsername =
        localStorage.getItem("username") ?? "";

      const storedAvatar =
        localStorage.getItem("avatar") ?? "";

      const storedToken =
        localStorage.getItem("token");

      setUsername(storedUsername);
      setAvatar(storedAvatar);
      setAvatarVersion(Date.now());
      setAvatarError(false);

      if (storedUsername && storedToken) {
        loadUniverses();
      } else {
        setUniverses([]);
        setUniversesOpen(false);
        setUserMenuOpen(false);
      }
    };

    refreshAuth();

    window.addEventListener(
      "authChanged",
      refreshAuth
    );

    window.addEventListener(
      "storage",
      refreshAuth
    );

    return () => {
      window.removeEventListener(
        "authChanged",
        refreshAuth
      );

      window.removeEventListener(
        "storage",
        refreshAuth
      );
    };
  }, []);

  /*
   * Ferme les menus lorsque l’utilisateur clique
   * en dehors de ceux-ci.
   */
  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedOutsideUniversesMenu =
        universesMenuRef.current &&
        !universesMenuRef.current.contains(
          event.target
        );

      const clickedOutsideUserMenu =
        userMenuRef.current &&
        !userMenuRef.current.contains(
          event.target
        );

      if (clickedOutsideUniversesMenu) {
        setUniversesOpen(false);
      }

      if (clickedOutsideUserMenu) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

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

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  const goToUniverse = (universeId) => {
    if (!universeId) {
      return;
    }

    setUniversesOpen(false);
    setUserMenuOpen(false);

    navigate(
      `/universes/${universeId}/armies`
    );
  };

  const goToProfile = () => {
    setUserMenuOpen(false);
    setUniversesOpen(false);

    navigate("/profil");
  };

  const goToAdmin = () => {
    setUserMenuOpen(false);
    setUniversesOpen(false);

    navigate("/admin");
  };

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
          onClick={() => {
            setUniversesOpen(false);
            setUserMenuOpen(false);
            navigate("/");
          }}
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

        <div className="flex items-center gap-4">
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
                  setUniversesOpen(
                    (currentValue) =>
                      !currentValue
                  );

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
                    universes.map(
                      (universe) => {
                        const universeId =
                          universe.universeId ??
                          universe.id;

                        const universeName =
                          universe.universeName ??
                          universe.name ??
                          "Univers sans nom";

                        return (
                          <button
                            key={universeId}
                            type="button"
                            role="menuitem"
                            onClick={() =>
                              goToUniverse(
                                universeId
                              )
                            }
                            className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                          >
                            {universeName}
                          </button>
                        );
                      }
                    )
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
            <div
              ref={userMenuRef}
              className="relative"
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
                onClick={() => {
                  setUserMenuOpen(
                    (currentValue) =>
                      !currentValue
                  );

                  setUniversesOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-3 py-2 font-sans text-xs uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c5a059]/50 bg-[#141416]">
                  {avatarUrl &&
                  !avatarError ? (
                    <img
                      key={avatarUrl}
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
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl"
                >
                  <div className="flex items-center gap-3 border-b border-[#2a2a2a] px-4 py-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c5a059]/50 bg-[#141416]">
                      {avatarUrl &&
                      !avatarError ? (
                        <img
                          key={`menu-${avatarUrl}`}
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
                    role="menuitem"
                    onClick={goToProfile}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                  >
                    Profil
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={goToAdmin}
                    className="block w-full cursor-pointer px-4 py-3 text-left font-sans text-xs uppercase tracking-widest text-[#c5a059] transition hover:bg-[#141416] hover:text-[#f5f0df]"
                  >
                    Admin
                  </button>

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
            <button
              type="button"
              onClick={() =>
                navigate("/login")
              }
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