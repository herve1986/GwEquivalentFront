import { useEffect, useState } from "react";
import { factionLabels } from "../../../constants/enums";
import ListMiniatures from "./listMiniatures";
import { API_URL } from "../../../config/api";


export default function UpdateArmy({
  selectedArmy,
  universes,
  onArmyUpdated,
  onMiniaturesChanged,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [faction, setFaction] = useState("");
  const [universeId, setUniverseId] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [showMiniatures, setShowMiniatures] = useState(false);

  useEffect(() => {
    if (!selectedArmy) {
      setName("");
      setDescription("");
      setFaction("");
      setUniverseId("");
      setShowMiniatures(false);
      return;
    }

    setName(selectedArmy.name ?? "");
    setDescription(selectedArmy.description ?? "");
    setFaction(String(selectedArmy.faction ?? ""));
    setUniverseId(
      selectedArmy.universe?.universeId ??
        selectedArmy.universeId ??
        ""
    );
    setShowMiniatures(false);
  }, [selectedArmy]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!selectedArmy) {
      alert("Veuillez sélectionner une armée avant de modifier.");
      return;
    }

    const armyId = selectedArmy.armyId ?? selectedArmy.id;

    if (!armyId) {
      alert("Impossible de trouver l'identifiant de l'armée.");
      return;
    }

    const updatedArmy = {
      name: name,
      description: description,
      faction: Number(faction),
      universeId: universeId,
    };

    try {
      setIsUpdating(true);

      const response = await fetch(
        `${API_URL}/api/Armies/${armyId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedArmy),
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour de l'armée");
      }

      const selectedUniverse = universes.find(
        (universe) =>
          String(universe.universeId) === String(universeId)
      );

      const updatedArmyForState = {
        ...selectedArmy,
        name: name,
        description: description,
        faction: Number(faction),
        universeId: universeId,
        universe: selectedUniverse ?? selectedArmy.universe,
      };

      if (onArmyUpdated) {
        onArmyUpdated(updatedArmyForState);
      }

      alert("Armée mise à jour avec succès.");
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
      alert("Impossible de mettre à jour l'armée.");
    } finally {
      setIsUpdating(false);
    }
  }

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
      <div className="flex border-b border-[#2a2a2a]">
        <button
          type="button"
          onClick={() => setShowMiniatures(false)}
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
          onClick={() => setShowMiniatures(true)}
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
              <div className="space-y-1.5">
                <label className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                  Nom de l&apos;Armée
                  <span className="text-red-500">*</span>
                </label>

                <input
                  className="w-full border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none"
                  placeholder="Ex: Culte de la Peste, Nécrons..."
                  required
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={isUpdating}
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                  Système de Jeu
                  <span className="text-red-500">*</span>
                </label>

                <select
                  className="w-full border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none"
                  value={universeId}
                  onChange={(event) =>
                    setUniverseId(event.target.value)
                  }
                  required
                  disabled={isUpdating}
                >
                  <option value="">Sélectionner un univers</option>

                  {universes.map((universe) => (
                    <option
                      key={universe.universeId}
                      value={universe.universeId}
                    >
                      {universe.universeName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                  Faction
                  <span className="text-red-500">*</span>
                </label>

                <select
                  className="w-full border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none"
                  value={faction}
                  onChange={(event) => setFaction(event.target.value)}
                  required
                  disabled={isUpdating}
                >
                  <option value="">Sélectionner une faction</option>

                  {Object.entries(factionLabels).map(
                    ([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                  Description
                  <span className="text-red-500">*</span>
                </label>

                <textarea
                  className="w-full resize-none border border-[#2a2a2a] bg-[#0a0a0b] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none"
                  placeholder="Résumez l'identité galactique, tactique ou magique de l'armée..."
                  required
                  rows={3}
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  disabled={isUpdating}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-[#2a2a2a] pt-4">
              <button
                className="cursor-pointer bg-[#c5a059] px-6 py-2.5 font-serif font-bold uppercase tracking-wider text-[#0a0a0b] transition hover:bg-[#b08b47] disabled:cursor-not-allowed disabled:bg-[#555]"
                type="submit"
                disabled={isUpdating}
              >
                {isUpdating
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