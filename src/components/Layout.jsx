import { cn } from "../lib/utils";

export function Layout({ children, className }) {
    return (
        <div className={cn("min-h-screen bg-stone-950 text-stone-200 font-sans selection:bg-rose-500/30 selection:text-rose-200", className)}>
            <div className="mx-auto max-w-md min-h-screen flex flex-col p-6">
                <header className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white"><path d="m9 11 3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-stone-100 to-stone-400 bg-clip-text text-transparent">Habit Tracker</h1>
                    </div>
                </header>

                <main className="flex-1 flex flex-col gap-6">
                    {children}
                </main>

                <footer className="mt-12 py-6 text-center text-xs text-stone-600">
                    <p>&copy; {new Date().getFullYear()} Minimalist Habit Tracker</p>
                </footer>
            </div>
        </div>
    );
}
