

const universeData = {
  "40k": {
    title: "Warhammer 40,000",
    tag: "Proxies STL 40k",
    description:
      "Ici tu peux afficher les informations liées aux alternatives, proxies et fichiers STL pour Warhammer 40,000.",
    factions: ["Imperium", "Chaos", "Xenos"]
    },
  aos: {
    title: "Age of Sigmar",
    tag: "Proxies STL AoS",
    description:
      "Ici tu peux afficher les informations liées aux alternatives, proxies et fichiers STL pour Age of Sigmar.",
    factions: ["Ordre", "Chaos", "Mort", "Destruction" ]
    },
  "horus-heresy": {
    title: "The Horus Heresy",
    tag: "Proxies STL 30k",
    description:
      "Ici tu peux afficher les informations liées aux alternatives, proxies et fichiers STL pour The Horus Heresy.",
    factions: ["Loyalistes", "Traitres"]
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
            {universe.factions.map((faction) => (
            <button
              key={faction}
              className="text-[10px] uppercase tracking-wider px-3 py-1 rounded border font-sans font-medium transition cursor-pointer select-none bg-[#0a0a0b] text-[#666] border-[#2a2a2a] hover:border-[#a8a892] hover:text-[#e0e0d6]"
            >
              {faction}
            </button>
          ))}
          </div>
      </section>
      <h3
        class="font-serif font-light mt-10 mb-4 text-2xl italic text-[#a8a892] flex items-center gap-2"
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
          class="lucide lucide-book-open w-5 h-5 text-[#c5a059]"
          aria-hidden="true"
        >
          <path d="M12 7v14"></path>
          <path
            d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
          ></path>
        </svg>
        Factions Répertoriées
      </h3>

      <div
        id="faction-card-stormcast_eternals"
        class="group bg-[#141416] border border-[#2a2a2a] hover:border-[#c5a059] p-5 flex flex-col justify-between min-h-[250px] transition-all duration-300 rounded-none cursor-pointer relative"
      >
        <div
          class="w-8 h-1 bg-[#c5a059] mb-4 transition-all duration-300 group-hover:w-16"
        ></div>

        <div class="space-y-3 flex-1">
          <div class="flex items-center justify-between">
            <span
              class="text-[9px] font-sans text-[#666] leading-relaxed uppercase tracking-[0.2em] font-medium"
            >
              Order
            </span>

            <button
              class="p-1 px-1.5 bg-[#0a0a0b] rounded border border-[#2a2a2a] hover:border-[#c5a059] transition cursor-pointer text-[#666] hover:text-[#c5a059]"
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
                class="lucide lucide-bookmark w-3 h-3 text-[#666]"
                aria-hidden="true"
              >
                <path
                  d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"
                ></path>
              </svg>
            </button>
          </div>

          <h4
            class="text-xl font-serif font-light text-[#e0e0d6] leading-tight group-hover:text-[#c5a059] transition duration-300"
          >
            Stormcast Eternals
          </h4>

          <p class="text-xs font-sans text-[#888] leading-relaxed line-clamp-3">
            Les champions sacrés réincarnés du dieu Sigmar. Vêtus d'armures en
            Sigmarite doré, ils sont projetés sur le champ de bataille depuis les
            cieux par la foudre.
          </p>
        </div>

        <div
          class="pt-4 mt-4 border-t border-[#2a2a2a]/60 flex items-center justify-between text-[10px] text-[#555] font-sans uppercase tracking-[0.1em]"
        >
          <div>3 Spécificités</div>

          <span
            class="text-[#c5a059] font-sans font-medium hover:text-white inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300"
          >
            Consulter →
          </span>
        </div>
      </div>
    </main>
  );
}