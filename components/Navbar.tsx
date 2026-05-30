export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[64px] bg-white border-b border-border shadow-sm flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
        <a
          href="#"
          className="font-fraunces font-black text-[22px] text-text no-underline tracking-tighter"
        >
          Vera.
        </a>
        <a
          href="#signup"
          className="bg-teal text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-teal-hover transition-colors duration-150"
        >
          Get early access
        </a>
      </div>
    </nav>
  );
}
