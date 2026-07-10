import { useState } from "react";

export default function FigurineForm() {
  const [formData, setFormData] = useState({
    name: "",
    imageUrl: "",
    description: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Figurine sauvegardée :", formData);
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      imageUrl: "",
      description: "",
    });
  };

  return (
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
            Nom de la Figurine <span className="text-red-500">*</span>
          </label>

          <input
            id="figurine-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Ex: Terminators Space Marines..."
            className="w-full border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="figurine-image-url"
            className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
          >
            URL de l&apos;image de la Figurine{" "}
            <span className="text-red-500">*</span>
          </label>

          <input
            id="figurine-image-url"
            name="imageUrl"
            type="url"
            required
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Ex: https://images.unsplash.com/photo-..."
            className="w-full border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none"
          />
        </div>
      </div>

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
          rows={3}
          value={formData.description}
          onChange={handleChange}
          placeholder="Décrivez son rôle sur la table, ses options d'armement standard..."
          className="w-full resize-none border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:outline-none"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={handleCancel}
          className="border border-[#2a2a2a] px-3 py-1.5 text-[#888] hover:text-white"
        >
          Annuler
        </button>

        <button
          type="submit"
          className="bg-[#c5a059] px-4 py-1.5 font-semibold uppercase tracking-wider text-black"
        >
          Sauvegarder la Miniature
        </button>
      </div>
    </form>
  );
}