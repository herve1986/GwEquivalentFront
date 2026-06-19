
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
    </main>
  );
}