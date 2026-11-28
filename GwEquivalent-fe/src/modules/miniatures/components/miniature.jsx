
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { factionLabels } from "../../../constants/enums";
import { apiFetch } from "../../../config/apiFetch";
import { API_URL } from "../../../config/api";

export default function ArmyPage() {
  const navigate = useNavigate();
  const { armyId } = useParams();

  const [loading, setLoading] = useState(true);
  const [army, setArmy] = useState(null);
  const [miniatures, setMiniatures] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        if (!armyId) {
          throw new Error("Identifiant de l'armée manquant.");
        }

        const [armyResponse, miniaturesResponse] =
          await Promise.all([
            apiFetch(`/api/Armies/${armyId}`),
            apiFetch(`/api/Miniatures/${armyId}`),
          ]);

        if (
          armyResponse.status === 401 ||
          miniaturesResponse.status === 401
        ) {
          throw new Error(
            "Votre session a expiré. Veuillez vous reconnecter."
          );
        }

        if (!armyResponse.ok) {
          throw new Error(
            "Impossible de récupérer les informations de l'armée."
          );
        }

        if (!miniaturesResponse.ok) {
          throw new Error(
            "Impossible de récupérer les figurines de cette armée."
          );
        }

        const armyData = await armyResponse.json();
        const miniaturesData = await miniaturesResponse.json();

        if (!isMounted) return;

        setArmy(armyData);
        setMiniatures(
          Array.isArray(miniaturesData) ? miniaturesData : []
        );
      } catch (loadError) {
        console.error(
          "Erreur lors du chargement des données :",
          loadError
        );

        if (isMounted) {
          setError(
            loadError.message ||
              "Une erreur est survenue lors du chargement."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, [armyId]);

  const filteredMiniatures = useMemo(() => {
    return [...miniatures]
      .filter((miniature) =>
        miniature.name
          ?.toLowerCase()
          .includes(search.trim().toLowerCase())
      )
      .sort((a, b) =>
        (a.name ?? "").localeCompare(
          b.name ?? "",
          "fr",
          { sensitivity: "base" }
        )
      );
  }, [miniatures, search]);

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-sm text-[#a8a892] font-sans">
          Chargement de l'armée...
        </p>
      </main>
    );
  }

  if (error && !army) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-4">
        <h1 className="text-3xl text-white font-serif">
          Impossible de charger l'armée
        </h1>

        <p className="text-sm text-red-400">
          {error}
        </p>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="border border-[#2a2a2a] px-4 py-2 text-xs uppercase tracking-wider text-[#c5a059] hover:border-[#c5a059] transition"
        >
          Retour
        </button>
      </main>
    );
  }

  if (!army) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl text-white font-serif">
          Page introuvable
        </h1>
      </main>
    );
  }

  const universeId = army.universe?.universeId;

  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
      <div className="space-y-10 animate-fade-in text-[#e0e0d6]">

        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
          <div className="flex items-center gap-4 flex-wrap">

            <button
              type="button"
              onClick={() => {
                if (universeId) {
                  navigate(`/universes/${universeId}/armies`);
                } else {
                  navigate(-1);
                }
              }}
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
                className="w-3.5 h-3.5 text-[#c5a059]"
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

        {/* Présentation de l'armée */}
        <div className="p-8 rounded-none bg-[#141416] border border-[#2a2a2a] relative overflow-hidden">
          <div
            className="absolute right-0 top-0 w-64 h-64 opacity-5 blur-[80px] pointer-events-none rounded-full"
            style={{ backgroundColor: "rgb(45, 212, 191)" }}
          />

          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#c5a059]" />

          <div className="flex flex-col md:flex-row md:items-center gap-6 pl-3">
            <div
              className="w-16 h-16 rounded-none flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: "rgba(15, 118, 110, 0.07)",
                borderColor: "rgb(197, 160, 89)",
                boxShadow: "rgba(45, 212, 191, 0.082) 0px 0px 15px",
              }}
            >
              {army.icon ? (
                <img
                  src={`${API_URL}${army.icon}`}
                  alt={army.name ?? "Icône de l'armée"}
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
                {army.description || "Aucune description disponible."}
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
                  className="w-5 h-5 text-[#c5a059]"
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
                Liste complète triée par ordre alphabétique.
                Cliquez sur une figurine pour voir ses alternatives
                STL d'impression 3D.
              </p>
            </div>

            {/* Recherche */}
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
                className="absolute left-2.5 top-2 h-3.5 w-3.5 text-[#666]"
                aria-hidden="true"
              >
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Chercher une figurine..."
                className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#555] rounded-none pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#c5a059] transition font-sans shadow-sm"
              />
            </div>
          </div>

          {/* Compteur */}
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-[#666]">
            <span>
              {filteredMiniatures.length} figurine(s)
            </span>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-[#c5a059] hover:text-white transition"
              >
                Effacer la recherche
              </button>
            )}
          </div>

          {/* Cartes des figurines */}
          {filteredMiniatures.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMiniatures.map((miniature) => {
                const miniatureId =
                  miniature.miniatureId ?? miniature.id;

                return (
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/miniatures/${miniatureId}/stls`)
                    }
                    key={miniatureId}
                    className="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] transition-all duration-300 flex flex-col justify-between overflow-hidden relative rounded-none cursor-pointer text-left"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0b]">
                      {miniature.image ? (
                        <img
                          alt={miniature.name ?? "Figurine"}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          src={`${API_URL}${miniature.image}`}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#666] text-xs uppercase tracking-widest">
                          Image indisponible
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#141416] to-transparent opacity-95 pointer-events-none" />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5 animate-short-fade">
                        <h3 className="text-base font-serif font-medium text-white tracking-tight group-hover:text-[#c5a059] transition duration-200">
                          {miniature.name ?? "Figurine sans nom"}
                        </h3>

                        <p className="text-xs text-[#999] font-sans leading-relaxed line-clamp-3">
                          {miniature.description ||
                            "Aucune description disponible."}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#2a2a2a]/60 flex items-center justify-between text-[10px] font-sans uppercase tracking-widest mt-4">
                        <span className="text-[#999]">
                          {miniature.countStls ?? 0} STL(s) disponible(s)
                        </span>

                        <span className="text-[#c5a059] font-medium group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                          Alternatives STL →
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="border border-[#2a2a2a] bg-[#141416] py-12 px-6 text-center">
              <p className="font-serif text-xl text-[#a8a892] italic">
                {search
                  ? "Aucune figurine trouvée."
                  : "Aucune figurine disponible."}
              </p>

              <p className="text-xs text-[#666] mt-2">
                {search
                  ? "Essayez avec un autre nom."
                  : "Cette armée ne possède pas encore de figurines."}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
