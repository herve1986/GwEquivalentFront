import { Pen, Plus, Trash2 } from "lucide-react";

const figurines = [
  "Lieutenant en Armure Phobos",
  "Intercessors Primaris",
  "Dreadnought Redemptor",
];

export default function ListMiniatures({ selectedArmy }) {
  const handleCreate = () => {
    console.log(
      "Créer une figurine pour l'armée :",
      selectedArmy
    );
  };

  const handleEdit = (figurine) => {
    console.log("Modifier :", figurine);
  };

  const handleDelete = (figurine) => {
    console.log("Supprimer :", figurine);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleCreate}
          className="flex cursor-pointer items-center gap-1 bg-[#c5a059] px-4 py-1.5 font-serif text-xs font-bold uppercase text-black transition hover:bg-[#b08b47]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />

          Créer une Figurine
        </button>
      </div>

      <div className="space-y-4 border border-[#2a2a2a] bg-[#141416] p-6">
        <div className="border-b border-[#2a2a2a]/60 pb-2">
          <h4 className="font-serif text-base text-white">
            Figurines de l&apos;armée :{" "}
            <span className="text-[#c5a059]">
              {selectedArmy?.name ?? "Armée inconnue"}
            </span>{" "}
            ({figurines.length})
          </h4>

          <p className="text-[10px] text-[#666]">
            Cliquez sur les figurines ci-dessous pour modifier leur profil
            tactique ou les supprimer.
          </p>
        </div>

        <div className="divide-y divide-[#2a2a2a]/40 font-sans text-xs">
          {figurines.map((figurine) => (
            <div
              key={figurine}
              className="group flex items-center justify-between gap-4 py-2.5"
            >
              <div className="min-w-0 flex-1">
                <span className="font-serif text-sm text-[#e0e0d6] transition group-hover:text-[#c5a059]">
                  {figurine}
                </span>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  title="Modifier"
                  aria-label={`Modifier ${figurine}`}
                  onClick={() => handleEdit(figurine)}
                  className="border border-[#2a2a2a] bg-[#0a0a0b] p-1.5 text-[#666] transition hover:border-[#c5a059] hover:text-[#c5a059]"
                >
                  <Pen className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  title="Supprimer"
                  aria-label={`Supprimer ${figurine}`}
                  onClick={() => handleDelete(figurine)}
                  className="border border-[#2a2a2a] bg-[#0a0a0b] p-1.5 text-[#666] transition hover:border-red-600/50 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}