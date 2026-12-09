import { useState } from "react";
import { TIPS, type Advisor, type Status } from "../hooks/useAdvisor";

const STATUS_BORDER: Record<Status, string> = {
    ok: "border-l-transparent",
    warning: "border-l-warning",
    critical: "border-l-critical",
};

export function Results({ advisor }: { advisor: Advisor }) {
    const [open, setOpen] = useState<string | null>(null);
    const { scores, active, rows, counts } = advisor;
    const best = scores[0];
    const selected = scores.find((s) => s.key === active)!;

    return (
        <section className="pt-16">
            <p className="eyebrow mb-4">Result</p>
            <h1 className="font-serif text-[30px] md:text-[38px] leading-tight font-semibold text-ink mb-4">
                {best.name} is the best fit for your requirements.
            </h1>
            <p className="font-serif text-[17px] text-text-body mb-12">Scores reflect the weighted match of your {rows.length} answers with each strategy.</p>

            <p className="text-[13px] mb-2">
                <span className="font-semibold">Table 1.</span> Recommended development strategies
            </p>
            <table className="w-full text-left border-y-2 border-text mb-14 text-[15px]">
                <thead>
                    <tr className="border-b border-text text-[13px] text-text-muted">
                        <th className="py-2 pl-2 font-medium">Strategy</th>
                        <th className="py-2 font-medium w-1/2">Match</th>
                        <th className="py-2 pr-2 font-medium text-right">Score</th>
                    </tr>
                </thead>
                <tbody>
                    {scores.map((s) => {
                        const isActive = s.key === active;
                        return (
                            <tr
                                key={s.key}
                                onClick={() => advisor.select(s.key)}
                                aria-selected={isActive}
                                className={`cursor-pointer border-b border-rule last:border-0 ${isActive ? "bg-white" : "hover:bg-white/60"}`}>
                                <td className={`py-3 pl-2 font-serif ${isActive ? "font-semibold" : ""}`}>{s.name}</td>
                                <td className="py-3 pr-6">
                                    <div className="h-[6px] bg-track">
                                        <div className={`h-full ${isActive ? "bg-ink" : "bg-bar"}`} style={{ width: `${s.score}%` }} />
                                    </div>
                                </td>
                                <td className="py-3 pr-2 text-right tabular-nums font-semibold">{s.score}%</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <h2 className="font-serif text-[24px] font-semibold text-ink mb-4">Recommendations for {selected.name}</h2>
            <ul className="font-serif mb-14 space-y-2 text-[17px] text-text-body list-disc pl-5 marker:text-bar">
                {TIPS[active].map((tip) => (
                    <li key={tip}>{tip}</li>
                ))}
            </ul>

            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h2 className="font-serif text-[24px] font-semibold text-ink">Criteria</h2>
                <p className="text-[13px] text-text-muted">
                    <span className="text-warning">■</span> {counts.warning} limitation{counts.warning !== 1 && "s"}
                    <span className="ml-4 text-critical">■</span> {counts.critical} conflict{counts.critical !== 1 && "s"}
                </p>
            </div>
            <ol className="border-t border-text">
                {rows.map((row, i) => {
                    const isOpen = open === row.question.id;
                    const sources = row.question.sources ?? [];
                    return (
                        <li key={row.question.id} className={`border-b border-rule border-l-[3px] ${STATUS_BORDER[row.status]}`}>
                            <button
                                onClick={() => setOpen(isOpen ? null : row.question.id)}
                                aria-expanded={isOpen}
                                className="w-full text-left flex gap-4 py-4 px-3 hover:bg-white">
                                <span className="text-[13px] text-text-faint tabular-nums pt-1">{i + 1}.</span>
                                <span className="flex-1">
                                    <span className="block font-serif text-[16px]">{row.question.text}</span>
                                    <span className="block text-[13px] text-text-muted mt-1">
                                        Answer: {row.answer}
                                        {row.doubled && " · weighted ×2"}
                                    </span>
                                </span>
                                <span className="text-text-faint">{isOpen ? "−" : "+"}</span>
                            </button>
                            {isOpen && (
                                <div className="pl-12 pr-4 pb-5 font-serif text-[15px] leading-relaxed text-text-body">
                                    <p className="mb-3">
                                        {row.question.explanation}
                                        {sources.length > 0 && (
                                            <sup className="text-[11px] ml-0.5 text-ink">[{sources.map((_, j) => j + 1).join(", ")}]</sup>
                                        )}
                                    </p>
                                    <ol className="font-sans text-[13px] text-text-muted space-y-1">
                                        {sources.map((source, j) => (
                                            <li key={source.url}>
                                                [{j + 1}]{" "}
                                                <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-text">
                                                    {source.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>

            <button onClick={advisor.reset} className="btn-secondary mt-12">
                Start over
            </button>
        </section>
    );
}
