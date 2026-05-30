export default function WhyDifferent() {
  const rows = [
    { feature: "Identify food you cannot name", google: "✗", vera: "✓" },
    { feature: "Personalised safety for your diet", google: "✗", vera: "✓" },
    { feature: "Real local vs tourist price", google: "✗", vera: "✓" },
    { feature: "Works in under 3 seconds", google: "sometimes", vera: "✓" },
    { feature: "Community-verified local tips", google: "reviews only", vera: "✓" },
  ];

  return (
    <section id="why" className="py-24 md:py-32 px-6 w-full bg-white">
      <div className="max-w-[1080px] mx-auto w-full flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="text-teal uppercase tracking-[0.1em] text-[11px] font-semibold mb-4">
            Why Vera
          </div>
          <h2 className="font-fraunces font-black text-h2 text-text mb-6 tracking-tighter">
            Google knows everything. Except this.
          </h2>
          <p className="text-text-secondary text-[15px] leading-[1.75] max-w-2xl font-light">
            Google requires you to know what to search. Vera answers questions you cannot ask yet — because you do not recognise what you are looking at.
          </p>
        </div>

        <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm w-full max-w-4xl">
          <div className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1fr_140px_140px] bg-bg-secondary text-[11px] uppercase tracking-wider font-semibold">
            <div className="py-4 px-4 sm:px-6 text-text-tertiary">Feature</div>
            <div className="py-4 px-4 sm:px-6 text-center border-l border-border text-text-tertiary">Google & Maps</div>
            <div className="py-4 px-4 sm:px-6 text-center border-l border-border text-teal">Vera</div>
          </div>
          
          {rows.map((row, index) => (
            <div 
              key={index} 
              className={`grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1fr_140px_140px] border-b border-border last:border-0 ${index % 2 === 0 ? 'bg-white' : 'bg-bg-secondary'}`}
            >
              <div className="py-4 px-4 sm:px-6 text-[14px] text-text flex items-center font-medium">
                {row.feature}
              </div>
              <div className="py-4 px-4 sm:px-6 text-center flex items-center justify-center border-l border-border">
                {row.google === '✗' ? (
                  <span className="text-text-tertiary text-[16px]">✗</span>
                ) : (
                  <span className="text-text-tertiary text-[12px] italic">{row.google}</span>
                )}
              </div>
              <div className="py-4 px-4 sm:px-6 text-center flex items-center justify-center border-l border-border">
                <span className="text-teal text-[16px] font-bold">✓</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
