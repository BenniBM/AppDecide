import { useMemo, useState } from "react";
import { questions } from "../data/questions";
import type { StrategyType } from "../types";

export const STRATEGIES: { key: StrategyType; name: string; blurb: string }[] = [
    { key: "native", name: "Native", blurb: "Platform-specific development" },
    { key: "crossPlatform", name: "Cross-Platform", blurb: "Single codebase, multiple platforms" },
    { key: "webApp", name: "Web App", blurb: "Browser-based solution" },
];

export const TIPS: Record<StrategyType, string[]> = {
    native: [
        "Take advantage of native capabilities to deliver the best user experience",
        "Follow platform guidelines to ensure better user satisfaction",
    ],
    crossPlatform: [
        "Ensure consistent UI/UX across all platforms to gain users trust",
        "Test on real devices as emulators miss platform-specific bugs",
    ],
    webApp: [
        "63% browse on mobile so focus on mobile first design",
        "Use Service Workers for offline capabilities",
        "Fast load times can improve retention rates and SEO",
    ],
};

export const THESIS_URL = "Bachelor_Arbeit.pdf";
export const GITHUB_URL = "https://github.com/BenniBM/AppDecide";

/** Fit of a given answer for a strategy: score 0 is a conflict, score 1 a limitation. */
export type Status = "ok" | "warning" | "critical";

const statusOf = (score: number): Status => (score === 0 ? "critical" : score === 1 ? "warning" : "ok");

export function useAdvisor() {
    const [screen, setScreen] = useState<"landing" | "question" | "results">("landing");
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [doubled, setDoubled] = useState<Record<string, boolean>>({});
    const [selected, setSelected] = useState<StrategyType | null>(null);

    const question = questions[index];

    // Each answer scores 0–8 per strategy; double-weighted questions count twice.
    // The result is normalised against the maximum reachable score.
    const scores = useMemo(() => {
        const total = questions.reduce((sum, q) => sum + (doubled[q.id] ? 16 : 8), 0);
        return STRATEGIES.map((s) => {
            const raw = questions.reduce((sum, q) => {
                const opt = answers[q.id];
                if (opt === undefined) return sum;
                return sum + q.options[opt].scores[s.key] * (doubled[q.id] ? 2 : 1);
            }, 0);
            return { ...s, score: Math.round((raw / total) * 100) };
        }).sort((a, b) => b.score - a.score);
    }, [answers, doubled]);

    const active = selected ?? scores[0].key;

    const rows = questions
        .filter((q) => answers[q.id] !== undefined)
        .map((q) => {
            const opt = q.options[answers[q.id]];
            return { question: q, answer: opt.text, doubled: !!doubled[q.id], status: statusOf(opt.scores[active]) };
        });

    const counts = {
        warning: rows.filter((r) => r.status === "warning").length,
        critical: rows.filter((r) => r.status === "critical").length,
    };

    return {
        questions,
        screen,
        index,
        question,
        scores,
        active,
        rows,
        counts,
        isDoubled: !!doubled[question.id],
        start: () => setScreen("question"),
        answer: (option: number) => {
            setAnswers((a) => ({ ...a, [question.id]: option }));
            if (index < questions.length - 1) setIndex((i) => i + 1);
            else setScreen("results");
        },
        back: () => (index > 0 ? setIndex((i) => i - 1) : setScreen("landing")),
        toggleDouble: () => setDoubled((d) => ({ ...d, [question.id]: !d[question.id] })),
        select: (key: StrategyType) => setSelected(key),
        reset: () => {
            setScreen("landing");
            setIndex(0);
            setAnswers({});
            setDoubled({});
            setSelected(null);
        },
    };
}

export type Advisor = ReturnType<typeof useAdvisor>;
