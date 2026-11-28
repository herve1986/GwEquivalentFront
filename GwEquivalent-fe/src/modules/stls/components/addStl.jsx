
import { useEffect, useState } from "react";
import { apiFetch } from "../../../config/apiFetch";

export default function AddStl({
  miniatureId,
  miniatureName,
  onClose,
  onStlCreated,
}) {
  const [name, setName] = useState("");
  const [stlUrl, setStlUrl] = useState("");
  const [description, setDescription] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleImageChange(event) {
    const file = event.target.files?.[0] ?? null;

    setError("");

    if (!file) {
      setImageFile(null);
      setImagePreview("");
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Le fichier doit être une image JPG, PNG ou WebP."
      );

      event.target.value = "";
      setImageFile(null);
      setImagePreview("");
      return;
    }

    const maximumSize = 5 * 1024 * 1024;

    if (file.size > maximumSize) {
      setError("L'image ne doit pas dépasser 5 Mo.");

      event.target.value = "";
      setImageFile(null);
      setImagePreview("");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  function resetForm() {
    setName("");
    setStlUrl("");
    setDescription("");
    setImageFile(null);
    setImagePreview("");
    setError("");
  }

  function handleCancel() {
    resetForm();
    onClose?.();
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!miniatureId) {
      setError("Aucune figurine n'a été sélectionnée.");
      return;
    }

    if (!name.trim()) {
      setError("Le nom du modèle STL est obligatoire.");
      return;
    }

    if (!stlUrl.trim()) {
      setError("Le lien URL du fichier STL est obligatoire.");
      return;
    }

    try {
      const parsedUrl = new URL(stlUrl.trim());

      if (
        parsedUrl.protocol !== "https:" &&
        parsedUrl.protocol !== "http:"
      ) {
        setError("Veuillez saisir une URL HTTP ou HTTPS valide.");
        return;
      }
    } catch {
      setError("Veuillez saisir une URL valide.");
      return;
    }

    if (!imageFile) {
      setError("Veuillez sélectionner une image.");
      return;
    }

    const stlData = new FormData();

    stlData.append("Name", name.trim());
    stlData.append("StlUrl", stlUrl.trim());
    stlData.append("Description", description.trim());
    stlData.append("MiniatureId", String(miniatureId));
    stlData.append("ImagePath", imageFile);

    try {
      setIsSubmitting(true);
      setError("");

      const response = await apiFetch("/api/Stls", {
        method: "POST",
        body: stlData,
      });

      if (response.status === 401) {
        throw new Error(
          "Votre session a expiré. Veuillez vous reconnecter."
        );
      }

      if (!response.ok) {
        const responseText = await response.text();

        throw new Error(
          responseText ||
            "Erreur lors de la création de l'alternative STL."
        );
      }

      const contentType =
        response.headers.get("content-type") ?? "";

      let createdStl = null;

      if (contentType.includes("application/json")) {
        createdStl = await response.json();
      }

      resetForm();

      await onStlCreated?.(createdStl);
    } catch (submitError) {
      console.error(
        "Erreur lors de l'ajout du STL :",
        submitError
      );

      setError(
        submitError.message ||
          "Une erreur est survenue lors de l'ajout du STL."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="p-6 bg-[#0c0c0d] border border-[#c5a059]/40 rounded-none relative animate-short-fade space-y-4">

      {/* En-tête */}
      <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
        <div>
          <h3 className="font-serif text-lg text-[#c5a059]">
            Enregistrer une nouvelle alternative STL
          </h3>

          <p className="text-xs text-[#a8a892] mt-1">
            Pour la miniature :{" "}
            <span className="text-[#e0e0d6] font-semibold">
              {miniatureName || "Figurine inconnue"}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleCancel}
          disabled={isSubmitting}
          aria-label="Fermer le formulaire"
          className="text-[#666] hover:text-white p-1 hover:bg-[#141416] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ✕
        </button>
      </div>

      {/* Formulaire */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 text-xs font-sans"
      >

        {/* Nom et URL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="space-y-1.5">
            <label
              htmlFor="stl-name"
              className="text-[10px] uppercase text-[#a8a892] tracking-wider block font-semibold"
            >
              Nom du Modèle STL{" "}
              <span className="text-red-500">
                * (Obligatoire)
              </span>
            </label>

            <input
              id="stl-name"
              name="name"
              required
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex: Galactic Space Knight Defender v2"
              disabled={isSubmitting}
              className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="stl-url"
              className="text-[10px] uppercase text-[#a8a892] tracking-wider block"
            >
              Lien URL du fichier STL{" "}
              <span className="text-red-500">
                * (Obligatoire)
              </span>
            </label>

            <input
              id="stl-url"
              name="stlUrl"
              required
              type="url"
              value={stlUrl}
              onChange={(event) => setStlUrl(event.target.value)}
              placeholder="Ex: https://cults3d.com/fr/..."
              disabled={isSubmitting}
              className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

        </div>

        {/* Image */}
        <div className="space-y-1.5">
          <label
            htmlFor="stl-image"
            className="text-[10px] uppercase text-[#a8a892] tracking-wider block"
          >
            Image d&apos;illustration{" "}
            <span className="text-red-500">
              * (Obligatoire)
            </span>
          </label>

          <input
            id="stl-image"
            name="image"
            type="file"
            required
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
            disabled={isSubmitting}
            className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] file:bg-[#c5a059] file:text-[#0a0a0b] file:border-0 file:px-3 file:py-2 file:mr-3 file:font-semibold file:uppercase file:text-[10px] file:tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          />

          <p className="text-[9px] text-[#666]">
            Formats acceptés : JPG, PNG et WebP. Maximum 5 Mo.
          </p>

          {/* Aperçu */}
          {imagePreview && (
            <div className="mt-3 border border-[#2a2a2a] bg-[#141416] p-2 w-full md:w-64">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] uppercase tracking-wider text-[#a8a892]">
                  Aperçu de l'image
                </span>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => {
                    setImageFile(null);
                    setImagePreview("");

                    const imageInput = document.getElementById(
                      "stl-image"
                    );

                    if (imageInput) {
                      imageInput.value = "";
                    }
                  }}
                  className="text-[9px] uppercase text-red-400 hover:text-red-300 transition disabled:opacity-50"
                >
                  Retirer
                </button>
              </div>

              <img
                src={imagePreview}
                alt="Aperçu de l'image sélectionnée"
                className="w-full aspect-video object-cover"
              />
            </div>
          )}
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label
            htmlFor="stl-description"
            className="text-[10px] uppercase text-[#a8a892] tracking-wider block"
          >
            Description de l&apos;Alternative{" "}
            <span className="text-[#666]">
              (Optionnel)
            </span>
          </label>

          <textarea
            id="stl-description"
            name="description"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Décrivez les atouts de cette alternative d'impression 3D..."
            disabled={isSubmitting}
            className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition resize-none disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        {/* Erreur */}
        {error && (
          <div className="border border-red-600/30 bg-red-950/20 px-3 py-2">
            <p className="text-xs text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Boutons */}
        <div className="flex justify-end gap-3 pt-2 border-t border-[#2a2a2a]">

          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="px-4 py-2 border border-[#2a2a2a] bg-[#141416] text-[#a8a892] hover:text-white transition uppercase font-sans text-[10px] tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Annuler
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 bg-[#c5a059] text-[#0a0a0b] font-semibold hover:bg-[#b08b47] transition uppercase font-sans text-[10px] tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting
              ? "Création..."
              : "Créer un lien alternatif"}
          </button>

        </div>
      </form>
    </div>
  );
}
