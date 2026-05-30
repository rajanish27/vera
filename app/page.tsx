import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import WhatYouGet from "@/components/WhatYouGet";
import WhyDifferent from "@/components/WhyDifferent";
import SignupForm from "@/components/SignupForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full overflow-hidden">
      <Hero />
      <Problem />
      <HowItWorks />
      <WhatYouGet />
      <WhyDifferent />
      <SignupForm />
      <Footer />
    </main>
  );
}
