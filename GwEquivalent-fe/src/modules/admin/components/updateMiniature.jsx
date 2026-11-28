import { useEffect, useRef, useState } from "react";
import { API_URL } from "../../../config/api";
import { apiFetch } from "../../../config/apiFetch";

export default function UpdateMiniature({
  miniature,
  onCancel,
  onMiniatureUpdate,
}) {
  const fileInputRef = useRef(null);

  const miniatureId = miniature?.id;

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [currentImage, setCurrentImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageLoadError, setImageLoadError] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!miniature) {
      return;
    }

    setFormData({
      name: miniature.name ?? "",
      description: miniature.description ?? "",
    });

    setCurrentImage(miniature.image ?? "");
    setImageFile(null);
    setImagePreview("");
    setImageLoadError(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [miniature]);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // API_URL reste nécessaire ici : il sert à construire l'URL d'affichage de l'image.
  const currentImageUrl = currentImage
    ? currentImage.startsWith("http")
      ? currentImage
      : `${API_URL}${currentImage}`
    : "";

  const displayedImage = imagePreview || currentImageUrl;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] ?? null;

    setError("");
    setImageLoadError(false);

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
      setError("L’image ne doit pas dépasser 5 Mo.");

      event.target.value = "";
      setImageFile(null);
      setImagePreview("");
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    const previewUrl = URL.createObjectURL(file);

    setImageFile(file);
    setImagePreview(previewUrl);
  };

  const handleRemoveNewImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(null);
    setImagePreview("");
    setImageLoadError(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!miniatureId) {
      setError("Identifiant de figurine introuvable.");
      return;
    }

    if (!formData.name.trim()) {
      setError("Le nom de la figurine est obligatoire.");
      return;
    }

    const updateData = new FormData();

    updateData.append("Name", formData.name.trim());
    updateData.append(
      "Description",
      formData.description.trim()
    );

    /*
      L’image est ajoutée uniquement si l’utilisateur
      en sélectionne une nouvelle.
    */
    if (imageFile) {
      updateData.append("Image", imageFile);
    }

    try {
      setIsSubmitting(true);
      setError("");

      // Pas de header Content-Type avec FormData :
      // le navigateur ajoute lui-même le bon "boundary".
      const response = await apiFetch(
        `/api/Miniatures/${miniatureId}`,
        {
          method: "PUT",
          body: updateData,
        }
      );

      if (response.status === 401) {
        throw new Error(
          "Votre session a expiré. Veuillez vous reconnecter."
        );
      }

      if (!response.ok) {
        const responseText = await response.text();

        throw new Error(
          responseText ||
            "Erreur lors de la modification de la figurine."
        );
      }

      const contentType =
        response.headers.get("content-type") ?? "";

      let updatedMiniature = null;

      if (contentType.includes("application/json")) {
        updatedMiniature = await response.json();
      }

      await onMiniatureUpdate?.(updatedMiniature);
    } catch (updateError) {
      console.error(
        "Erreur lors de la modification de la figurine :",
        updateError
      );

      setError(
        updateError.message ||
          "Impossible de modifier la figurine."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(null);
    setImagePreview("");
    setError("");

    onCancel?.();
  };

  return (
    <div className="relative border border-[#c5a059]/40 bg-[#0d0d0e] p-5">
      <div className="mb-4 border-b border-[#2a2a2a]/60 pb-3">
        <h4 className="font-serif text-sm uppercase tracking-wider text-[#c5a059]">
          Éditer les spécifications de{" "}
          {formData.name || "la figurine"}
        </h4>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 font-sans text-xs"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="update-miniature-name"
              className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
            >
              Nom de la figurine
              <span className="text-red-500"> *</span>
            </label>

            <input
              id="update-miniature-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Ex : Terminators Space Marines..."
              className="w-full h-11 border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="update-miniature-image"
              className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
            >
              Nouvelle image de la figurine
            </label>

            <input
              ref={fileInputRef}
              id="update-miniature-image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={isSubmitting}
              className="w-full h-11 cursor-pointer border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] file:mr-3 file:cursor-pointer file:border-0 file:bg-[#c5a059] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-black focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />

            <p className="text-[9px] text-[#666]">
              Laissez ce champ vide pour conserver l’image actuelle.
            </p>
          </div>
        </div>

        {displayedImage && !imageLoadError && (
          <div className="space-y-1.5">
            <p className="text-[9px] uppercase tracking-wider text-[#a8a892]">
              {imagePreview
                ? "Aperçu de la nouvelle image"
                : "Image actuelle"}
            </p>

            <div className="flex items-start gap-3">
              <img
                src={displayedImage}
                alt={`Aperçu de ${formData.name}`}
                onError={() => setImageLoadError(true)}
                className="h-40 w-40 border border-[#2a2a2a] object-cover"
              />

              {imagePreview && (
                <button
                  type="button"
                  onClick={handleRemoveNewImage}
                  disabled={isSubmitting}
                  className="border border-red-600/50 px-3 py-1.5 text-[10px] uppercase text-red-400 transition hover:bg-red-600/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Annuler la nouvelle image
                </button>
              )}
            </div>
          </div>
        )}

        {imageLoadError && (
          <div className="border border-[#2a2a2a] bg-[#141416] px-3 py-2">
            <p className="text-xs text-[#888]">
              L’image actuelle est introuvable. Vous pouvez en
              sélectionner une nouvelle.
            </p>
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="update-miniature-description"
            className="block text-[9px] uppercase tracking-wider text-[#a8a892]"
          >
            Description tactique &amp; équipements
          </label>

          <textarea
            id="update-miniature-description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            disabled={isSubmitting}
            placeholder="Décrivez son rôle sur la table, ses options d’armement standard..."
            className="w-full resize-none border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        {error && (
          <div className="border border-red-600/30 bg-red-950/20 px-3 py-2">
            <p className="text-xs text-red-400">
              {error}
            </p>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="border border-[#2a2a2a] px-3 py-1.5 text-[#888] transition hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Annuler
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#c5a059] px-4 py-1.5 font-semibold uppercase tracking-wider text-black transition hover:bg-[#b08b47] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Modification..."
              : "Sauvegarder la miniature"}
          </button>
        </div>
      </form>
    </div>
  );
}