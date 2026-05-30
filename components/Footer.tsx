export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-border">
      <div className="max-w-[1080px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="font-fraunces font-black text-[18px] text-text tracking-tighter">
          Vera.
        </div>
        <div className="text-text-tertiary text-[13px]">
          Built for every traveler who has ever guessed and been wrong.
        </div>
      </div>
    </footer>
  );
}
