import { useEffect, useState } from "react";
import { API_URL } from "../../../config/api";
import { apiFetch } from "../../../config/apiFetch";

export default function UpdateStl({
  stl,
  miniatureId,
  miniatureName,
  onClose,
  onStlUpdated,
}) {
  const [name, setName] = useState(stl?.name ?? "");
  const [stlUrl, setStlUrl] = useState(stl?.stlUrl ?? "");
  const [description, setDescription] = useState(
    stl?.description ?? ""
  );

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    stl?.imagePath
      ? stl.imagePath.startsWith("http")
        ? stl.imagePath
        : `${API_URL}${stl.imagePath}`
      : null
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    setError("");

    if (!file) {
      setImageFile(null);
      setImagePreview(
        stl?.imagePath
          ? stl.imagePath.startsWith("http")
            ? stl.imagePath
            : `${API_URL}${stl.imagePath}`
          : null
      );
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Le format de l'image doit être JPEG, PNG ou WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("L'image ne doit pas dépasser 5 Mo.");
      event.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!name.trim() || !stlUrl.trim()) {
      setError("Le nom du modèle et le lien STL sont obligatoires.");
      return;
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(stlUrl.trim());
    } catch {
      setError("Le lien STL doit être une URL valide.");
      return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      setError("Le lien STL doit commencer par http:// ou https://.");
      return;
    }

    const stlId = stl?.stlId ?? stl?.id;

    if (!stlId) {
      setError("Impossible d'identifier le modèle STL à modifier.");
      return;
    }

    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("Name", name.trim());
      formData.append("StlUrl", stlUrl.trim());
      formData.append("Description", description);
      formData.append("MiniatureId", miniatureId);

      if (imageFile) {
        formData.append("Image", imageFile);
      }

      const response = await apiFetch(`/api/Stls/${stlId}`, {
        method: "PUT",
        body: formData,
      });

      if (!response.ok) {
        const contentType = response.headers.get("content-type");
        let message = "Erreur lors de la modification du STL.";

        if (contentType?.includes("application/json")) {
          const data = await response.json();
          message = data.message || data.title || message;
        } else {
          const responseText = await response.text();

          if (responseText) {
            message = responseText;
          }
        }

        throw new Error(message);
      }

      const contentType = response.headers.get("content-type");
      let updatedStl = null;

      if (contentType?.includes("application/json")) {
        updatedStl = await response.json();
      }

      if (typeof onStlUpdated === "function") {
        await onStlUpdated(updatedStl);
      }

      if (typeof onClose === "function") {
        onClose();
      }
    } catch (error) {
      console.error(
        "Erreur lors de la modification du STL :",
        error
      );

      setError(
        error.message ||
          "Une erreur est survenue lors de la modification du STL."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="p-6 bg-[#0c0c0d] border border-[#c5a059]/40 rounded-none relative animate-short-fade space-y-4">
      <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
        <div>
          <h3 className="font-serif text-lg text-[#c5a059] flex items-center gap-2">
            Modifier les spécifications STL
          </h3>

          <p className="text-xs text-[#a8a892] mt-1">
            Pour la miniature :{" "}
            <span className="text-[#e0e0d6] font-semibold">
              {miniatureName}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="text-[#666] hover:text-white p-1 hover:bg-[#141416] disabled:opacity-50"
          aria-label="Fermer"
        >
          ✕
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 text-xs font-sans"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block font-semibold">
              Nom du Modèle STL{" "}
              <span className="text-red-500">
                * (Obligatoire)
              </span>
            </label>

            <input
              required
              disabled={isSubmitting}
              placeholder="Ex: Galactic Space Knight Defender v2"
              className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition disabled:opacity-50"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block">
              Lien URL du fichier STL{" "}
              <span className="text-red-500">
                * (Obligatoire)
              </span>
            </label>

            <input
              required
              disabled={isSubmitting}
              placeholder="Ex: https://cults3d.com/fr/..."
              className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition disabled:opacity-50"
              type="url"
              value={stlUrl}
              onChange={(event) => setStlUrl(event.target.value)}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block">
            Nouvelle image d&apos;illustration{" "}
            <span className="text-[#666]">(Optionnel)</span>
          </label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={isSubmitting}
            onChange={handleImageChange}
            className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] file:bg-[#c5a059] file:text-[#0a0a0b] file:border-0 file:px-3 file:py-2 file:mr-3 file:font-semibold file:uppercase file:text-[10px] file:tracking-wider cursor-pointer disabled:opacity-50"
          />

          {imagePreview && (
            <div className="mt-3 border border-[#2a2a2a] bg-[#141416] p-2 w-full md:w-64">
              <img
                src={imagePreview}
                alt="Aperçu du STL"
                className="w-full aspect-video object-cover"
              />
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block">
            Description de l&apos;Alternative{" "}
            <span className="text-[#666]">(Optionnel)</span>
          </label>

          <textarea
            rows="3"
            disabled={isSubmitting}
            placeholder="Décrivez les atouts de cette alternative d'impression 3D..."
            className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition resize-none disabled:opacity-50"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="border border-red-500/40 bg-red-500/10 text-red-400 px-3 py-2 text-xs"
          >
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2 border-t border-[#2a2a2a]">
          <button
            type="button"
            onClick={onClose}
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
              ? "Enregistrement..."
              : "Enregistrer les modifications"}
          </button>
        </div>
      </form>
    </div>
  );
}
