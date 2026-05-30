import { supabase } from "@/lib/supabase";

export default async function Hero() {
  let countryCount = 0;

  try {
    const { data } = await supabase.from("waitlist").select("country");
    if (data) {
      const uniqueCountries = new Set(
        data.map((row) => row.country).filter(Boolean)
      );
      countryCount = uniqueCountries.size;
    }
  } catch (error) {
    console.error("Failed to fetch count:", error);
  }

  const displayCount = countryCount > 12 ? countryCount : "12+";

  return (
    <section className="pt-[120px] pb-24 md:pb-32 px-6 bg-white overflow-hidden">
      <div className="max-w-[1080px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-16 md:gap-8">
        
        {/* Left Column - Text Content */}
        <div className="flex-1 flex flex-col items-start w-full max-w-[540px]">
          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-2 border border-teal-border bg-teal-light text-teal text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
            <div className="w-[6px] h-[6px] rounded-full bg-teal"></div>
            Now validating — join the waitlist
          </div>

          {/* Headline */}
          <h1 className="font-fraunces font-black text-[clamp(44px,5.5vw,72px)] leading-[1.05] tracking-tighter text-text mb-6">
            <span className="block">Point.</span>
            <span className="block">Know.</span>
            <span className="block text-teal">Trust.</span>
          </h1>

          {/* Subheadline */}
          <p className="font-inter font-light text-[18px] text-text-secondary max-w-[480px] leading-[1.8] mb-10">
            You&apos;re standing in front of food you don&apos;t recognise. You don&apos;t know what&apos;s in it. You don&apos;t know if the price is fair. There should be a faster answer.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 w-full">
            <a
              href="#signup"
              className="bg-teal text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:bg-teal-hover transition-colors duration-150 text-center w-full sm:w-auto"
            >
              Get early access →
            </a>
            <a
              href="#how"
              className="bg-white text-text-secondary border border-border font-medium px-7 py-3.5 rounded-full hover:border-border-strong hover:text-text transition-colors duration-150 text-center w-full sm:w-auto"
            >
              See how it works
            </a>
          </div>

          {/* Stats */}
          <div className="text-text-tertiary text-[13px]">
            Trusted by travelers from {displayCount} countries
          </div>
        </div>

        {/* Right Column - Visual Mockup */}
        <div className="relative flex justify-center items-center p-8 w-full md:w-auto">
          {/* Floating Badges */}
          <div className="absolute top-4 left-0 md:-left-12 bg-white shadow-md rounded-xl p-2.5 flex items-center gap-2 z-20 border border-border">
            <span className="text-[16px]">🛡️</span>
            <span className="text-[12px] font-semibold text-text">Safe for you</span>
          </div>
          
          <div className="absolute bottom-12 right-0 md:-right-12 bg-white shadow-md rounded-xl p-2.5 flex items-center gap-2 z-20 border border-border">
            <span className="text-[16px]">💰</span>
            <span className="text-[12px] font-semibold text-teal">Saved $14</span>
          </div>

          {/* 
            ═══ REAL PRODUCT IMAGE — INSERT HERE ═══
            Replace the phone mockup div below with:

            import Image from 'next/image'

            <div className="relative z-10 w-full max-w-[280px]">
              <Image
                src="/images/app-screenshot.png"
                alt="Vera app showing food scan result"
                width={280}
                height={560}
                className="rounded-[44px] shadow-lg w-full h-auto"
                priority
              />
            </div>

            Steps to add your image:
            1. Take a screenshot of your app on a phone
            2. Save it as app-screenshot.png
            3. Place it in the /public/images/ folder
            4. Replace this mockup with the Image component above
            ═══════════════════════════════════════
          */}
          <div className="relative z-10 w-full max-w-[320px] md:w-[280px] bg-white border border-border rounded-[44px] shadow-lg p-3">
            <div className="bg-bg-secondary rounded-[36px] overflow-hidden h-[540px] flex flex-col relative border border-border/50">
              {/* Phone Notch */}
              <div className="absolute top-0 left-0 right-0 flex justify-center pt-3 z-30">
                <div className="w-[80px] h-[24px] bg-text rounded-full"></div>
              </div>

              {/* Inner App Content */}
              <div className="flex-1 flex flex-col pt-14 pb-4 px-4 overflow-y-auto">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-border flex-1 flex flex-col">
                  {/* Header */}
                  <div className="mb-3">
                    <div className="text-teal uppercase text-[10px] font-bold tracking-widest mb-1">VERA SCAN</div>
                    <h3 className="font-fraunces font-black text-[22px] text-text leading-tight">Pad See Ew</h3>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="bg-teal-light text-teal text-[10px] font-semibold px-2 py-1 rounded-full">🇹🇭 Thai</span>
                    <span className="bg-teal-light text-teal text-[10px] font-semibold px-2 py-1 rounded-full">Noodles</span>
                    <span className="bg-teal-light text-teal text-[10px] font-semibold px-2 py-1 rounded-full">Vegetarian</span>
                  </div>

                  <div className="h-[1px] w-full bg-border mb-5"></div>

                  {/* Info Rows */}
                  <div className="flex flex-col gap-4 mb-auto">
                    <div className="flex flex-col gap-1">
                      <div className="text-text-tertiary text-[10px] uppercase tracking-wider font-semibold">What it is</div>
                      <div className="text-text text-[13px] leading-relaxed">Stir-fried wide rice noodles with egg and Chinese broccoli</div>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      <div className="text-text-tertiary text-[10px] uppercase tracking-wider font-semibold">Local Price</div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-teal font-bold text-[13px]">฿60–80</span>
                        <span className="text-red text-[11px]">(you were quoted ฿180)</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="text-text-tertiary text-[10px] uppercase tracking-wider font-semibold">Safe for you</div>
                      <div>
                        <span className="inline-block bg-green-50 text-green-700 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-green-200">
                          ✓ Yes
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Banner */}
                  <div className="mt-6 bg-teal text-white rounded-2xl p-3 text-center shadow-sm">
                    <div className="font-bold text-[14px] mb-0.5">2.3x overpriced</div>
                    <div className="text-[11px] opacity-90">Walk 2 streets left for ฿65</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
