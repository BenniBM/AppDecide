import { useEffect } from "react";
import type { Advisor } from "../hooks/useAdvisor";

const LETTERS = "abcdefgh";

const label = (id: string) => id.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export function QuestionScreen({ advisor }: { advisor: Advisor }) {
    const { questions, question, index } = advisor;

    // Keyboard: 1–n answers the question, W toggles double weight
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            const n = Number(e.key);
            if (n >= 1 && n <= question.options.length) advisor.answer(n - 1);
            else if (e.key.toLowerCase() === "w") advisor.toggleDouble();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [advisor, question]);

    return (
        <section className="pt-16 grid md:grid-cols-[200px_1fr] gap-14">
            <aside className="hidden md:block">
                <p className="eyebrow mb-4">Criteria</p>
                <ol className="border-t border-text">
                    {questions.map((q, i) => {
                        const current = i === index;
                        const done = i < index;
                        return (
                            <li
                                key={q.id}
                                aria-current={current ? "step" : undefined}
                                className={`flex gap-3 py-2 text-[13px] border-b border-rule ${
                                    current ? "text-ink font-semibold" : done ? "text-text-muted" : "text-text-ghost"
                                }`}>
                                <span className="tabular-nums w-5 text-text-faint font-normal">{i + 1}.</span>
                                <span className="flex-1">{label(q.id)}</span>
                                {done && <span className="text-text-faint font-normal">✓</span>}
                            </li>
                        );
                    })}
                </ol>
            </aside>

            <div className="max-w-[640px]">
                <div className="flex items-center justify-between text-[13px] text-text-faint mb-3">
                    <button onClick={advisor.back} className="hover:text-text">
                        ← Back
                    </button>
                    <span className="tabular-nums">
                        Question {index + 1} of {questions.length}
                    </span>
                </div>
                <div className="h-px bg-rule mb-12 relative">
                    <div className="absolute left-0 -top-px h-[2px] bg-ink transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
                </div>

                <h2 className="font-serif text-[26px] md:text-[30px] leading-snug text-ink mb-9">{question.text}</h2>

                <div className="space-y-2">
                    {question.options.map((option, i) => (
                        <button
                            key={i}
                            onClick={() => advisor.answer(i)}
                            className="w-full flex items-center gap-4 text-left py-4 px-4 rounded-sm border border-rule bg-[#fdfcfa] hover:bg-white hover:border-ink transition-colors group">
                            <span className="w-6 font-serif italic text-[15px] text-text-faint group-hover:text-ink">({LETTERS[i]})</span>
                            <span className="flex-1 text-[16px]">{option.text}</span>
                            <kbd className="hidden md:grid w-6 h-6 place-items-center border border-rule rounded-sm text-[11px] text-bar font-sans tabular-nums">
                                {i + 1}
                            </kbd>
                        </button>
                    ))}
                </div>

                <div className="mt-10 pt-6 border-t border-rule flex items-center justify-between gap-6">
                    <div>
                        <div className="text-[14px] font-medium">Double weight</div>
                        <div className="font-serif text-[13px] text-text-muted">Weight this criterion double (×2) in the evaluation.</div>
                    </div>
                    <button
                        onClick={advisor.toggleDouble}
                        role="switch"
                        aria-checked={advisor.isDoubled}
                        aria-label="Double weight"
                        className={`w-10 h-[22px] rounded-full p-[3px] border transition-colors shrink-0 ${
                            advisor.isDoubled ? "bg-ink border-ink" : "bg-[#efece6] border-rule-strong"
                        }`}>
                        <span className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${advisor.isDoubled ? "translate-x-[18px]" : ""}`} />
                    </button>
                </div>
                <p className="hidden md:block mt-6 text-[12px] text-bar">
                    Keyboard: 1–{question.options.length} to answer · W to toggle weight
                </p>
            </div>
        </section>
    );
}
