import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { factionLabels } from "../../../constants/enums";
import { API_URL } from "../../../config/api";
import { apiFetch } from "../../../config/apiFetch";

export default function ArmyPage() {
  const navigate = useNavigate();
  const { armyId } = useParams();

  const [loading, setLoading] = useState(true);
  const [army, setArmy] = useState(null);
  const [miniatures, setMiniatures] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    
    async function loadData() {
      try {
        setLoading(true);
        setError("");
        setNotFound(false);
        setArmy(null);
        setMiniatures([]);

        if (!armyId) {
          setNotFound(true);
          return;
        }

        const armyResponse = await apiFetch(`/api/Armies/${armyId}`, {
          signal: controller.signal,
        });

        if (armyResponse.status === 404) {
          setNotFound(true);
          return;
        }

        if (!armyResponse.ok) {
          throw new Error(
            `Erreur lors du chargement de l'armée (${armyResponse.status}).`
          );
        }

        const armyData = await armyResponse.json();

        if (!armyData) {
          setNotFound(true);
          return;
        }

        setArmy(armyData);

        const miniaturesResponse = await apiFetch(
          `/api/Miniatures/${armyId}`,
          { signal: controller.signal }
        );

        if (!miniaturesResponse.ok) {
          throw new Error(
            `Erreur lors du chargement des figurines (${miniaturesResponse.status}).`
          );
        }

        const miniaturesData = await miniaturesResponse.json();

        setMiniatures(
          Array.isArray(miniaturesData) ? miniaturesData : []
        );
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
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [armyId]);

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

  const filteredMiniatures = miniatures.filter((miniature) =>
    miniature.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-sm text-[#a8a892]">
          Chargement des archives...
        </p>
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-4">
        <h1 className="text-3xl text-white font-serif">
          Armée introuvable
        </h1>

        <p className="text-sm text-[#888]">
          Aucune armée ne correspond à cet identifiant : {armyId}.
        </p>

        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#c5a059] text-xs uppercase tracking-wider transition"
        >
          Retour
        </button>
      </main>
    );
  }

  if (!army) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-4">
        <h1 className="text-3xl text-white font-serif">
          Impossible de charger cette armée
        </h1>

        <p className="text-sm text-red-400">
          {error || "Une erreur inconnue est survenue."}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 border border-[#c5a059] text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0a0a0b] text-xs uppercase tracking-wider transition"
        >
          Réessayer
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
      <div className="space-y-10 animate-fade-in text-[#e0e0d6]">

        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                navigate(
                  `/universes/${army.universe?.universeId}/armies`
                )
              }
              className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] font-sans text-xs uppercase tracking-wider transition cursor-pointer"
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

              Retour aux Armées
            </button>

            <div className="space-y-1">
              <span className="text-[9px] tracking-[0.25em] h-5 inline-flex items-center uppercase font-sans font-semibold px-2 py-0.5 rounded border text-red-400 border-red-900/40 bg-red-950/20">
                {army.universe?.universeName ?? "Univers inconnu"}
              </span>

              <span className="text-[9px] tracking-[0.25em] ml-3 h-5 inline-flex items-center uppercase font-sans font-semibold px-2 py-0.5 rounded border text-sky-400 border-sky-900/30 bg-sky-950/10">
                {factionLabels[army.faction] ?? "Faction inconnue"}
              </span>
            </div>
          </div>

          <div className="text-right text-[10px] font-mono text-[#666] uppercase tracking-wider">
            Fiche de Faction / {army.name}
          </div>
        </div>

        {/* Informations de l'armée */}
        <div className="p-8 rounded-none bg-[#141416] border border-[#2a2a2a] relative overflow-hidden">
          <div
            className="absolute right-0 top-0 w-64 h-64 opacity-5 blur-[80px] pointer-events-none rounded-full"
            style={{ backgroundColor: "rgb(45, 212, 191)" }}
          />

          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#c5a059]" />

          <div className="flex flex-col md:flex-row md:items-center gap-6 pl-3">
            <div
              className="w-16 h-16 rounded-none flex items-center justify-center shrink-0"
              style={{
                backgroundColor: "rgba(15, 118, 110, 0.07)",
                borderColor: "rgb(197, 160, 89)",
                boxShadow: "rgba(45, 212, 191, 0.082) 0px 0px 15px",
              }}
            >
              {army.icon ? (
                <img
                  src={getImageUrl(army.icon)}
                  alt={army.name}
                  className="object-contain w-full h-full"
                />
              ) : (
                <span className="text-[#c5a059] text-xl">?</span>
              )}
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl md:text-4xl font-serif font-light text-white tracking-wide">
                {army.name}
              </h1>

              <p className="text-xs text-[#888] font-sans max-w-3xl pt-2 leading-relaxed">
                {army.description}
              </p>
            </div>
          </div>
        </div>

        {/* Liste des figurines */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-4">
            <div className="space-y-1">
              <h2 className="font-serif font-light text-2xl italic text-[#a8a892] flex items-center gap-2">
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
                  className="lucide lucide-hash w-5 h-5 text-[#c5a059]"
                  aria-hidden="true"
                >
                  <line x1="4" x2="20" y1="9" y2="9" />
                  <line x1="4" x2="20" y1="15" y2="15" />
                  <line x1="10" x2="8" y1="3" y2="21" />
                  <line x1="16" x2="14" y1="3" y2="21" />
                </svg>

                Unités &amp; Figurines de Combat
              </h2>

              <p className="text-xs text-[#999] font-sans">
                Liste complète triée par ordre alphabétique. Cliquez sur une figurine pour voir ses alternatives STL d'impression 3D.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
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
                className="lucide lucide-search absolute left-2.5 top-2 h-3.5 w-3.5 text-[#666]"
                aria-hidden="true"
              >
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>

              <input
                placeholder="Chercher une figurine..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#c5a059] transition font-sans shadow-sm"
                type="text"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-400">{error}</p>
          )}

          {filteredMiniatures.length === 0 ? (
            <div className="p-8 bg-[#141416] border border-[#2a2a2a] text-center">
              <p className="text-sm text-[#888] font-serif italic">
                {search
                  ? "Aucune figurine ne correspond à ta recherche."
                  : "Aucune figurine n'est disponible pour cette armée."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMiniatures.map((miniature) => (
                <button
                  onClick={() =>
                    navigate(
                      `/miniatures/${miniature.miniatureId ?? miniature.id}/stls`
                    )
                  }
                  key={miniature.miniatureId ?? miniature.id}
                  className="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] transition-all duration-300 flex flex-col justify-between overflow-hidden relative rounded-none cursor-pointer text-left"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0b]">
                    {miniature.image ? (
                      <img
                        alt={miniature.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={getImageUrl(miniature.image)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#555] text-xs uppercase tracking-wider">
                        Aucune image disponible
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#141416] to-transparent opacity-95 animate-fade-in" />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5 animate-short-fade">
                      <h3 className="text-base font-serif font-medium text-white tracking-tight group-hover:text-[#c5a059] transition duration-200">
                        {miniature.name}
                      </h3>

                      <p className="text-xs text-[#999] font-sans leading-relaxed line-clamp-3">
                        {miniature.description ??
                          "Aucune description disponible"}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#2a2a2a]/60 flex items-center justify-between text-[10px] font-sans uppercase tracking-widest mt-4">
                      <span className="text-[#999]">
                        {miniature.countStls ?? 0}{" "}
                        {miniature.countStls === 1
                          ? "IMPRESSION DISPONIBLE"
                          : "IMPRESSIONS DISPONIBLES"}
                      </span>

                      <span className="text-[#c5a059] font-medium group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                        Alternatives STL →
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
