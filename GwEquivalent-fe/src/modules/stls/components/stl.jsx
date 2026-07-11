import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import AddStl from "./addStl";
import UpdateStl from "./updateStl";

export default function MiniaturesPage() {
  const [loading, setLoading] = useState(true);
  const [miniature, setMiniature] = useState(null);
  const [stl, setStl] = useState([]);
  const { miniatureId } = useParams();
  const [showAddStl, setShowAddStl] = useState(false);
  const [showUpdateStl, setShowUpdateStl] = useState(false);
  const navigate = useNavigate();
  const [selectedStl, setSelectedStl] = useState(null);

  useEffect(() => {
  async function loadData() {
    try {
      const miniaturesResponse = await fetch(
        `https://localhost:7292/api/Miniatures/GetById/${miniatureId}`
      );
      const miniaturesData = await miniaturesResponse.json();
      setMiniature(miniaturesData);

      const stlResponse = await fetch(
        `https://localhost:7292/api/Stls/${miniatureId}`
      );
      const stlData = await stlResponse.json();
      setStl(stlData);
    } catch (error) {
      console.error("Erreur lors du chargement des données :", error);
    } finally {
      setLoading(false);
    }}
  loadData();
  }, [miniatureId]);

    async function deleteStl(stlId) {
    const confirmDelete = window.confirm("Voulez-vous vraiment supprimer ce STL ?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`https://localhost:7292/api/Stls/${stlId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression du STL");
      }

      setStl((currentStl) =>
        currentStl.filter((item) => (item.stlId ?? item.id) !== stlId)
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du STL :", error);
    }
  }



  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
      <div className="space-y-8 animate-fade-in text-[#e0e0d6]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] font-sans text-xs uppercase tracking-wider transition cursor-pointer"
            onClick={() => navigate(`/universes/${miniature?.army?.universe?.universeId}/armies`)}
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
                <path d="m12 19-7-7 7-7"></path>
                <path d="M19 12H5"></path>
              </svg>

              Retour aux armées
            </button>

            <div className="space-y-0.5">
              <div className="text-[10px] tracking-[0.25em] text-[#666] uppercase font-sans font-bold">
                Imprimeries de Combat / 3D Alternatives
              </div>

              <div className="text-[#a8a892] text-xs font-serif italic">
                <span className="text-[#a8a892] text-xs font-serif italic">
                Archives :{" "}
                </span>
                <span className="text-[#c5a059] font-normal">
                  {miniature?.army?.name}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5">
           

            <button 
            onClick={() => setShowAddStl(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] font-serif hover:scale-[1.02] text-xs uppercase font-semibold tracking-wider transition-all cursor-pointer">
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
                <path d="M5 12h14"></path>
                <path d="M12 5v14"></path>
              </svg>

              Ajouter un lien STL
            </button>
          </div>
        </div>
        {showAddStl && miniature && (
          <AddStl
            miniatureId={miniatureId}
            miniatureName={miniature.name}
            onClose={() => setShowAddStl(false)}
            onStlCreated={(newStl) => {
              setStl((currentStl) => [newStl, ...currentStl]);
              setShowAddStl(false);
            }}
          />
        )}
        
        {showUpdateStl && selectedStl && miniature && (
          <UpdateStl
            stl={selectedStl}
            miniatureId={miniatureId}
            miniatureName={miniature.name}
            onClose={() => {
              setShowUpdateStl(false);
              setSelectedStl(null);
            }}
            onStlUpdated={(updatedStl) => {
              setStl((currentStl) =>
                currentStl.map((item) =>
                  (item.stlId ?? item.id) === (updatedStl.stlId ?? updatedStl.id)
                    ? updatedStl
                    : item
                )
              );

              setShowUpdateStl(false);
              setSelectedStl(null);
            }}
          />
        )}

        <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#c5a059]"></div>
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-serif tracking-widest text-[#c5a059] bg-[#c5a059]/10 px-2.5 py-0.5 border border-[#c5a059]/10">
              {miniature?.army.name}
            </span>

            <h1 className="mt-2 text-2xl font-serif text-white tracking-wide">
              {miniature?.name}
            </h1>

            <p className="text-xs text-[#888] font-sans leading-relaxed max-w-4xl pt-1">
              {miniature?.description}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-xl italic text-[#a8a892] border-b border-[#2a2a2a] pb-2">
            Alternatives &amp; Proxies STL Disponibles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stl.map((item) => (
            <div
              key={item.id}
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
                    <img
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      src={`https://localhost:7292${item.imagePath}`}
                    />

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
                  onClick={() => {setShowUpdateStl(true); setSelectedStl(item);}}
                  className="p-1.5 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] hover:text-[#c5a059] rounded-none transition cursor-pointer text-[#666]"
                  title="Modifier l'alternative"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-pen w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path>
                  </svg>
                </button>
               

                <button
                  onClick={() => deleteStl(item.stlId ?? item.id)}
                  className="p-1.5 border border-[#2a2a2a] hover:border-red-900/50 bg-[#141416] hover:text-red-400 rounded-none transition cursor-pointer text-[#666]"
                  title="Supprimer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-trash2 lucide-trash-2 w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </main>
  );
}