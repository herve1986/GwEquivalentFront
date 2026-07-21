import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UpdateArmy from "./updateArmy";
import CreateArmy from "./createArmy";
import { API_URL } from "../../../config/api";


export default function Admin() {
  const navigate = useNavigate();
  const [universes, setUniverses] = useState([]);
  const [armies, setArmies] = useState([]);
  const [selectedFaction, setSelectedFaction] = useState(null);
  const [search, setSearch] = useState("");
  const [openUniverseIds, setOpenUniverseIds] = useState(new Set());
  const [selectedArmy, setSelectedArmy] = useState(null);
  const [showCreateArmy, setShowCreateArmy] = useState(false);

  
  const loadArmies = async () => {
  try {
    const armiesResponse = await fetch(
      `${API_URL}/api/Armies`
    );

    if (!armiesResponse.ok) {
      throw new Error("Erreur lors du chargement des armées");
    }

    const armiesData = await armiesResponse.json();

    setArmies(Array.isArray(armiesData) ? armiesData : []);

    setSelectedArmy((currentSelectedArmy) => {
      if (!currentSelectedArmy) {
        return null;
      }

      const selectedArmyId =
        currentSelectedArmy.armyId ??
        currentSelectedArmy.id;

      return (
        armiesData.find(
          (army) =>
            (army.armyId ?? army.id) === selectedArmyId
        ) ?? currentSelectedArmy
      );
    });
    } catch (error) {
      console.error(
        "Erreur lors du chargement des armées :",
        error
      );
    }};

  useEffect(() => {
    async function loadData() {
      try {
        const universesResponse = await fetch(
          `${API_URL}/api/Universes`
        );

        const universesData =
          await universesResponse.json();

        setUniverses(universesData);

        await loadArmies();
      } catch (error) {
        console.error(
          "Erreur lors du chargement des données admin :",
          error
        );
      }
    }

    loadData();
  }, []);

  function toggleUniverse(universeId) {
    setOpenUniverseIds((current) => {
      const nextOpenUniverseIds = new Set(current);

      if (nextOpenUniverseIds.has(universeId)) {
        nextOpenUniverseIds.delete(universeId);
      } else {
        nextOpenUniverseIds.add(universeId);
      }

      return nextOpenUniverseIds;
    });
  }

  const filteredArmies = armies.filter((army) =>
  army.name.toLowerCase().includes(search.toLowerCase())
  );

  const universesWithArmies = universes
    .map((universe) => {
      const universeArmies = filteredArmies.filter(
        (army) => army.universe?.universeId === universe.universeId
      );

      return {
        ...universe,
        armies: universeArmies,
      };
    })
    .filter((universe) => universe.armies.length > 0);


  async function deleteArmy(armyId, armyName) {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer l'armée "${armyName}" ?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/Armies/${armyId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression de l'armée");
      }

      setArmies((currentArmies) =>
        currentArmies.filter((army) => (army.armyId ?? army.id) !== armyId)
      );
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  }  
  
  return (
    <div className="space-y-8 animate-fade-in text-[#e0e0d6] font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
        <div className="flex items-center gap-4 mt-5">
          <button 
          onClick={() => navigate("/")}
          className="flex items-center gap-2 px-4 py-2 ml-3 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] text-xs uppercase tracking-wider transition cursor-pointer"
          >
            &larr; Quitter le Portail Admin
          </button>
          <div className="space-y-0.5">
            <span className="text-[10px] tracking-[0.25em] text-[#c5a059] uppercase font-bold block">
              Scribe Imp&eacute;rial / Console d'Administration
            </span>
            <div className="text-[#a8a892] text-xs italic">
              Cr&eacute;ation, &eacute;dition et suppression d'arm&eacute;es
               et figurines 
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 bg-[#141416] border border-[#2a2a2a]/60 space-y-4">
            <div className="flex items-center justify-between border-b border-[#2a2a2a]/40 pb-2">
              <h3 className="font-serif text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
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
                  <path d="M12 7v14" />
                  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                </svg>
                Arm&eacute;es Actives
              </h3>
              <button
                type="button"
                className=" border border-[#c5a059] text-[#c5a059] bg-[#c5a059]/5 hover:bg-[#c5a059]/20 transition cursor-pointer"
                onClick={()=> {
                  setSelectedArmy(false);
                  setShowCreateArmy(true);
                }}
                title="Cr&eacute;er une nouvelle arm&eacute;e / faction"
              >
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus"
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewbox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </button>
            </div>
            <div className="relative">
              <svg
                aria-hidden="true"
                className="lucide lucide-search absolute left-2 top-2 h-3.5 w-3.5 text-[#555]"
                fill="none"
                height="24"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                viewbox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="m21 21-4.34-4.34"></path>
                <circle cx="11" cy="11" r="8"></circle>
              </svg>
            </div>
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
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {universesWithArmies.map((universe) => {
                const isOpen = openUniverseIds.has(universe.universeId);

                return (
                  <article
                    key={universe.universeId}
                    className="bg-[#141416] border border-[#2a2a2a] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleUniverse(universe.universeId)}
                      className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-[#0a0a0b]/60 transition cursor-pointer"
                    >
                      <div>
                        <h4 className="font-serif text-sm text-white uppercase tracking-wider">
                          {universe.universeName}
                        </h4>

                        <p className="text-[10px] text-[#666] uppercase tracking-wider mt-1">
                          {universe.armies.length} armée
                          {universe.armies.length > 1 ? "s" : ""} enregistrée
                          {universe.armies.length > 1 ? "s" : ""}
                        </p>
                      </div>

                      <span className="text-[#c5a059] text-xs uppercase tracking-wider">
                        {isOpen ? "Refermer ↑" : "Dérouler ↓"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#2a2a2a]/60 bg-[#0f0f10] p-3 space-y-2">
                        {universe.armies.map((army) => {
                          const armyId = army.armyId ?? army.id;

                          return (
                            <div
                              key={armyId}
                              onClick={() => {
                                setSelectedArmy(army);
                                setShowCreateArmy(false);
                              }}
                              className={`p-3 border flex items-center justify-between gap-3 cursor-pointer transition ${
                                selectedArmy?.armyId === armyId
                                  ? "border-[#c5a059] bg-[#c5a059]/5"
                                  : "border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80"
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                                  {army.name}
                                </span>

                                <span className="text-[8px] font-mono text-white uppercase block tracking-wider">
                                  {army.countArmies ?? 0} Fig.
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  deleteArmy(armyId, army.name);
                                }}
                                className="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                                title="Détruire cette armée"
                              >
                                Supprimer
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        {showCreateArmy ? (
          <CreateArmy
            universes={universes}
            onCancel={() => setShowCreateArmy(false)}
            onArmyCreated={async () => {
              const armiesResponse = await fetch("https://localhost:7292/api/Armies");
              const armiesData = await armiesResponse.json();

              setArmies(armiesData);
              setSelectedArmy(null);
              setShowCreateArmy(false);
            }}
          />
        ) : (
         <UpdateArmy
            selectedArmy={selectedArmy}
            universes={universes}
            onArmyUpdated={(updatedArmy) => {
              setArmies((currentArmies) =>
                currentArmies.map((army) =>
                  (army.armyId ?? army.id) ===
                  (updatedArmy.armyId ?? updatedArmy.id)
                    ? updatedArmy
                    : army
                )
              );

              setSelectedArmy(updatedArmy);
            }}
            onMiniaturesChanged={loadArmies}
          />
        )}
      </div>
    </div>
  );
}
