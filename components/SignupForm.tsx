"use client";

import { useState } from "react";

export default function SignupForm() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("United States");
  const [painPoint, setPainPoint] = useState("");
  const [willingness, setWillingness] = useState("I would use it free, probably not pay");

  const countries = [
    "United States", "United Kingdom", "Germany", "France", "Australia", 
    "Canada", "Nepal", "India", "Thailand", "Japan", "South Korea", 
    "Brazil", "Mexico", "Netherlands", "Spain", "Italy", "Other"
  ];

  const painPoints = [
    "💸 Paid tourist prices without knowing",
    "🍽️ Eaten something I shouldn't have",
    "💀 Both happened to me",
    "🤷 Neither yet"
  ];

  const willingnessOptions = [
    "I would use it free, probably not pay",
    "Maybe pay if it genuinely saved me money",
    "Yes — $4/month is nothing vs getting ripped off",
    "Yes — $8/month, I travel often enough",
    "I prefer a one-time payment"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name || name.trim().length < 2) {
      setErrorMsg("Please enter a valid name.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          country,
          pain_point: painPoint,
          willingness
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong.");
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setErrorMsg("Failed to submit form. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="signup" className="py-24 md:py-32 px-6 w-full bg-bg-secondary flex justify-center">
        <div className="max-w-[1080px] w-full text-center">
          <div className="w-16 h-16 rounded-full bg-teal-light flex items-center justify-center text-teal text-3xl mx-auto mb-4">
            ✓
          </div>
          <h2 className="font-fraunces font-black text-[32px] text-text mb-4 tracking-tighter">You&apos;re in.</h2>
          <p className="text-text-secondary text-[15px] leading-[1.75]">
            We&apos;ll reach out personally when the demo is ready. Follow the build journey at @veraapp.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="signup" className="py-24 md:py-32 px-6 w-full bg-bg-secondary">
      <div className="max-w-[1080px] mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-8">
          <h2 className="font-fraunces font-black text-[36px] text-text mb-4 tracking-tighter">
            Join the waitlist.
          </h2>
          <p className="text-text-secondary text-[15px] leading-[1.75] max-w-xl">
            No pitch. No spam. Just an update when it is ready. Your honest answers help us build the right thing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-[560px] mx-auto bg-white border border-border rounded-3xl p-10 shadow-md flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-text-secondary text-[12px] font-semibold uppercase tracking-wide">Your name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What do people call you"
              className="w-full bg-white border border-border rounded-xl px-4 py-3 text-text text-[15px] outline-none placeholder:text-text-tertiary transition-all duration-150 focus:border-teal-border focus:ring-2 focus:ring-teal-mid"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-text-secondary text-[12px] font-semibold uppercase tracking-wide">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-white border border-border rounded-xl px-4 py-3 text-text text-[15px] outline-none placeholder:text-text-tertiary transition-all duration-150 focus:border-teal-border focus:ring-2 focus:ring-teal-mid"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-text-secondary text-[12px] font-semibold uppercase tracking-wide">Where are you from?</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-white border border-border rounded-xl px-4 py-3 text-text text-[15px] outline-none transition-all duration-150 focus:border-teal-border focus:ring-2 focus:ring-teal-mid"
            >
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <label className="text-text-secondary text-[12px] font-semibold uppercase tracking-wide mb-1">Has this happened to you while traveling?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {painPoints.map((point) => (
                <button
                  key={point}
                  type="button"
                  onClick={() => setPainPoint(point)}
                  className={`text-left px-3 py-3 rounded-xl border text-[13px] transition-colors duration-150 cursor-pointer ${
                    painPoint === point
                      ? "border-teal-border bg-teal-light text-teal font-medium"
                      : "border-border bg-bg-secondary text-text-secondary hover:border-border-strong"
                  }`}
                >
                  {point}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 mt-2">
            <label className="text-text-secondary text-[12px] font-semibold uppercase tracking-wide">If this existed today — be honest:</label>
            <select
              value={willingness}
              onChange={(e) => setWillingness(e.target.value)}
              className="w-full bg-white border border-border rounded-xl px-4 py-3 text-text text-[15px] outline-none transition-all duration-150 focus:border-teal-border focus:ring-2 focus:ring-teal-mid"
            >
              {willingnessOptions.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>

          {errorMsg && (
            <div className="text-red text-sm px-2 py-1">
              {errorMsg}
            </div>
          )}

          <div className="mt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-teal text-white font-bold text-[16px] py-4 rounded-xl shadow-md transition-colors duration-150 flex items-center justify-center gap-2 ${
                loading ? "opacity-60 cursor-not-allowed" : "hover:bg-teal-hover"
              }`}
            >
              {loading ? "Saving..." : "Join the waitlist →"}
            </button>
            <p className="text-text-tertiary text-[12px] text-center mt-3 leading-[1.6]">
              By joining, you agree to receive email updates about Vera. You can unsubscribe anytime.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
