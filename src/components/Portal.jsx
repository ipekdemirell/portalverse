
export default function Portal({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Enter the multiverse"
      className="group relative flex h-[350px] w-[290px] items-center justify-center sm:h-[460px] sm:w-[420px]"
    >
      <div className="pointer-events-none absolute inset-0 rounded-full bg-lime-400/20 blur-[75px]" />

      <img
        src="/images/rick-portal.gif"
        alt=""
        className="relative z-10 w-full object-contain transition-transform duration-300 group-hover:scale-110"
      />

      <span className="pointer-events-none absolute -bottom-5 font-mono text-xs tracking-widest text-lime-400">
        ENTER THE PORTAL
      </span>
    </button>
  );
}
