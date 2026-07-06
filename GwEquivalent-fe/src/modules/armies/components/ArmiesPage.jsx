import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { factionLabels } from "../../../constants/enums";
import { factionColors } from "../../../constants/factionColor.Js";

export default function ArmiesPage() {
  const { universeId } = useParams();
  const navigate = useNavigate();
  const [universe, setUniverse] = useState(null);
  const [quote, setQuote] = useState(null);
  const [armies, setArmies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFaction, setSelectedFaction] = useState(null);
  const [search, setSearch] = useState("");
  const [openArmyIds, setOpenArmyIds] = useState(new Set());
  const [miniaturesByArmy, setMiniaturesByArmy] = useState({});
  const [loadingMiniaturesByArmy, setLoadingMiniaturesByArmy] = useState({});

  useEffect(() => {
    setSelectedFaction(null);
    setSearch("");
    setOpenArmyIds(new Set());
    setMiniaturesByArmy({});
    setLoadingMiniaturesByArmy({});
    setLoading(true);

    async function loadData() {
      try {
        const universesResponse = await fetch("https://localhost:7292/api/Universes");
        const universesData = await universesResponse.json();

        const selectedUniverse = universesData.find(
          (u) => u.universeId === universeId
        );

        setUniverse(selectedUniverse);

        if (selectedUniverse) {
          const quoteResponse = await fetch(
            `https://localhost:7292/api/Quotes/${selectedUniverse.universeId}`
          );

          if (quoteResponse.ok) {
            const quoteData = await quoteResponse.json();
            setQuote(quoteData);
          } else {
            setQuote(null);
          }
        }

        const armiesResponse = await fetch("https://localhost:7292/api/Armies");
        const armiesData = await armiesResponse.json();

        setArmies(armiesData);
      } catch (error) {
        console.error("Erreur lors du chargement des données :", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [universeId]);

  async function loadMiniaturesForArmy(armyId) {
    if (miniaturesByArmy[armyId] || loadingMiniaturesByArmy[armyId]) {
      return;
    }

    try {
      setLoadingMiniaturesByArmy((current) => ({
        ...current,
        [armyId]: true,
      }));

      const miniaturesResponse = await fetch(
        `https://localhost:7292/api/Miniatures/${armyId}`
      );

      if (!miniaturesResponse.ok) {
        throw new Error("Erreur lors du chargement des figurines");
      }

      const miniaturesData = await miniaturesResponse.json();

      setMiniaturesByArmy((current) => ({
        ...current,
        [armyId]: miniaturesData,
      }));
    } catch (error) {
      console.error("Erreur lors du chargement des figurines :", error);
      setMiniaturesByArmy((current) => ({
        ...current,
        [armyId]: [],
      }));
    } finally {
      setLoadingMiniaturesByArmy((current) => ({
        ...current,
        [armyId]: false,
      }));
    }
  }

  function toggleArmy(armyId) {
    setOpenArmyIds((current) => {
      const nextOpenArmyIds = new Set(current);

      if (nextOpenArmyIds.has(armyId)) {
        nextOpenArmyIds.delete(armyId);
      } else {
        nextOpenArmyIds.add(armyId);
        loadMiniaturesForArmy(armyId);
      }

      return nextOpenArmyIds;
    });
  }

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl text-white">Chargement...</h1>
      </main>
    );
  }

  if (!universe) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl text-white">Page introuvable</h1>
      </main>
    );
  }

  const universeArmies = armies.filter(
    (army) => army.universe?.universeId === universeId
  );

  const filteredArmies = universeArmies.filter((army) => {
    const matchFaction = selectedFaction ? army.faction === selectedFaction : true;

    const matchSearch = army.name.toLowerCase().includes(search.toLowerCase());

    return matchFaction && matchSearch;
  });

  const factions = [...new Set(universeArmies.map((army) => army.faction))];

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
      <div className="border border-[#2a2a2a]/60 rounded-xl bg-[#141416] p-8 shadow-2xl">
        <span className="text-[9px] tracking-[0.25em] h-5 inline-flex items-center uppercase font-sans font-semibold px-2 py-0.5 rounded border text-[#c5a059] border-[#c5a059]/20 bg-[#c5a059]/10">
          {universe.universeName}
        </span>
        {quote && (
          <span className="hidden min-[900px]:inline-flex text-[9px] tracking-[0.25em] ml-4 h-5 items-center uppercase font-sans font-semibold px-2 py-0.5 rounded border text-sky-400 border-[#c5a059]/20 bg-[#c5a059]/10">
            {quote.text} — {quote.author}
          </span>
        )}
        <h1 className="mt-6 text-4xl md:text-5xl font-serif font-light text-white">
          {universe.universeName}
        </h1>

        <p className="mt-4 text-sm text-[#a8a892] leading-relaxed">
          {universe.description}
        </p>
      </div>

      <section className="bg-[#141416] border border-[#2a2a2a] p-5 rounded-xl space-y-5 shadow-lg mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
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
              className="lucide lucide-search absolute left-3 top-2.5 h-4 w-4 text-[#666]"
              aria-hidden="true"
            >
              <path d="m21 21-4.34-4.34"></path>
              <circle cx="11" cy="11" r="8"></circle>
            </svg>

            <input
              id="search-factions-input"
              placeholder="Rechercher une armée"
              className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] placeholder-[#666] rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#c5a059] transition font-sans"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="text-[10px] text-[#666] uppercase tracking-wider font-sans">
            Affichage de{" "}
            <span
              className="text-white font-bold"
              style={{ color: "rgb(56, 189, 248)" }}
            >
              {filteredArmies.length}
            </span>{" "}
            armées enregistrées
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#2a2a2a]">
          <span className="text-xs text-[#a8a892] font-sans uppercase tracking-wider flex items-center gap-1 mr-2">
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
              className="lucide lucide-funnel w-3 h-3 text-[#666]"
              aria-hidden="true"
            >
              <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path>
            </svg>
            Allégances :
          </span>

          <button
            onClick={() => setSelectedFaction(null)}
            className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none ${
              selectedFaction === null
                ? "bg-[#c5a059]/10 text-[#c5a059] border-[#c5a059]/40"
                : "bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]"
            }`}
          >
            Toutes
          </button>
          {factions.map((faction) => (
            <button
              key={faction}
              onClick={() => setSelectedFaction(faction)}
              className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none ${
                selectedFaction === faction
                  ? "bg-[#c5a059]/10 text-[#c5a059] border-[#c5a059]/40"
                  : "bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]"
              }`}
            >
              {factionLabels[faction] ?? faction}
            </button>
          ))}
        </div>
      </section>
      <h3 className="font-serif font-light mt-10 mb-4 text-2xl italic text-[#a8a892] flex items-center gap-2">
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
          className="lucide lucide-book-open w-5 h-5 text-[#c5a059]"
          aria-hidden="true"
        >
          <path d="M12 7v14"></path>
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
        </svg>
        Armées &amp; unités répertoriées
      </h3>

      <div className="space-y-4 mt-8">
        {filteredArmies.map((army) => {
          const armyId = army.armyId ?? army.id;
          const isOpen = openArmyIds.has(armyId);
          const armyMiniatures = miniaturesByArmy[armyId] ?? [];
          const isLoadingMiniatures = loadingMiniaturesByArmy[armyId];

          return (
            <article
              key={armyId}
              id={`army-dropdown-${armyId}`}
              className="bg-[#141416] border border-[#2a2a2a] rounded-none overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleArmy(armyId)}
                className="group w-full p-5 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#c5a059] transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="space-y-2">
                   <div className="flex items-start gap-4">
                      <h4 className="text-xl font-serif font-light text-[#e0e0d6] leading-tight group-hover:text-[#c5a059] transition duration-300">
                        {army.name}
                      </h4>

                      <span
                        className={`mt-1 h-5 inline-flex items-center justify-center text-[9px] tracking-[0.25em] px-2 py-0.5 rounded border border-[#c5a059]/20 bg-[#c5a059]/10 font-sans font-semibold uppercase shrink-0 ${
                          factionColors[army.faction] ?? factionColors.default
                        }`}
                      >
                        {factionLabels[army.faction] ?? "Faction inconnue"}
                      </span>
                    </div>
                    <p className="text-xs font-sans text-[#888] leading-relaxed max-w-3xl">
                      {army.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-[11px] text-[#666] font-sans uppercase tracking-[0.1em] shrink-0">
                  <span>{army.countArmies ?? armyMiniatures.length ?? 0} Unités</span>

                  <span className="text-[#c5a059] font-sans font-medium hover:text-white inline-flex items-center gap-1 transition-transform duration-300">
                    {isOpen ? "Refermer ↑" : "Dérouler ↓"}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[#2a2a2a]/60 p-5 bg-[#0f0f10] animate-short-fade">
                  {isLoadingMiniatures ? (
                    <p className="text-xs text-[#999] font-sans uppercase tracking-wider">
                      Chargement des unités...
                    </p>
                  ) : armyMiniatures.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {armyMiniatures.map((miniature) => {
                        const miniatureId = miniature.miniatureId ?? miniature.id;

                        return (
                          <button
                            type="button"
                            onClick={() => navigate(`/miniatures/${miniatureId}/stls`)}
                            key={miniatureId}
                            className="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] transition-all duration-300 flex flex-col justify-between overflow-hidden relative rounded-none cursor-pointer text-left"
                          >
                            <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0b]">
                              {miniature.image ? (
                                <img
                                  alt={miniature.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  src={`https://localhost:7292${miniature.image}`}
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-[#666] text-xs uppercase tracking-wider font-sans">
                                  Aucune image
                                </div>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-[#141416] to-transparent opacity-95 animate-fade-in"></div>
                            </div>

                            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                              <div className="space-y-1.5 animate-short-fade">
                                <h3 className="text-base font-serif font-medium text-white tracking-tight group-hover:text-[#c5a059] transition duration-200">
                                  {miniature.name}
                                </h3>

                                <p className="text-xs text-[#999] font-sans leading-relaxed line-clamp-3">
                                  {miniature.description ?? "Aucune description disponible"}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-[#2a2a2a]/60 flex items-center justify-between text-[10px] font-sans uppercase tracking-widest mt-4">
                                <span className="text-[#999]">
                                  {miniature.countStls ?? 0} IMPRESSION DISPONIBLE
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
                    <p className="text-xs text-[#999] font-sans uppercase tracking-wider">
                      Aucune unité ou figurine enregistrée pour cette armée.
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}