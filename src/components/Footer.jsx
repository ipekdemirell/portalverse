
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1020] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-slate-500 md:flex-row">
        <p>Multiverse Explorer — SE 3355 Web Programming</p>
        <p>
          Data provided by{" "}
          <a
            href="https://rickandmortyapi.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime-400 hover:underline"
          >
            Rick and Morty API
          </a>
        </p>
      </div>
    </footer>
  );
}
