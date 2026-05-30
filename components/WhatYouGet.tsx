export default function WhatYouGet() {
  const cards = [
    {
      icon: "🔍",
      title: "What is this?",
      description: "Name, origin, main ingredients. Even without a menu or a word in common.",
    },
    {
      icon: "🛡️",
      title: "Is it safe for me?",
      description: "Based on your dietary profile and allergies. Personal — not generic.",
    },
    {
      icon: "💰",
      title: "What do locals pay?",
      description: "The honest local price versus what you were quoted. The gap revealed.",
    },
    {
      icon: "🌶️",
      title: "How does it taste?",
      description: "Spice level, texture, flavour. Know before the first bite.",
    },
    {
      icon: "📍",
      title: "Where to find it cheaper?",
      description: "If overpriced, honest alternatives nearby where locals actually eat.",
    },
    {
      icon: "🤝",
      title: "The local tip",
      description: "One thing a local would tell you that no guidebook ever mentions.",
    }
  ];

  return (
    <section id="learn" className="py-24 md:py-32 px-6 w-full bg-bg-secondary">
      <div className="max-w-[1080px] mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="text-teal uppercase tracking-[0.1em] text-[11px] font-semibold mb-4">
            What you get
          </div>
          <h2 className="font-fraunces font-black text-h2 text-text tracking-tighter">
            One camera. Six answers.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="bg-white border border-border rounded-2xl p-7 hover:shadow-md shadow-sm transition-shadow duration-150">
              <span className="block text-[32px] mb-3 leading-none">{card.icon}</span>
              <h3 className="text-text font-semibold text-[15px] mb-2">{card.title}</h3>
              <p className="text-text-secondary text-[13px] leading-[1.7]">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
