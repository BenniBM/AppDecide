import { useEffect, useState } from "react";
import { GITHUB_URL, THESIS_URL, useAdvisor } from "./hooks/useAdvisor";
import { Landing } from "./components/Landing";
import { QuestionScreen } from "./components/QuestionScreen";
import { Results } from "./components/Results";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<unknown> };

function useInstallPrompt() {
    const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
    useEffect(() => {
        const onPrompt = (e: Event) => {
            e.preventDefault();
            setPrompt(e as InstallPromptEvent);
        };
        window.addEventListener("beforeinstallprompt", onPrompt);
        return () => window.removeEventListener("beforeinstallprompt", onPrompt);
    }, []);
    if (!prompt) return undefined;
    return () => {
        prompt.prompt();
        prompt.userChoice.then(() => setPrompt(null));
    };
}

function App() {
    const advisor = useAdvisor();
    const install = useInstallPrompt();

    // The question screen needs room for the criteria sidebar; the rest keeps a reading width.
    const width = advisor.screen === "question" ? "max-w-[960px]" : "max-w-[720px]";

    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-rule">
                <div className={`${width} mx-auto px-6 h-14 flex items-center justify-between text-[13px] text-text-muted`}>
                    <button onClick={advisor.reset} className="tracking-wide uppercase text-[12px] font-semibold text-ink">
                        AppDecide
                    </button>
                    <nav className="flex gap-6">
                        <a href={THESIS_URL} target="_blank" rel="noreferrer" className="hover:text-text">
                            Thesis (PDF)
                        </a>
                        <a href={GITHUB_URL} className="hover:text-text">
                            Source code
                        </a>
                    </nav>
                </div>
            </header>

            <main className={`${width} w-full mx-auto px-6 pb-32 flex-1`}>
                {advisor.screen === "landing" && <Landing advisor={advisor} onInstall={install} />}
                {advisor.screen === "question" && <QuestionScreen advisor={advisor} />}
                {advisor.screen === "results" && <Results advisor={advisor} />}
            </main>

            <footer className="border-t border-rule py-8 text-center text-[12px] text-text-faint">
                <a href="/impressum.html" className="hover:text-text">
                    Impressum
                </a>
            </footer>
        </div>
    );
}

export default App;
