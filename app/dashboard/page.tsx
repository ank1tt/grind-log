"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LogForm from '@/components/LogForm';
import { WalkingLoader } from '@/components/ui/walking-loader';
import { EditModal } from '@/components/EditModal';

const Dashboard = () => {
    const [problems, setProblems] = useState<any[]>([]);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [token, setToken] = useState('');
    const [user, setUser] = useState<any>(null);
    const [activeTab, setActiveTab] = useState('view');
    const [editingProblem, setEditingProblem] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        const storedUser = localStorage.getItem('user');

        if (!storedToken) {
            router.push('/signin?message=Please+sign+in+to+continue');
            return;
        }

        setToken(storedToken);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        loadProblems(storedToken);
    }, [router]);

    const loadProblems = async (authToken: string) => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/problems', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`,
                },
            });

            if (!response.ok) throw new Error('Failed to load problems');

            const data = await response.json();
            setProblems(data);
            setError('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load problems');
            setProblems([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        router.push('/');
    };

    const handleProblemAdded = () => {
        loadProblems(token);
        setActiveTab('view');
    };

    const filtered = problems.filter((p) => {
        const q = search.toLowerCase();
        if (!q) return true;
        return (
            p.problem_id?.toLowerCase().includes(q) ||
            p.description?.toLowerCase().includes(q) ||
            p.difficulty?.toLowerCase().includes(q) ||
            p.topics?.some((t: string) => t.toLowerCase().includes(q)) ||
            p.user_problems?.[0]?.user_tags?.some((t: string) => t.toLowerCase().includes(q))
        );
    });

    return (
        <>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 transition-colors">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                            Dashboard
                        </h1>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">
                            Welcome, {user?.email}
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 transition"
                    >
                        Logout
                    </button>
                </div>

                <div className="mb-8 flex items-center gap-4 border-b border-slate-200 dark:border-slate-700">
                    <button
                        onClick={() => setActiveTab('view')}
                        className={`px-4 py-3 font-medium transition ${
                            activeTab === 'view'
                                ? 'border-b-2 border-sky-600 text-sky-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                        }`}
                    >
                        View Problems ({problems.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('add')}
                        className={`px-4 py-3 font-medium transition ${
                            activeTab === 'add'
                                ? 'border-b-2 border-sky-600 text-sky-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                        }`}
                    >
                        Add Problem
                    </button>
                    <button
                        onClick={() => loadProblems(token)}
                        disabled={isLoading}
                        className="ml-auto mb-1 flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition disabled:opacity-50"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={isLoading ? "animate-spin" : ""}
                        >
                            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                            <path d="M21 3v5h-5" />
                        </svg>
                        Refresh
                    </button>
                </div>

                {activeTab === 'add' && (
                    <div className="mb-8">
                        <LogForm onProblemAdded={handleProblemAdded} />
                    </div>
                )}

                {activeTab === 'view' && (
                    <div>
                        {!isLoading && !error && (
                            <div className="mb-6 flex items-center gap-3">
                                <div className="relative flex-1 max-w-md">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                                    </svg>
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search by ID, topic, difficulty..."
                                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 transition"
                                    />
                                    {search && (
                                        <button
                                            onClick={() => setSearch('')}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                                        </button>
                                    )}
                                </div>
                                <span className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                    {search ? `${filtered.length} of ${problems.length}` : `${problems.length} problems`}
                                </span>
                            </div>
                        )}
                        {isLoading ? (
                            <WalkingLoader label="Fetching your problems..." />
                        ) : error ? (
                            <div className="rounded-2xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-8 text-center">
                                <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                            </div>
                        ) : problems.length === 0 ? (
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-8 text-center">
                                <p className="text-slate-600 dark:text-slate-400">No problems yet. Add one to get started!</p>
                            </div>
                        ) : filtered.length === 0 ? (
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-8 text-center">
                                <p className="text-slate-600 dark:text-slate-400">No problems match <span className="font-semibold">"{search}"</span></p>
                            </div>
                        ) : (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {filtered.map((problem) => (
                                    <div
                                        key={problem.id}
                                        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm hover:shadow-md transition"
                                    >
                                        <div className="mb-4">
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                                                    {problem.problem_id}
                                                </h3>
                                                <div className="flex items-center gap-1.5 shrink-0">
                                                    {problem.url && (
                                                        <a
                                                            href={problem.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-600 transition"
                                                        >
                                                            Open ↗
                                                        </a>
                                                    )}
                                                    <button
                                                        onClick={() => setEditingProblem(problem)}
                                                        className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition"
                                                        title="Edit problem"
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z"/>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                            <p className="mt-1 inline-block rounded-full bg-sky-100 dark:bg-sky-900/50 px-3 py-1 text-xs font-medium text-sky-700 dark:text-sky-300">
                                                {problem.difficulty}
                                            </p>
                                        </div>

                                        <p className="mb-4 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                                            {problem.description}
                                        </p>

                                        {problem.topics && problem.topics.length > 0 && (
                                            <div className="mb-4">
                                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                                                    Problem Topics:
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {problem.topics.map((topic: string, idx: number) => (
                                                        <span
                                                            key={idx}
                                                            className="rounded-full bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs text-slate-700 dark:text-slate-300"
                                                        >
                                                            {topic}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {problem.user_problems && problem.user_problems.length > 0 && (
                                            <div>
                                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                                                    Your Tags:
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {problem.user_problems[0].user_tags?.map((tag: string, idx: number) => (
                                                        <span
                                                            key={idx}
                                                            className="rounded-full bg-emerald-100 dark:bg-emerald-900/50 px-2 py-1 text-xs text-emerald-700 dark:text-emerald-300"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>

        {editingProblem && (
            <EditModal
                problem={editingProblem}
                token={token}
                onClose={() => setEditingProblem(null)}
                onSaved={() => loadProblems(token)}
            />
        )}
        </>
    );
};

export default Dashboard;
