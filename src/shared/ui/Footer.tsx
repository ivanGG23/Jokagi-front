export function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pt-6 pb-10 text-xs text-gris lg:px-10">
      <div className="flex items-center gap-3">
        <span className="text-base font-bold tracking-tight text-marino">JOKAGI</span>
        <span aria-hidden>·</span>
        <span>Tu próximo momento para ti</span>
      </div>
      <p>Consulta los horarios disponibles al reservar <span aria-hidden className="mx-2">·</span> © {new Date().getFullYear()} JOKAGI Studio</p>
    </footer>
  );
}
