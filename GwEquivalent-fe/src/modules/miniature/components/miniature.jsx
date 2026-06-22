import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export default function MiniaturesPage() {
  const [loading, setLoading] = useState(true);
  const [miniature, setMiniature] = useState(null);
  const { miniatureId } = useParams();


  useEffect(() => {
    async function loadData() {
      try{
        const miniaturesResponse = await fetch(`https://localhost:7292/api/Miniatures/GetById/${miniatureId}`);
        const miniaturesData = await miniaturesResponse.json();
        setMiniature(miniaturesData)
      }
      catch(error){
      console.error("Erreur lors du chargement des données :", error);
      } finally {
      setLoading(false);
      }
    }  loadData();
  }, [miniatureId]);

  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-12 relative z-10">
      <div className="space-y-8 animate-fade-in text-[#e0e0d6]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] font-sans text-xs uppercase tracking-wider transition cursor-pointer">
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

              Retour à l'Armée
            </button>

            <div className="space-y-0.5">
              <div className="text-[10px] tracking-[0.25em] text-[#666] uppercase font-sans font-bold">
                Imprimeries de Combat / 3D Alternatives
              </div>

              <div className="text-[#a8a892] text-xs font-serif italic">
                Conscripts d'archives de{" "}
                <strong className="text-[#c5a059] font-normal">
                  Astra Militarum
                </strong>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5">
           

            <button className="flex items-center gap-1.5 px-4 py-1.5 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] font-serif hover:scale-[1.02] text-xs uppercase font-semibold tracking-wider transition-all cursor-pointer">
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

        <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#c5a059]"></div>

          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-serif tracking-widest text-[#c5a059] bg-[#c5a059]/10 px-2.5 py-0.5 border border-[#c5a059]/10">
              Ligne
            </span>

            <h1 className="text-2xl font-serif text-white tracking-wide">
              Cadian Shock Troopers
            </h1>

            <p className="text-xs text-[#888] font-sans leading-relaxed max-w-4xl pt-1">
              Soldats disciplinés entraînés pour les pires conditions.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-xl italic text-[#a8a892] border-b border-[#2a2a2a] pb-2">
            Alternatives &amp; Proxies STL Disponibles (2)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] transition-all duration-300 flex flex-col justify-between overflow-hidden rounded-none relative"
              id="stl-card-alt-1"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0b]">
                  <img
                    alt="Alternative Sculpt - Cadian Shock Troopers (Gothic Proxy)"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&h=450&q=80"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#141416] to-transparent opacity-80"></div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-serif font-medium text-white tracking-tight leading-tight group-hover:text-[#c5a059] transition">
                    Alternative Sculpt - Cadian Shock Troopers (Gothic Proxy)
                  </h3>

                  <p className="text-xs text-[#888] font-sans leading-relaxed line-clamp-3">
                    Un modèle 3D de substitution sculpté avec une précision
                    chirurgicale pour représenter fidèlement vos figurines
                    Cadian Shock Troopers sur les tables de jeu. Modèle
                    optimisé pour l'impression 3D résine de haute précision.
                  </p>
                </div>
              </div>

              <div className="px-5 py-4 bg-[#0d0d0e]/60 border-t border-[#2a2a2a]/60 flex items-center justify-between gap-4">
                <a
                  href="https://cults3d.com/fr/recherche?q=Cadian%20Shock%20Troopers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] text-[#c5a059] hover:text-white transition uppercase font-sans font-bold tracking-wider"
                >
                  Visiter le site STL
                </a>

                <div className="flex gap-2">
                  <button
                    className="p-1.5 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] hover:text-[#c5a059] rounded-none transition cursor-pointer text-[#666]"
                    title="Modifier l'alternative"
                  >
                    Modifier
                  </button>

                  <button
                    className="p-1.5 border border-[#2a2a2a] hover:border-red-900/50 bg-[#141416] hover:text-red-400 rounded-none transition cursor-pointer text-[#666]"
                    title="Supprimer"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] transition-all duration-300 flex flex-col justify-between overflow-hidden rounded-none relative"
              id="stl-card-alt-2"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0b]">
                  <img
                    alt="Prime Modular Kit for Cadian Shock Troopers"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&h=450&q=80"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#141416] to-transparent opacity-80"></div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-serif font-medium text-white tracking-tight leading-tight group-hover:text-[#c5a059] transition">
                    Prime Modular Kit for Cadian Shock Troopers
                  </h3>

                  <p className="text-xs text-[#888] font-sans leading-relaxed line-clamp-3">
                    Kit de pièces modulaires alternatives contenant plusieurs
                    variantes d'armes, de têtes guerrières et de socles
                    texturés pour personnaliser entièrement votre contingent.
                  </p>
                </div>
              </div>

              <div className="px-5 py-4 bg-[#0d0d0e]/60 border-t border-[#2a2a2a]/60 flex items-center justify-between gap-4">
                <a
                  href="https://www.myminifactory.com/search/?query=Cadian%20Shock%20Troopers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] text-[#c5a059] hover:text-white transition uppercase font-sans font-bold tracking-wider"
                >
                  Visiter le site STL
                </a>

                <div className="flex gap-2">
                  <button
                    className="p-1.5 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] hover:text-[#c5a059] rounded-none transition cursor-pointer text-[#666]"
                    title="Modifier l'alternative"
                  >
                    Modifier
                  </button>

                  <button
                    className="p-1.5 border border-[#2a2a2a] hover:border-red-900/50 bg-[#141416] hover:text-red-400 rounded-none transition cursor-pointer text-[#666]"
                    title="Supprimer"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}