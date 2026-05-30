export default function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32 px-6 w-full bg-white">
      <div className="max-w-[1080px] mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="text-teal uppercase tracking-[0.1em] text-[11px] font-semibold mb-4">
            How it works
          </div>
          <h2 className="font-fraunces font-black text-h2 text-text tracking-tighter">
            Three seconds. Everything you need.
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-start justify-between relative gap-12 md:gap-4">
          {/* Step 1 */}
          <div className="flex-1 flex flex-col items-center text-center px-4">
            <div className="font-fraunces font-black text-[48px] text-teal mb-4 leading-none tracking-tighter">01</div>
            <h3 className="text-text font-semibold text-[17px] mb-3">
              Point your camera
            </h3>
            <p className="text-text-secondary text-[14px] leading-[1.75] max-w-[280px]">
              Photograph any food, menu, receipt, or price tag. Works anywhere in the world. No name required.
            </p>
          </div>

          <div className="hidden md:flex items-center self-center text-text-tertiary text-[24px] pt-4">
            →
          </div>

          {/* Step 2 */}
          <div className="flex-1 flex flex-col items-center text-center px-4">
            <div className="font-fraunces font-black text-[48px] text-teal mb-4 leading-none tracking-tighter">02</div>
            <h3 className="text-text font-semibold text-[17px] mb-3">
              AI reads everything
            </h3>
            <p className="text-text-secondary text-[14px] leading-[1.75] max-w-[280px]">
              Identifies the food, checks your dietary profile, compares against local prices, surfaces what matters.
            </p>
          </div>

          <div className="hidden md:flex items-center self-center text-text-tertiary text-[24px] pt-4">
            →
          </div>

          {/* Step 3 */}
          <div className="flex-1 flex flex-col items-center text-center px-4">
            <div className="font-fraunces font-black text-[48px] text-teal mb-4 leading-none tracking-tighter">03</div>
            <h3 className="text-text font-semibold text-[17px] mb-3">
              You know the truth
            </h3>
            <p className="text-text-secondary text-[14px] leading-[1.75] max-w-[280px]">
              Safe or avoid. Fair price or overcharged. What locals pay. One thing a local would tell you. Decide with confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
