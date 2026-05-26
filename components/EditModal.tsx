"use client";

import { useEffect, useState } from "react";

type Problem = {
    id: string;
    problem_id: string;
    description: string;
    difficulty: string;
    url?: string;
    topics?: string[];
    user_problems?: { user_tags?: string[] }[];
};

type Props = {
    problem: Problem;
    token: string;
    onClose: () => void;
    onSaved: () => void;
};

const inputClass =
    "w-full rounded-2xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 transition";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

export function EditModal({ problem, token, onClose, onSaved }: Props) {
    const [problemId, setProblemId] = useState(problem.problem_id);
    const [description, setDescription] = useState(problem.description ?? "");
    const [difficulty, setDifficulty] = useState(problem.difficulty ?? "Medium");
    const [url, setUrl] = useState(problem.url ?? "");
    const [topics, setTopics] = useState((problem.topics ?? []).join(", "));
    const [userTags, setUserTags] = useState(
        (problem.user_problems?.[0]?.user_tags ?? []).join(", ")
    );
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onClose]);

    const handleSave = async () => {
        if (!problemId || !description) {
            setError("Problem ID and description are required.");
            return;
        }
        setIsSaving(true);
        setError("");
        try {
            const res = await fetch(`/api/problems/${problem.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    problemId,
                    description,
                    difficulty,
                    url,
                    topics: topics.split(",").map((t) => t.trim()).filter(Boolean),
                    userTags: userTags.split(",").map((t) => t.trim()).filter(Boolean),
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to save");
            }

            onSaved();
            onClose();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Panel */}
            <div className="relative z-10 w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl">
                <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-700">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Edit Problem</h2>
                    <button
                        onClick={onClose}
                        className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Problem ID</label>
                            <input
                                type="text"
                                value={problemId}
                                onChange={(e) => setProblemId(e.target.value)}
                                className={inputClass}
                                placeholder="e.g. LC-123"
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Difficulty</label>
                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                                className={inputClass}
                            >
                                <option>Easy</option>
                                <option>Medium</option>
                                <option>Hard</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className={`${inputClass} min-h-[90px] resize-none`}
                            placeholder="Describe the problem..."
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Problem URL</label>
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className={inputClass}
                            placeholder="https://leetcode.com/problems/..."
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Problem Topics</label>
                        <input
                            type="text"
                            value={topics}
                            onChange={(e) => setTopics(e.target.value)}
                            className={inputClass}
                            placeholder="arrays, binary-search, greedy"
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Your Personal Tags</label>
                        <input
                            type="text"
                            value={userTags}
                            onChange={(e) => setUserTags(e.target.value)}
                            className={inputClass}
                            placeholder="practice, revision, needs-optimization"
                        />
                    </div>

                    {error && (
                        <p className="rounded-2xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-400">
                            {error}
                        </p>
                    )}
                </div>

                <div className="flex gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-700">
                    <button
                        onClick={onClose}
                        className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex-1 rounded-2xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition disabled:opacity-50"
                    >
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    );
}
