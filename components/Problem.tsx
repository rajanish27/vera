export default function Problem() {
  return (
    <section id="problem" className="py-24 md:py-32 px-6 w-full bg-bg-secondary">
      <div className="max-w-[1080px] mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="text-teal uppercase tracking-[0.1em] text-[11px] font-semibold mb-4">
            The problem
          </div>
          <h2 className="font-fraunces font-black text-h2 text-text tracking-tighter">
            Every traveler has felt this.
          </h2>
          <p className="text-text-secondary mt-4 max-w-2xl text-[15px] leading-[1.75]">
            You step out of the airport, ready for an adventure. But the moment you try to eat, order, or buy something, the language barrier and lack of context turn every decision into a stressful guess.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white border border-border rounded-2xl p-8 flex flex-col hover:border-border-strong hover:shadow-md shadow-sm transition-all duration-150">
            <div className="font-fraunces font-black text-[56px] text-border-strong mb-6 leading-none tracking-tighter">
              01
            </div>
            <h3 className="text-text font-semibold text-[17px] mb-3">
              You don&apos;t know what you&apos;re eating
            </h3>
            <p className="text-text-secondary text-[14px] leading-[1.75] mb-8 flex-1">
              The food looks incredible. You can&apos;t read the menu. You don&apos;t know if it contains something you&apos;re allergic to. Google needs a name to search — you don&apos;t have one.
            </p>
            <div className="mt-auto">
              <span className="inline-block bg-teal-light text-teal text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                8 in 10 travelers face this
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-border rounded-2xl p-8 flex flex-col hover:border-border-strong hover:shadow-md shadow-sm transition-all duration-150">
            <div className="font-fraunces font-black text-[56px] text-border-strong mb-6 leading-none tracking-tighter">
              02
            </div>
            <h3 className="text-text font-semibold text-[17px] mb-3">
              You&apos;re paying the tourist price
            </h3>
            <p className="text-text-secondary text-[14px] leading-[1.75] mb-8 flex-1">
              The person sitting next to you paid a third of what you just paid. You found out after. There was no way to know in the moment.
            </p>
            <div className="mt-auto">
              <span className="inline-block bg-teal-light text-teal text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                Average overcharge: 2–4x
              </span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-border rounded-2xl p-8 flex flex-col hover:border-border-strong hover:shadow-md shadow-sm transition-all duration-150">
            <div className="font-fraunces font-black text-[56px] text-border-strong mb-6 leading-none tracking-tighter">
              03
            </div>
            <h3 className="text-text font-semibold text-[17px] mb-3">
              Google takes 10 minutes and still doesn&apos;t answer
            </h3>
            <p className="text-text-secondary text-[14px] leading-[1.75] mb-8 flex-1">
              Eight tabs, three blog posts from 2019, and a Reddit thread from 2021. You&apos;re still not sure. The vendor is still waiting.
            </p>
            <div className="mt-auto">
              <span className="inline-block bg-teal-light text-teal text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                Average search: 8 minutes
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
