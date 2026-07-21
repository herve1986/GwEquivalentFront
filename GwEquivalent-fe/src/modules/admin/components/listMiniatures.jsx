import { useCallback, useEffect, useState } from "react";
import UpdateMiniature from "./updateMiniature";
import CreateMiniature from "./addMiniatures";
import { API_URL } from "../../../config/api";

export default function ListMiniatures({ selectedArmy, onMiniaturesChanged }) {
  const [miniatures, setMiniatures] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [showUpdateMiniature, setShowUpdateMiniature] = useState(false);
  const [showCreateMiniature, setShowCreateMiniature] = useState(false);

  const [selectedMiniature, setSelectedMiniature] = useState(null);

  const armyId = selectedArmy?.armyId ?? selectedArmy?.id;

  const loadMiniatures = useCallback(async () => {
    if (!armyId) {
      setMiniatures([]);
      return;
    }

    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/Miniatures/${armyId}`
      );

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des figurines");
      }

      const responseData = await response.json();

      setMiniatures(
        Array.isArray(responseData) ? responseData : []
      );
    } catch (loadError) {
      console.error(
        "Erreur lors du chargement des figurines :",
        loadError
      );

      setError(
        "Impossible de charger les figurines de cette armée."
      );

      setMiniatures([]);
    } finally {
      setIsLoading(false);
    }
  }, [armyId]);

  useEffect(() => {
    loadMiniatures();
  }, [loadMiniatures]);

  const handleCreate = () => {
    setShowCreateMiniature(true);
    setShowUpdateMiniature(false);
    setSelectedMiniature(null);
  };

  const handleEdit = (miniature) => {
    setSelectedMiniature(miniature);
    setShowUpdateMiniature(true);
    setShowCreateMiniature(false);
  };

  const handleMiniatureCreated = async () => {
    await loadMiniatures();
    setShowCreateMiniature(false);
  };

  const handleMiniatureUpdated = async () => {
    await loadMiniatures();
    setShowUpdateMiniature(false);
    setSelectedMiniature(null);
  };

  async function deleteMiniature(miniatureId, miniatureName) {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer la figurine "${miniatureName}" ?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/Miniatures/${miniatureId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Erreur lors de la suppression de la figurine"
        );
      }

      setMiniatures((currentMiniatures) =>
        currentMiniatures.filter((miniature) => {
          const currentId =
            miniature.miniatureId ?? miniature.id;

          return currentId !== miniatureId;
        })
      );

      await onMiniaturesChanged?.();

      alert("Figurine supprimée avec succès.");
    } catch (deleteError) {
      console.error(
        "Erreur lors de la suppression :",
        deleteError
      );

      setError(
        "Impossible de supprimer cette figurine."
      );
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-start">
        <button
          type="button"
          onClick={handleCreate}
          className="flex cursor-pointer items-center gap-2 bg-[#c5a059] px-4 py-1.5 font-serif text-xs font-bold uppercase text-black transition hover:bg-[#b08b47]"
        >
          <span aria-hidden="true">+</span>
          Créer une figurine
        </button>
      </div>

      {showCreateMiniature && (
        <CreateMiniature
          armyId={armyId}
          onCancel={() => {
            setShowCreateMiniature(false);
          }}
          onMiniatureCreate={async () => {
            await loadMiniatures();
            await onMiniaturesChanged?.();

            setShowCreateMiniature(false);
          }}
        />
      )}

      {showUpdateMiniature && selectedMiniature && (
        <UpdateMiniature
          miniature={selectedMiniature}
          onCancel={() => {
            setShowUpdateMiniature(false);
            setSelectedMiniature(null);
          }}
          onMiniatureUpdate={handleMiniatureUpdated}
        />
      )}

      <div className="space-y-4 border border-[#2a2a2a] bg-[#141416] p-6">
        <div className="border-b border-[#2a2a2a]/60 pb-2">
          <h4 className="font-serif text-base text-white">
            Figurines de l&apos;armée :{" "}
            <span className="text-[#c5a059]">
              {selectedArmy?.name ?? "Armée inconnue"}
            </span>{" "}
            ({miniatures.length})
          </h4>

          <p className="text-[10px] text-[#666]">
            Cliquez sur une figurine ci-dessous pour la modifier ou la supprimer.
          </p>
        </div>

        {isLoading && (
          <p className="py-4 text-center text-xs text-[#888]">
            Chargement des figurines...
          </p>
        )}

        {!isLoading && error && (
          <p className="py-4 text-center text-xs text-red-400">
            {error}
          </p>
        )}

        {!isLoading && !error && miniatures.length === 0 && (
          <p className="py-4 text-center text-xs text-[#888]">
            Aucune figurine trouvée pour cette armée.
          </p>
        )}

        {!isLoading && !error && miniatures.length > 0 && (
          <div className="divide-y divide-[#2a2a2a]/40 font-sans text-xs">
            {miniatures.map((miniature) => {
              const miniatureId =
                miniature.miniatureId ?? miniature.id;

              const miniatureName =
                miniature.name ??
                miniature.miniatureName ??
                "Figurine sans nom";

              return (
                <div
                  key={miniatureId}
                  className="group flex items-center justify-between gap-4 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <span
                    onClick={() => handleEdit(miniature)}
                    className="cursor-pointer py-1 font-serif text-sm text-[#e0e0d6] transition group-hover:text-[#c5a059]">
                      {miniatureName}
                    </span>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      title="Modifier"
                      aria-label={`Modifier ${miniatureName}`}
                      onClick={() => handleEdit(miniature)}
                      className="cursor-pointer border border-[#2a2a2a] bg-[#0a0a0b] px-2 py-1 text-sm text-[#666] transition hover:border-[#c5a059] hover:text-[#c5a059]"
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      title="Supprimer"
                      aria-label={`Supprimer ${miniatureName}`}
                      onClick={() =>
                        deleteMiniature(
                          miniatureId,
                          miniatureName
                        )
                      }
                      className="cursor-pointer border border-[#2a2a2a] bg-[#0a0a0b] px-2 py-1 text-sm text-[#666] transition hover:border-red-600/50 hover:text-red-400"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}