import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [universes, setUniverses] = useState([]);
  const [armies, setArmies] = useState([]);
  const [selectedFaction, setSelectedFaction] = useState(null);
  const [search, setSearch] = useState("");
  const [openUniverseIds, setOpenUniverseIds] = useState(new Set());

  useEffect(() => {
  async function loadData() {
    try {
      const universesResponse = await fetch("https://localhost:7292/api/Universes");
      const universesData = await universesResponse.json();

      const armiesResponse = await fetch("https://localhost:7292/api/Armies");
      const armiesData = await armiesResponse.json();

      setUniverses(universesData);
      setArmies(armiesData);
    } catch (error) {
      console.error("Erreur lors du chargement des données admin :", error);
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
      const response = await fetch(`https://localhost:7292/api/Armies/${armyId}`, {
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
          <button className="flex items-center gap-2 px-4 py-2 ml-3 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] text-xs uppercase tracking-wider transition cursor-pointer">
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
                className="p-1 border border-[#c5a059] text-[#c5a059] bg-[#c5a059]/5 hover:bg-[#c5a059]/20 transition cursor-pointer"
                title="Cr&eacute;er une nouvelle arm&eacute;e / faction"
              >
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus w-3.5 h-3.5"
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
                              className="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80"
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
                                onClick={() => deleteArmy(armyId, army.name)}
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
        <div className="lg:col-span-8 space-y-6">
          <div className="flex border-b border-[#2a2a2a]">
            <button className="px-5 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition cursor-pointer border-[#c5a059] text-[#c5a059] bg-[#141416]/40">
              Fiche de l'Arm&eacute;e (Space Marines)
            </button>
            <button className="px-5 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition cursor-pointer border-transparent text-[#666] hover:text-[#a8a892]">
              G&eacute;rer les Figurines (3)
            </button>
          </div>
          <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#c5a059]"></div>
            <div className="border-b border-[#2a2a2a]/40 pb-4 mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg text-[#e0e0d6]">
                  Sp&eacute;cifications Fondamentales de l'Arm&eacute;e
                </h3>
                <p className="text-[10px] text-[#666] font-mono uppercase tracking-wider">
                  ID Unique: space_marines
                </p>
              </div>
            </div>
            <form className="space-y-5 text-xs font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Nom de l'Arm&eacute;e
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                    placeholder="Ex: Culte de la Peste, N&eacute;crons..."
                    required=""
                    type="text"
                    value="Space Marines"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Syst&egrave;me de Jeu
                    <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none">
                    <option value="40K">Warhammer 40,000</option>
                    <option value="AOS">Warhammer Age of Sigmar</option>
                    <option value="HH">The Horus Heresy</option>
                    <option value="KT">Kill Team</option>
                  </select>
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Faction
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                    placeholder="Ex: Space Marines, Xenos, Imperium..."
                    required=""
                    type="text"
                    value="Imperium"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Description
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059] resize-none"
                    placeholder="R&eacute;sumez l'identit&eacute; galactique, tactique ou magique de l'arm&eacute;e..."
                    required=""
                    rows="3"
                  >
                    Les d&eacute;fenseurs ultimes de l'humanit&eacute;.
                    Guerriers g&eacute;n&eacute;tiquement modifi&eacute;s,
                    v&ecirc;tus d'armures &eacute;nerg&eacute;tiques lourdes et
                    arm&eacute;s des redoutables Bolters.
                  </textarea>
                </div>
              </div>
              <div className="pt-4 border-t border-[#2a2a2a] flex justify-end gap-3">
                <button
                  className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] font-serif uppercase font-bold tracking-wider transition cursor-pointer"
                  type="submit"
                >
                  <svg
                    aria-hidden="true"
                    className="lucide lucide-save w-4 h-4 inline mr-2"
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
                    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path>
                    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path>
                    <path d="M7 3v4a1 1 0 0 0 1 1h7"></path>
                  </svg>
                  Mettre &agrave; jour la faction
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
