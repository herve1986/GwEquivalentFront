import { useEffect, useState } from "react";
import { factionLabels } from "../../../constants/enums";

export default function UpdateArmy({ selectedArmy, universes, onArmyUpdated }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [faction, setFaction] = useState("");
  const [universeId, setUniverseId] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!selectedArmy) {
      setName("");
      setDescription("");
      setFaction("");
      setUniverseId("");
      return;
    }

    setName(selectedArmy.name ?? "");
    setDescription(selectedArmy.description ?? "");
    setFaction(String(selectedArmy.faction ?? ""));
    setUniverseId(
      selectedArmy.universe?.universeId ?? selectedArmy.universeId ?? ""
    );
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

      const response = await fetch(`https://localhost:7292/api/Armies/${armyId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedArmy),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour de l'armée");
      }

      const selectedUniverse = universes.find(
        (universe) => universe.universeId === universeId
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
        <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-[#c5a059]"></div>

        <h3 className="font-serif text-lg text-[#e0e0d6]">
            Data non archivées
        </h3>

        <p className="text-xs text-[#888] mt-2">
            Sélectionne une armée dans la liste pour afficher ses informations.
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
          className="px-5 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition cursor-pointer border-[#c5a059] text-[#c5a059] bg-[#141416]/40"
        >
          Fiche de l'Armée ({selectedArmy?.name ?? "Aucune armée sélectionnée"})
        </button>

        <button
          type="button"
          className="px-5 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition cursor-pointer border-transparent text-[#666] hover:text-[#a8a892]"
        >
          Gérer les Figurines ({selectedArmy?.countArmies ?? 0})
        </button>
      </div>

      <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-[#c5a059]"></div>

        <div className="border-b border-[#2a2a2a]/40 pb-4 mb-5 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg text-[#e0e0d6]">
              Spécifications de l'Armée
            </h3>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-xs font-sans">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                Nom de l'Armée
                <span className="text-red-500">*</span>
              </label>

              <input
                className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                placeholder="Ex: Culte de la Peste, Nécrons..."
                required
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={!selectedArmy || isUpdating}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                Système de Jeu
                <span className="text-red-500">*</span>
              </label>

              <select
                className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none"
                value={universeId}
                onChange={(event) => setUniverseId(event.target.value)}
                required
                disabled={!selectedArmy || isUpdating}
              >
                <option value="">Sélectionner un univers</option>

                {universes.map((universe) => (
                  <option key={universe.universeId} value={universe.universeId}>
                    {universe.universeName}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                Faction
                <span className="text-red-500">*</span>
              </label>

              <select
                className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none"
                value={faction}
                onChange={(event) => setFaction(event.target.value)}
                required
                disabled={!selectedArmy || isUpdating}
              >
                <option value="">Sélectionner une faction</option>

                {Object.entries(factionLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                Description
                <span className="text-red-500">*</span>
              </label>

              <textarea
                className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059] resize-none"
                placeholder="Résumez l'identité galactique, tactique ou magique de l'armée..."
                required
                rows="3"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                disabled={!selectedArmy || isUpdating}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#2a2a2a] flex justify-end gap-3">
            <button
              className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08b47] disabled:bg-[#555] disabled:cursor-not-allowed text-[#0a0a0b] font-serif uppercase font-bold tracking-wider transition cursor-pointer"
              type="submit"
              disabled={!selectedArmy || isUpdating}
            >
              {isUpdating ? "Mise à jour..." : "Mettre à jour la faction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}