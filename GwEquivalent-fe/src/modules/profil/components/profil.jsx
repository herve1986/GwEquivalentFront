import {
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../../config/api";


const API_URL = "https://localhost:7292";
const USER_API_URL = `${API_URL}/api/User`;

export default function Profil() {
  const navigate = useNavigate();
  const avatarInputRef = useRef(null);

  const userId = localStorage.getItem("userId");

  const [formData, setFormData] = useState({
    username: "",
  });

  const [currentAvatar, setCurrentAvatar] =
    useState("");

  const [avatarFile, setAvatarFile] =
    useState(null);

  const [avatarPreview, setAvatarPreview] =
    useState("");

  const [avatarVersion, setAvatarVersion] =
    useState(Date.now());

  const [avatarError, setAvatarError] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const getAvatarUrl = (avatar) => {
    if (!avatar) {
      return "";
    }

    if (avatar.startsWith("blob:")) {
      return avatar;
    }

    const separator = avatar.includes("?")
      ? "&"
      : "?";

    if (
      avatar.startsWith("http://") ||
      avatar.startsWith("https://")
    ) {
      return `${avatar}${separator}v=${avatarVersion}`;
    }

    const normalizedPath = avatar.replace(
      /^\/+/,
      ""
    );

    return `${API_URL}/${normalizedPath}${separator}v=${avatarVersion}`;
  };

  useEffect(() => {
    async function loadProfile() {
      if (!userId) {
        setError(
          "Identifiant utilisateur introuvable. Veuillez vous reconnecter."
        );

        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError("");

        const token =
          localStorage.getItem("token");

        const response = await fetch(
          `${USER_API_URL}/${userId}`,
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

        const userData = await response.json();

        const username =
          userData.userName ??
          userData.username ??
          localStorage.getItem("username") ??
          "";

        const avatar =
          userData.avatar ??
          userData.avatarPath ??
          userData.avatarUrl ??
          localStorage.getItem("avatar") ??
          "";

        setFormData({
          username,
        });

        setCurrentAvatar(avatar);
        setAvatarVersion(Date.now());
        setAvatarError(false);

        if (username) {
          localStorage.setItem(
            "username",
            username
          );
        } else {
          localStorage.removeItem("username");
        }

        if (avatar) {
          localStorage.setItem(
            "avatar",
            avatar
          );
        } else {
          localStorage.removeItem("avatar");
        }
      } catch (loadError) {
        console.error(
          "Erreur lors du chargement du profil :",
          loadError
        );

        /*
         * Si le GET échoue, on utilise les données
         * enregistrées pendant la connexion.
         */
        const storedUsername =
          localStorage.getItem("username") ?? "";

        const storedAvatar =
          localStorage.getItem("avatar") ?? "";

        setFormData({
          username: storedUsername,
        });

        setCurrentAvatar(storedAvatar);
        setAvatarVersion(Date.now());
        setAvatarError(false);

        if (!storedUsername) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Impossible de charger le profil."
          );
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [userId]);

  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const currentAvatarUrl =
    getAvatarUrl(currentAvatar);

  const displayedAvatar =
    avatarPreview || currentAvatarUrl;

  const handleUsernameChange = (event) => {
    setFormData({
      username: event.target.value,
    });

    setError("");
    setSuccessMessage("");
  };

  const handleAvatarChange = (event) => {
    const file =
      event.target.files?.[0] ?? null;

    setError("");
    setSuccessMessage("");
    setAvatarError(false);

    if (!file) {
      setAvatarFile(null);
      setAvatarPreview("");
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "L’avatar doit être une image JPG, PNG ou WebP."
      );

      event.target.value = "";
      setAvatarFile(null);
      setAvatarPreview("");

      return;
    }

    const maximumSize = 5 * 1024 * 1024;

    if (file.size > maximumSize) {
      setError(
        "L’avatar ne doit pas dépasser 5 Mo."
      );

      event.target.value = "";
      setAvatarFile(null);
      setAvatarPreview("");

      return;
    }

    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }

    setAvatarFile(file);

    setAvatarPreview(
      URL.createObjectURL(file)
    );
  };

  const removeNewAvatar = () => {
    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }

    setAvatarFile(null);
    setAvatarPreview("");
    setAvatarError(false);

    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!userId) {
      setError(
        "Identifiant utilisateur introuvable. Veuillez vous reconnecter."
      );

      return;
    }

    const trimmedUsername =
      formData.username.trim();

    if (!trimmedUsername) {
      setError("Le pseudo est obligatoire.");
      return;
    }

    const profileData = new FormData();

    profileData.append(
      "Username",
      trimmedUsername
    );

    if (avatarFile) {
      profileData.append(
        "Avatar",
        avatarFile
      );
    }

    try {
      setIsSubmitting(true);
      setError("");
      setSuccessMessage("");

      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${USER_API_URL}/${userId}`,
        {
          method: "PUT",
          headers: {
            ...(token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {}),
          },
          body: profileData,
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

      const contentType =
        response.headers.get(
          "content-type"
        ) ?? "";

      let updatedUser = null;

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        updatedUser = await response.json();
      }

      const updatedUsername =
        updatedUser?.userName ??
        updatedUser?.username ??
        trimmedUsername;

      /*
       * Le backend doit idéalement renvoyer le nouveau
       * chemin de l’avatar dans la réponse du PUT.
       */
      let updatedAvatar =
        updatedUser?.avatar ??
        updatedUser?.avatarPath ??
        updatedUser?.avatarUrl ??
        currentAvatar;

      /*
       * Si le backend ne retourne pas de JSON,
       * on recharge le profil après la modification.
       */
      if (!updatedUser) {
        try {
          const reloadResponse = await fetch(
            `${USER_API_URL}/${userId}`,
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

          if (reloadResponse.ok) {
            const reloadedUser =
              await reloadResponse.json();

            updatedAvatar =
              reloadedUser.avatar ??
              reloadedUser.avatarPath ??
              reloadedUser.avatarUrl ??
              updatedAvatar;
          }
        } catch (reloadError) {
          console.error(
            "Impossible de recharger le profil :",
            reloadError
          );
        }
      }

      setFormData({
        username: updatedUsername,
      });

      setCurrentAvatar(updatedAvatar);
      setAvatarVersion(Date.now());
      setAvatarError(false);

      localStorage.setItem(
        "username",
        updatedUsername
      );

      if (updatedAvatar) {
        localStorage.setItem(
          "avatar",
          updatedAvatar
        );
      } else {
        localStorage.removeItem("avatar");
      }

      setAvatarFile(null);

      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }

      setAvatarPreview("");

      if (avatarInputRef.current) {
        avatarInputRef.current.value = "";
      }

      /*
       * Tous les composants qui écoutent cet événement
       * peuvent relire username et avatar dans localStorage.
       */
      window.dispatchEvent(
        new CustomEvent("authChanged", {
          detail: {
            userId,
            username: updatedUsername,
            avatar: updatedAvatar,
          },
        })
      );

      setSuccessMessage(
        "Profil modifié avec succès."
      );
    } catch (submitError) {
      console.error(
        "Erreur lors de la modification du profil :",
        submitError
      );

      setError(
        submitError instanceof Error
          ? submitError.message
          : "Impossible de modifier votre profil."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0e] text-[#e0e0d6]">
      <header className="border-b border-[#2a2a2a] pb-6">
        <div className="ms-6 mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            disabled={isSubmitting}
            className="flex cursor-pointer items-center gap-2 border border-[#2a2a2a] bg-[#141416] px-4 py-2 text-xs uppercase tracking-wider text-[#a8a892] transition hover:border-[#c5a059] hover:text-[#e0e0d6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            ← Retour à l&apos;accueil
          </button>

          <div className="space-y-0.5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-[#666]">
              Espace Profil du Scribe
            </span>

            <p className="text-xs italic text-[#a8a892]">
              Personnalisation de vos archives.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl p-6">
        <section className="border border-[#c5a059]/40 bg-[#141416] p-6">
          <div className="mb-6 border-b border-[#2a2a2a] pb-3">
            <h1 className="font-serif text-lg uppercase tracking-wider text-[#c5a059]">
              Modifier le profil
            </h1>

            <p className="mt-1 text-xs text-[#777]">
              Modifiez votre pseudo et votre avatar.
            </p>
          </div>

          {isLoading ? (
            <p className="py-8 text-center text-xs text-[#888]">
              Chargement du profil...
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-[180px_1fr]">
                <div className="space-y-3">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                    {avatarPreview
                      ? "Nouvel avatar"
                      : "Avatar actuel"}
                  </p>

                  <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border border-[#2a2a2a] bg-[#0a0a0b]">
                    {displayedAvatar &&
                    !avatarError ? (
                      <img
                        src={displayedAvatar}
                        alt={`Avatar de ${
                          formData.username ||
                          "l’utilisateur"
                        }`}
                        onError={() => {
                          console.error(
                            "Impossible de charger l’avatar :",
                            displayedAvatar
                          );

                          setAvatarError(true);
                        }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-serif text-4xl text-[#c5a059]">
                        {formData.username
                          ? formData.username
                              .charAt(0)
                              .toUpperCase()
                          : "?"}
                      </span>
                    )}
                  </div>

                  {currentAvatarUrl &&
                    avatarError && (
                      <p className="text-[9px] text-red-400">
                        L’image de l’avatar est
                        introuvable.
                      </p>
                    )}
                </div>

                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-username"
                      className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                    >
                      Pseudo
                      <span className="text-red-500">
                        {" "}
                        *
                      </span>
                    </label>

                    <input
                      id="profile-username"
                      name="username"
                      type="text"
                      required
                      maxLength={50}
                      value={formData.username}
                      onChange={
                        handleUsernameChange
                      }
                      disabled={isSubmitting}
                      autoComplete="username"
                      placeholder="Votre pseudo..."
                      className="w-full border border-[#2a2a2a] bg-[#0d0d0e] px-3 py-2 text-sm text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-avatar"
                      className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                    >
                      Nouvel avatar
                    </label>

                    <input
                      ref={avatarInputRef}
                      id="profile-avatar"
                      name="avatar"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={
                        handleAvatarChange
                      }
                      disabled={isSubmitting}
                      className="w-full cursor-pointer border border-[#2a2a2a] bg-[#0d0d0e] px-3 py-2 text-xs text-[#e0e0d6] file:mr-3 file:cursor-pointer file:border-0 file:bg-[#c5a059] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-black focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    />

                    <p className="text-[9px] text-[#666]">
                      JPG, PNG ou WebP. Maximum 5 Mo.
                    </p>
                  </div>

                  {avatarPreview && (
                    <button
                      type="button"
                      onClick={removeNewAvatar}
                      disabled={isSubmitting}
                      className="border border-red-600/50 px-3 py-1.5 text-[10px] uppercase text-red-400 transition hover:bg-red-600/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Annuler le nouvel avatar
                    </button>
                  )}
                </div>
              </div>

              {error && (
                <div className="border border-red-600/30 bg-red-950/20 px-3 py-2">
                  <p className="text-xs text-red-400">
                    {error}
                  </p>
                </div>
              )}

              {successMessage && (
                <div className="border border-green-600/30 bg-green-950/20 px-3 py-2">
                  <p className="text-xs text-green-400">
                    {successMessage}
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3 border-t border-[#2a2a2a] pt-4">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  disabled={isSubmitting}
                  className="border border-[#2a2a2a] px-4 py-2 text-xs text-[#888] transition hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    !formData.username.trim()
                  }
                  className="bg-[#c5a059] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-[#b08b47] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Enregistrement..."
                    : "Sauvegarder le profil"}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}