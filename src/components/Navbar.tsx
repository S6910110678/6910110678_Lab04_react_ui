export function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className= "mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
                <span className= "inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                    CS
                </span>
                <span className="text-lg font-bold text-slate-900">
                    Computer Store
                </span>
            </div>

            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
                <a href="#" className= "text-blue-600">
                    Products
                </a>
                <a href="#" className="transition hover:text-slate-900">
                    Categories
                </a>
                <a href="#" className="transition hover:text-slate-900">
                    Inventory
                </a>
            </nav>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                Lab P04
            </span>
        </div>
    </header>
  );
}

export default Navbar;