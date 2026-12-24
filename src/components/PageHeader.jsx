import CourtLines from './CourtLines';

export default function PageHeader({ title, children }) {
  return (
    <header className="relative overflow-hidden bg-navy text-white">
      <CourtLines className="-right-24 -top-10 w-[46rem] text-white/15" />
      <div className="relative max-w-6xl mx-auto px-5 py-14 md:py-20">
        <h1 className="text-4xl md:text-6xl font-bold">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-white/80">{children}</p>
      </div>
    </header>
  );
}
