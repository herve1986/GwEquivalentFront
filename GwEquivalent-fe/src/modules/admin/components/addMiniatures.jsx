import { useEffect, useState } from "react";
import { apiFetch } from "../../../config/apiFetch";


export default function CreateMiniature({
  armyId,
  onCancel,
  onMiniatureCreate,
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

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

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
    });

    setImageFile(null);
    setImagePreview("");
    setError("");
  };

  const handleCancel = () => {
    resetForm();
    onCancel?.();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!armyId) {
      setError("Aucune armée n’a été sélectionnée.");
      return;
    }

    if (!formData.name.trim()) {
      setError("Le nom de la figurine est obligatoire.");
      return;
    }

    if (!imageFile) {
      setError("Veuillez sélectionner une image.");
      return;
    }

    const miniatureData = new FormData();

    miniatureData.append("Name", formData.name.trim());
    miniatureData.append(
      "Description",
      formData.description.trim()
    );
    miniatureData.append("ArmyId", String(armyId));
    miniatureData.append("Image", imageFile);

    try {
      setIsSubmitting(true);
      setError("");

      // Pas de header Content-Type avec FormData :
      // le navigateur ajoute lui-même le bon "boundary".
      const response = await apiFetch("/api/Miniatures", {
        method: "POST",
        body: miniatureData,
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
            "Erreur lors de la création de la figurine."
        );
      }

      const contentType =
        response.headers.get("content-type") ?? "";

      let createdMiniature = null;

      if (contentType.includes("application/json")) {
        createdMiniature = await response.json();
      }

      resetForm();

      await onMiniatureCreate?.(createdMiniature);
    } catch (submitError) {
      console.error(
        "Erreur lors de la création de la figurine :",
        submitError
      );

      setError(
        submitError.message ||
          "Impossible de créer la figurine."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative border border-[#c5a059]/40 bg-[#0d0d0e] p-5">
      <div className="mb-4 border-b border-[#2a2a2a]/60 pb-3">
        <h4 className="font-serif text-sm uppercase tracking-wider text-[#c5a059]">
          Créer une nouvelle figurine
        </h4>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 font-sans text-xs"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="figurine-name"
              className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
            >
              Nom de la figurine
              <span className="text-red-500"> *</span>
            </label>

            <input
              id="figurine-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex : Terminators Space Marines..."
              disabled={isSubmitting}
              className="w-full h-11 border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="figurine-image"
              className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
            >
              Image de la figurine
              <span className="text-red-500"> *</span>
            </label>

            <input
              id="figurine-image"
              name="image"
              type="file"
              required
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={isSubmitting}
              className="w-full h-11 cursor-pointer border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] file:mr-3 file:cursor-pointer file:border-0 file:bg-[#c5a059] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-black focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />

            <p className="text-[9px] text-[#666]">
              Formats acceptés : JPG, PNG et WebP. Maximum 5 Mo.
            </p>
          </div>
        </div>

        {imagePreview && (
          <div className="space-y-1.5">
            <p className="text-[9px] uppercase tracking-wider text-[#a8a892]">
              Aperçu de l’image
            </p>

            <div className="flex items-start gap-3">
              <img
                src={imagePreview}
                alt="Aperçu de la figurine sélectionnée"
                className="h-40 w-40 border border-[#2a2a2a] object-cover"
              />

              <button
                type="button"
                onClick={() => {
                  setImageFile(null);
                  setImagePreview("");

                  const imageInput =
                    document.getElementById(
                      "figurine-image"
                    );

                  if (imageInput) {
                    imageInput.value = "";
                  }
                }}
                disabled={isSubmitting}
                className="border border-red-600/50 px-3 py-1.5 text-[10px] uppercase text-red-400 transition hover:bg-red-600/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Retirer l’image
              </button>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="figurine-description"
            className="block text-[9px] uppercase tracking-wider text-[#a8a892]"
          >
            Description tactique &amp; équipements
          </label>

          <textarea
            id="figurine-description"
            name="description"
            rows={4}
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
              ? "Enregistrement..."
              : "Sauvegarder la miniature"}
          </button>
        </div>
      </form>
    </div>
  );
}