import { useState } from "react";
import { API_URL } from "../../../config/api";


export default function AddStl({   
    miniatureId,
    miniatureName,
    onClose,
    onStlCreated, }) {
  const [name, setName] = useState("");
  const [stlUrl, setStlUrl] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  

  function handleImageChange(event) {
    const file = event.target.files[0];

    if (!file) {
      setImageFile(null);
      setImagePreview(null);
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(event) {
  event.preventDefault();

  if (!name.trim() || !stlUrl.trim()) {
    alert("Le nom du modèle et le lien STL sont obligatoires.");
    return;
  }

  if (!imageFile) {
    alert("L'image est obligatoire.");
    return;
  }

  try {
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("Name", name);
    formData.append("StlUrl", stlUrl);
    formData.append("Description", description);
    formData.append("MiniatureId", miniatureId);
    formData.append("ImagePath", imageFile);

    const response = await fetch(`${API_URL}/api/Stls`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
    throw new Error("Erreur lors de la création du lien STL");
    }

    const createdStl = await response.json();

    onStlCreated(createdStl);
    } catch (error) {
        console.error("Erreur lors de l'ajout du STL :", error);
        alert("Une erreur est survenue lors de l'ajout du STL.");
    } finally {
        setIsSubmitting(false);
    }
    }

  return (
    <div className="p-6 bg-[#0c0c0d] border border-[#c5a059]/40 rounded-none relative animate-short-fade space-y-4">
      <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
        <div>
          <h3 className="font-serif text-lg text-[#c5a059]">
            Enregistrer une nouvelle alternative STL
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
          className="text-[#666] hover:text-white p-1 hover:bg-[#141416]"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block font-semibold">
              Nom du Modèle STL{" "}
              <span className="text-red-500">* (Obligatoire)</span>
            </label>

            <input
              required
              placeholder="Ex: Galactic Space Knight Defender v2"
              className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block">
              Lien URL du fichier STL{" "}
              <span className="text-red-500">* (Obligatoire)</span>
            </label>

            <input
              required
              placeholder="Ex: https://cults3d.com/fr/..."
              className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition"
              type="url"
              value={stlUrl}
              onChange={(event) => setStlUrl(event.target.value)}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] uppercase text-[#a8a892] tracking-wider block">
            Image d&apos;illustration{" "}
            <span className="text-red-500">* (Obligatoire)</span>
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] file:bg-[#c5a059] file:text-[#0a0a0b] file:border-0 file:px-3 file:py-2 file:mr-3 file:font-semibold file:uppercase file:text-[10px] file:tracking-wider cursor-pointer"
          />

          {imagePreview && (
            <div className="mt-3 border border-[#2a2a2a] bg-[#141416] p-2 w-full md:w-64">
              <img
                src={imagePreview}
                alt="Aperçu de l'image sélectionnée"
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
            placeholder="Décrivez les atouts de cette alternative d'impression 3D..."
            className="w-full bg-[#141416] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none px-3 py-2 focus:outline-none focus:border-[#c5a059] transition resize-none"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-[#2a2a2a]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-[#2a2a2a] bg-[#141416] text-[#a8a892] hover:text-white transition uppercase font-sans text-[10px] tracking-wider cursor-pointer"
          >
            Annuler
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 bg-[#c5a059] text-[#0a0a0b] font-semibold hover:bg-[#b08b47] transition uppercase font-sans text-[10px] tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Création..." : "Créer un lien alternatif"}
          </button>
        </div>
      </form>
    </div>
  );
}