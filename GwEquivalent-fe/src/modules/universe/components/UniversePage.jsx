

const universeData = {
  "40k": {
    title: "Warhammer 40,000",
    tag: "Proxies STL 40k",
    description:
      "Ici tu peux afficher les informations liées aux alternatives, proxies et fichiers STL pour Warhammer 40,000.",
  },
  aos: {
    title: "Age of Sigmar",
    tag: "Proxies STL AoS",
    description:
      "Ici tu peux afficher les informations liées aux alternatives, proxies et fichiers STL pour Age of Sigmar.",
  },
  "horus-heresy": {
    title: "The Horus Heresy",
    tag: "Proxies STL 30k",
    description:
      "Ici tu peux afficher les informations liées aux alternatives, proxies et fichiers STL pour The Horus Heresy.",
  },
};

export default function UniversePage({ type }) {
  const universe = universeData[type];

  if (!universe) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl text-white">Page introuvable</h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12 relative z-10">
      <div className="border border-[#2a2a2a]/60 rounded-xl bg-[#111112]/40 p-8 shadow-2xl">
        <span className="text-[9px] font-mono tracking-wider px-2 py-0.5 uppercase rounded border text-[#c5a059] border-[#c5a059]/20 bg-[#c5a059]/10">
          {universe.tag}
        </span>

        <h1 className="mt-6 text-4xl md:text-5xl font-serif font-light text-white">
          {universe.title}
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
            />
          </div>

            <div className="text-[10px] text-[#666] uppercase tracking-wider font-sans">
              Affichage de{" "}
              <span
                className="text-white font-bold"
                style={{ color: "rgb(56, 189, 248)" }}
              >
                8
              </span>{" "}
              sur 8 Codex Enregistrés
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

            <button className="text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]">
              Toutes
            </button>

            <button className="text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]">
              Imperium
            </button>

            <button className="text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]">
              Chaos
            </button>

            <button className="text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]">
              Xenos
            </button>
          </div>
      </section>
    </main>
  );
}