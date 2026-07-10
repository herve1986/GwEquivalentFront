import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://localhost:7292";

export default function Profil() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
  });

  const [currentAvatar, setCurrentAvatar] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  /*
    À remplacer par l'identifiant réel de l'utilisateur connecté.

    Par exemple :
    const userId = user.id;

    ou :
    const userId = localStorage.getItem("userId");
  */
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    async function loadProfile() {
      if (!userId) {
        setError("Utilisateur introuvable.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/Users/${userId}`
        );

        if (!response.ok) {
          throw new Error(
            "Erreur lors du chargement du profil."
          );
        }

        const userData = await response.json();

        setFormData({
          username: userData.username ?? "",
        });

        setCurrentAvatar(userData.avatar ?? "");
      } catch (loadError) {
        console.error(
          "Erreur lors du chargement du profil :",
          loadError
        );

        setError("Impossible de charger votre profil.");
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

  const handleUsernameChange = (event) => {
    setFormData({
      username: event.target.value,
    });

    setError("");
    setSuccessMessage("");
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0] ?? null;

    setError("");
    setSuccessMessage("");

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
      setError("L’avatar ne doit pas dépasser 5 Mo.");

      event.target.value = "";
      setAvatarFile(null);
      setAvatarPreview("");
      return;
    }

    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const currentAvatarUrl = currentAvatar
    ? currentAvatar.startsWith("http")
      ? currentAvatar
      : `${API_URL}${currentAvatar}`
    : "";

  const displayedAvatar =
    avatarPreview || currentAvatarUrl;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!userId) {
      setError("Utilisateur introuvable.");
      return;
    }

    if (!formData.username.trim()) {
      setError("Le pseudo est obligatoire.");
      return;
    }

    const profileData = new FormData();

    /*
      Ces noms doivent correspondre exactement aux
      propriétés attendues par ton endpoint.
    */
    profileData.append(
      "Username",
      formData.username.trim()
    );

    /*
      L'avatar est envoyé uniquement si l'utilisateur
      sélectionne une nouvelle image.
    */
    if (avatarFile) {
      profileData.append("Avatar", avatarFile);
    }

    try {
      setIsSubmitting(true);
      setError("");
      setSuccessMessage("");

      const response = await fetch(
        `${API_URL}/api/Users/${userId}`,
        {
          method: "PUT",
          body: profileData,
        }
      );

      if (!response.ok) {
        const responseText = await response.text();

        throw new Error(
          responseText ||
            "Erreur lors de la modification du profil."
        );
      }

      const contentType =
        response.headers.get("content-type") ?? "";

      let updatedUser = null;

      if (contentType.includes("application/json")) {
        updatedUser = await response.json();
      }

      if (updatedUser) {
        setFormData({
          username:
            updatedUser.username ??
            formData.username.trim(),
        });

        setCurrentAvatar(
          updatedUser.avatar ?? currentAvatar
        );
      } else if (avatarPreview) {
        /*
          Si l'API ne renvoie pas l'utilisateur mis à jour,
          on peut recharger le profil ou conserver l'aperçu.
        */
        setCurrentAvatar("");
      }

      setAvatarFile(null);
      setAvatarPreview("");

      setSuccessMessage(
        "Profil modifié avec succès."
      );
    } catch (submitError) {
      console.error(
        "Erreur lors de la modification du profil :",
        submitError
      );

      setError(
        submitError.message ||
          "Impossible de modifier votre profil."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0e] text-[#e0e0d6]">
      <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-6">
        <div className="ms-6 mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex cursor-pointer items-center gap-2 border border-[#2a2a2a] bg-[#141416] px-4 py-2 text-xs uppercase tracking-wider text-[#a8a892] transition hover:border-[#c5a059] hover:text-[#e0e0d6]"
          >
            ← Retour à l&apos;accueil
          </button>

          <div className="space-y-0.5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-[#666]">
              Espace Profil du Scribe
            </span>

            <div className="text-xs italic text-[#a8a892]">
              Personnalisation de vos archives.
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-3xl p-6">
        <div className="border border-[#c5a059]/40 bg-[#141416] p-6">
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
                    Avatar actuel
                  </p>

                  <div className="flex h-40 w-40 items-center justify-center overflow-hidden border border-[#2a2a2a] bg-[#0a0a0b]">
                    {displayedAvatar ? (
                      <img
                        src={displayedAvatar}
                        alt={`Avatar de ${formData.username}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="px-3 text-center text-xs text-[#666]">
                        Aucun avatar
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-username"
                      className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                    >
                      Pseudo
                      <span className="text-red-500"> *</span>
                    </label>

                    <input
                      id="profile-username"
                      name="username"
                      type="text"
                      required
                      value={formData.username}
                      onChange={handleUsernameChange}
                      disabled={isSubmitting}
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
                      id="profile-avatar"
                      name="avatar"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleAvatarChange}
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
                      onClick={() => {
                        URL.revokeObjectURL(
                          avatarPreview
                        );

                        setAvatarFile(null);
                        setAvatarPreview("");

                        const input =
                          document.getElementById(
                            "profile-avatar"
                          );

                        if (input) {
                          input.value = "";
                        }
                      }}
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
                  disabled={isSubmitting}
                  className="bg-[#c5a059] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-[#b08b47] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Enregistrement..."
                    : "Sauvegarder le profil"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}