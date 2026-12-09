import { STRATEGIES, THESIS_URL, type Advisor } from "../hooks/useAdvisor";

export function Landing({ advisor, onInstall }: { advisor: Advisor; onInstall?: () => void }) {
    return (
        <section className="pt-20">
            <p className="eyebrow mb-5">Decision support tool · Bachelor thesis</p>
            <h1 className="font-serif text-[36px] md:text-[44px] leading-[1.1] font-semibold text-ink mb-6">Mobile Development Advisor</h1>
            <p className="font-serif text-[19px] leading-relaxed text-text-body mb-10">
                Answer a few questions about your mobile app requirements, and we'll help you determine the best development strategy between the
                available options based on the research and findings from my bachelor thesis.
            </p>
            <div className="flex flex-wrap gap-3 mb-16">
                <button onClick={advisor.start} className="btn-primary">
                    Start assessment
                </button>
                <a href={THESIS_URL} target="_blank" rel="noreferrer" className="btn-secondary">
                    Read the thesis
                </a>
                {onInstall && (
                    <button onClick={onInstall} className="btn-secondary">
                        Install app
                    </button>
                )}
            </div>

            <h2 className="eyebrow mb-3">Strategies compared</h2>
            <table className="w-full text-left border-t border-text">
                <tbody>
                    {STRATEGIES.map((s, i) => (
                        <tr key={s.key} className="border-b border-rule">
                            <td className="py-3 w-10 text-text-faint text-[13px] tabular-nums">{i + 1}.</td>
                            <td className="py-3 font-serif text-[17px] font-semibold">{s.name}</td>
                            <td className="py-3 text-[14px] text-text-muted text-right">{s.blurb}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
