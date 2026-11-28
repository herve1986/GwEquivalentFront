
import { useEffect, useState } from "react";
import { factionLabels } from "../../../constants/enums";
import ListMiniatures from "./listMiniatures";
import { apiFetch } from "../../../config/apiFetch";

export default function UpdateArmy({
  selectedArmy,
  universes,
  onArmyUpdated,
  onMiniaturesChanged,
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    faction: "",
    universeId: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMiniatures, setShowMiniatures] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedArmy) {
      setFormData({
        name: "",
        description: "",
        faction: "",
        universeId: "",
      });

      setShowMiniatures(false);
      setError("");
      return;
    }

    setFormData({
      name: selectedArmy.name ?? "",
      description: selectedArmy.description ?? "",
      faction: String(selectedArmy.faction ?? ""),
      universeId: String(
        selectedArmy.universe?.universeId ??
          selectedArmy.universeId ??
          ""
      ),
    });

    setShowMiniatures(false);
    setError("");
  }, [selectedArmy]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedArmy) {
      setError("Veuillez sélectionner une armée avant de modifier.");
      return;
    }

    const armyId = selectedArmy.armyId ?? selectedArmy.id;

    if (!armyId) {
      setError("Impossible de trouver l'identifiant de l'armée.");
      return;
    }

    if (!formData.name.trim()) {
      setError("Le nom de l'armée est obligatoire.");
      return;
    }

    if (!formData.universeId) {
      setError("Veuillez sélectionner un univers.");
      return;
    }

    if (!formData.faction) {
      setError("Veuillez sélectionner une faction.");
      return;
    }

    if (!formData.description.trim()) {
      setError("La description de l'armée est obligatoire.");
      return;
    }

    const updatedArmy = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      faction: Number(formData.faction),
      universeId: Number(formData.universeId),
    };

    try {
      setIsSubmitting(true);
      setError("");

      const response = await apiFetch(
        `/api/Armies/${armyId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedArmy),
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
            "Erreur lors de la mise à jour de l'armée."
        );
      }

      const contentType =
        response.headers.get("content-type") ?? "";

      let responseData = null;

      if (contentType.includes("application/json")) {
        responseData = await response.json();
      }

      const selectedUniverse = universes?.find(
        (universe) =>
          String(universe.universeId) ===
          String(formData.universeId)
      );

      const updatedArmyForState = {
        ...selectedArmy,
        ...responseData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        faction: Number(formData.faction),
        universeId: Number(formData.universeId),
        universe: selectedUniverse ?? selectedArmy.universe,
      };

      await onArmyUpdated?.(updatedArmyForState);

    } catch (submitError) {
      console.error(
        "Erreur lors de la mise à jour de l'armée :",
        submitError
      );

      setError(
        submitError.message ||
          "Impossible de mettre à jour l'armée."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!selectedArmy) {
    return (
      <div className="lg:col-span-8 space-y-6">
        <div className="relative border border-[#2a2a2a] bg-[#141416] p-6">
          <div className="absolute left-0 top-0 h-full w-1 bg-[#c5a059]" />

          <h3 className="font-serif text-lg text-[#e0e0d6]">
            Data non archivées
          </h3>

          <p className="mt-2 text-xs text-[#888]">
            Sélectionne une armée dans la liste pour afficher ses
            informations.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-8 space-y-6">

      {/* Navigation entre les onglets */}
      <div className="flex border-b border-[#2a2a2a]">
        <button
          type="button"
          onClick={() => {
            setShowMiniatures(false);
            setError("");
          }}
          className={`cursor-pointer border-b-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition ${
            !showMiniatures
              ? "border-[#c5a059] bg-[#141416]/40 text-[#c5a059]"
              : "border-transparent text-[#666] hover:text-[#a8a892]"
          }`}
        >
          Fiche de l&apos;Armée ({selectedArmy.name})
        </button>

        <button
          type="button"
          onClick={() => {
            setShowMiniatures(true);
            setError("");
          }}
          className={`cursor-pointer border-b-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition ${
            showMiniatures
              ? "border-[#c5a059] bg-[#141416]/40 text-[#c5a059]"
              : "border-transparent text-[#666] hover:text-[#a8a892]"
          }`}
        >
          Gérer les Figurines ({selectedArmy.countArmies ?? 0})
        </button>
      </div>

      {showMiniatures ? (
        <ListMiniatures
          selectedArmy={selectedArmy}
          onMiniaturesChanged={onMiniaturesChanged}
        />
      ) : (
        <div className="relative border border-[#2a2a2a] bg-[#141416] p-6">
          <div className="absolute left-0 top-0 h-full w-1 bg-[#c5a059]" />

          <div className="mb-5 flex items-center justify-between border-b border-[#2a2a2a]/40 pb-4">
            <div>
              <h3 className="font-serif text-lg text-[#e0e0d6]">
                Spécifications de l&apos;Armée
              </h3>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 font-sans text-xs"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              {/* Nom de l'armée */}
              <div className="space-y-1.5">
                <label
                  htmlFor="army-name"
                  className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                >
                  Nom de l&apos;Armée
                  <span className="text-red-500"> *</span>
                </label>

                <input
                  id="army-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex : Culte de la Peste, Nécrons..."
                  disabled={isSubmitting}
                  className="w-full border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              {/* Univers */}
              <div className="space-y-1.5">
                <label
                  htmlFor="army-universe"
                  className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                >
                  Système de Jeu
                  <span className="text-red-500"> *</span>
                </label>

                <select
                  id="army-universe"
                  name="universeId"
                  required
                  value={formData.universeId}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">
                    Sélectionner un univers
                  </option>

                  {universes?.map((universe) => (
                    <option
                      key={universe.universeId}
                      value={universe.universeId}
                    >
                      {universe.universeName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Faction */}
              <div className="space-y-1.5 md:col-span-2">
                <label
                  htmlFor="army-faction"
                  className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                >
                  Faction
                  <span className="text-red-500"> *</span>
                </label>

                <select
                  id="army-faction"
                  name="faction"
                  required
                  value={formData.faction}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">
                    Sélectionner une faction
                  </option>

                  {Object.entries(factionLabels).map(
                    ([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Description */}
              <div className="space-y-1.5 md:col-span-2">
                <label
                  htmlFor="army-description"
                  className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]"
                >
                  Description
                  <span className="text-red-500"> *</span>
                </label>

                <textarea
                  id="army-description"
                  name="description"
                  rows={3}
                  required
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Résumez l'identité galactique, tactique ou magique de l'armée..."
                  disabled={isSubmitting}
                  className="w-full resize-none border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>

            {/* Gestion des erreurs */}
            {error && (
              <div className="border border-red-600/30 bg-red-950/20 px-3 py-2">
                <p className="text-xs text-red-400">
                  {error}
                </p>
              </div>
            )}

            {/* Bouton de mise à jour */}
            <div className="flex justify-end gap-3 border-t border-[#2a2a2a] pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer bg-[#c5a059] px-6 py-2.5 font-serif font-bold uppercase tracking-wider text-[#0a0a0b] transition hover:bg-[#b08b47] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? "Mise à jour..."
                  : "Mettre à jour l'armée"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
