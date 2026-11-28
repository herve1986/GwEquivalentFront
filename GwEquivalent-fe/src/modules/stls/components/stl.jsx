import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AddStl from "./addStl";
import UpdateStl from "./updateStl";
import { API_URL } from "../../../config/api";
import { apiFetch } from "../../../config/apiFetch";

export default function MiniaturesPage() {
  const [loading, setLoading] = useState(true);
  const [miniature, setMiniature] = useState(null);
  const [stl, setStl] = useState([]);

  const [showAddStl, setShowAddStl] = useState(false);
  const [showUpdateStl, setShowUpdateStl] = useState(false);
  const [selectedStl, setSelectedStl] = useState(null);

  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deletingStlId, setDeletingStlId] = useState(null);

  const { miniatureId } = useParams();
  const navigate = useNavigate();

  // Chargement de la miniature et de ses STL
  const loadData = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const [miniatureResponse, stlResponse] = await Promise.all([
        apiFetch(`/api/Miniatures/GetById/${miniatureId}`, {
          signal,
        }),
        apiFetch(`/api/Stls/${miniatureId}`, {
          signal,
        }),
      ]);

      if (!miniatureResponse.ok) {
        throw new Error(
          "Impossible de charger les informations de la miniature."
        );
      }

      if (!stlResponse.ok) {
        throw new Error(
          "Impossible de charger les alternatives STL."
        );
      }

      const miniatureData = await miniatureResponse.json();
      const stlData = await stlResponse.json();

      setMiniature(miniatureData);
      setStl(Array.isArray(stlData) ? stlData : []);
    } catch (error) {
      if (error.name === "AbortError") return;

      console.error(
        "Erreur lors du chargement des données :",
        error
      );

      setError(
        error.message ||
          "Une erreur est survenue lors du chargement des données."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [miniatureId]);

  useEffect(() => {
    const controller = new AbortController();

    loadData(controller.signal);

    return () => {
      controller.abort();
    };
  }, [loadData]);

  // Ajout d'un STL dans la liste
  function handleStlCreated(newStl) {
    if (newStl) {
      setStl((currentStl) => [newStl, ...currentStl]);
    }

    setShowAddStl(false);
  }

  // Mise à jour d'un STL dans la liste
  function handleStlUpdated(updatedStl) {
    if (updatedStl) {
      const updatedId = updatedStl.stlId ?? updatedStl.id;

      setStl((currentStl) =>
        currentStl.map((item) =>
          (item.stlId ?? item.id) === updatedId
            ? updatedStl
            : item
        )
      );
    } else {
      // Si l'API ne renvoie pas le STL modifié,
      // on recharge les données pour récupérer la version à jour.
      loadData();
    }

    setShowUpdateStl(false);
    setSelectedStl(null);
  }

  // Suppression d'un STL
  async function deleteStl(stlId) {
    if (!stlId || deletingStlId !== null) return;

    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer ce STL ?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingStlId(stlId);
      setDeleteError("");

      const response = await apiFetch(`/api/Stls/${stlId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(
          "Erreur lors de la suppression du STL."
        );
      }

      setStl((currentStl) =>
        currentStl.filter(
          (item) => (item.stlId ?? item.id) !== stlId
        )
      );
    } catch (error) {
      console.error(
        "Erreur lors de la suppression du STL :",
        error
      );

      setDeleteError(
        error.message ||
          "Une erreur est survenue lors de la suppression du STL."
      );
    } finally {
      setDeletingStlId(null);
    }
  }

  // Construction de l'URL de l'image
  function getImageUrl(imagePath) {
    if (!imagePath) return null;

    if (
      imagePath.startsWith("http://") ||
      imagePath.startsWith("https://")
    ) {
      return imagePath;
    }

    return `${API_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
  }

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12 text-center">
        <p className="text-[#c5a059] font-serif italic">
          Chargement des archives...
        </p>
      </main>
    );
  }

  if (error && !miniature) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-4 text-center">
        <p className="text-red-400 text-sm">{error}</p>

        <button
          onClick={() => loadData()}
          className="px-4 py-2 border border-[#c5a059] text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0a0a0b] transition uppercase text-xs tracking-wider"
        >
          Réessayer
        </button>
      </main>
    );
  }

  if (!miniature) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12 text-center">
        <p className="text-[#a8a892]">
          Cette miniature est introuvable.
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
      <div className="space-y-8 animate-fade-in text-[#e0e0d6]">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
          <div className="flex items-center gap-4">
            <button
              className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] font-sans text-xs uppercase tracking-wider transition cursor-pointer"
              onClick={() =>
                navigate(
                  `/universes/${miniature?.army?.universe?.universeId}/armies`
                )
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-left w-3.5 h-3.5 text-[#c5a059]"
                aria-hidden="true"
              >
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>

              Retour aux armées
            </button>

            <div className="space-y-0.5">
              <div className="text-[10px] tracking-[0.25em] text-[#666] uppercase font-sans font-bold">
                Imprimeries de Combat / 3D Alternatives
              </div>

              <div className="text-[#a8a892] text-xs font-serif italic">
                Archives :{" "}
                <span className="text-[#c5a059] font-normal">
                  {miniature?.army?.name}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={() => setShowAddStl(true)}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] font-serif hover:scale-[1.02] text-xs uppercase font-semibold tracking-wider transition-all cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-plus w-4 h-4"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>

              Ajouter un lien STL
            </button>
          </div>
        </div>

        {/* Formulaire d'ajout */}
        {showAddStl && (
          <AddStl
            miniatureId={miniatureId}
            miniatureName={miniature.name}
            onClose={() => setShowAddStl(false)}
            onStlCreated={handleStlCreated}
          />
        )}

        {/* Formulaire de modification */}
        {showUpdateStl && selectedStl && (
          <UpdateStl
            stl={selectedStl}
            miniatureId={miniatureId}
            miniatureName={miniature.name}
            onClose={() => {
              setShowUpdateStl(false);
              setSelectedStl(null);
            }}
            onStlUpdated={handleStlUpdated}
          />
        )}

        {/* Informations de la miniature */}
        <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#c5a059]" />

          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-serif tracking-widest text-[#c5a059] bg-[#c5a059]/10 px-2.5 py-0.5 border border-[#c5a059]/10">
              {miniature?.army?.name}
            </span>

            <h1 className="mt-2 text-2xl font-serif text-white tracking-wide">
              {miniature?.name}
            </h1>

            <p className="text-xs text-[#888] font-sans leading-relaxed max-w-4xl pt-1">
              {miniature?.description}
            </p>
          </div>
        </div>

        {/* Liste des alternatives STL */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl italic text-[#a8a892] border-b border-[#2a2a2a] pb-2">
            Alternatives &amp; Proxies STL Disponibles
          </h2>

          {error && (
            <p className="text-red-400 text-xs">{error}</p>
          )}

          {deleteError && (
            <p role="alert" className="text-red-400 text-xs">
              {deleteError}
            </p>
          )}

          {stl.length === 0 ? (
            <div className="p-8 bg-[#141416] border border-[#2a2a2a] text-center">
              <p className="text-[#888] text-sm font-serif italic">
                Aucune alternative STL n'est encore répertoriée pour cette miniature.
              </p>

              <button
                onClick={() => setShowAddStl(true)}
                className="mt-4 px-4 py-2 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] text-xs uppercase font-semibold tracking-wider transition cursor-pointer"
              >
                Ajouter une alternative
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stl.map((item) => {
                const itemId = item.stlId ?? item.id;
                const imageUrl = getImageUrl(item.imagePath);

                return (
                  <div
                    key={itemId}
                    className="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] transition-all duration-300 flex flex-col justify-between overflow-hidden rounded-none relative"
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0b]">
                        <a
                          href={item.stlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block h-full w-full"
                        >
                          {imageUrl ? (
                            <img
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              src={imageUrl}
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-[#555] text-xs uppercase tracking-wider">
                              Aucune image disponible
                            </div>
                          )}

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141416] to-transparent opacity-80" />
                        </a>
                      </div>

                      <div className="p-5 space-y-2">
                        <h3 className="text-base font-serif font-medium text-white tracking-tight leading-tight group-hover:text-[#c5a059] transition">
                          {item.name}
                        </h3>

                        <p className="text-xs text-[#888] font-sans leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-4 bg-[#0d0d0e]/60 border-t border-[#2a2a2a]/60 flex items-center justify-between gap-4">
                      <a
                        href={item.stlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[10px] text-[#c5a059] hover:text-white transition uppercase font-sans font-bold tracking-wider"
                      >
                        Visiter le site STL
                      </a>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedStl(item);
                            setShowUpdateStl(true);
                          }}
                          className="p-1.5 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] hover:text-[#c5a059] rounded-none transition cursor-pointer text-[#666]"
                          title="Modifier l'alternative"
                          aria-label={`Modifier ${item.name}`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-pen w-3.5 h-3.5"
                            aria-hidden="true"
                          >
                            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                          </svg>
                        </button>

                        <button
                          onClick={() => deleteStl(itemId)}
                          disabled={deletingStlId === itemId}
                          className="p-1.5 border border-[#2a2a2a] hover:border-red-900/50 bg-[#141416] hover:text-red-400 rounded-none transition cursor-pointer text-[#666] disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Supprimer"
                          aria-label={`Supprimer ${item.name}`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-trash-2 w-3.5 h-3.5"
                            aria-hidden="true"
                          >
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                            <path d="M3 6h18" />
                            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
