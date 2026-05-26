import React, { useState, useEffect } from 'react';

const LogForm = ({ onProblemAdded }: { onProblemAdded?: () => void }) => {
    const [problemId, setProblemId] = useState('');
    const [description, setDescription] = useState('');
    const [difficulty, setDifficulty] = useState('Medium');
    const [url, setUrl] = useState('');
    const [topics, setTopics] = useState('');
    const [userTags, setUserTags] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [token, setToken] = useState('');

    useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        if (storedToken) setToken(storedToken);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!problemId || !description) {
            setError('Please fill in all fields.');
            setSuccess('');
            return;
        }
        if (!token) {
            setError('Please login first');
            return;
        }

        setIsLoading(true);
        setError('');
        setSuccess('');

        try {
            const topicArray = topics.split(',').map(t => t.trim()).filter(Boolean);
            const userTagArray = userTags.split(',').map(t => t.trim()).filter(Boolean);

            const response = await fetch('/api/problems', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ problemId, description, difficulty, url, topics: topicArray, userTags: userTagArray }),
            });

            if (!response.ok) throw new Error('Failed to add problem');

            setProblemId('');
            setDescription('');
            setUrl('');
            setTopics('');
            setUserTags('');
            setSuccess('Problem added successfully.');

            if (onProblemAdded) setTimeout(onProblemAdded, 1000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass = "mt-2 w-full rounded-2xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900";
    const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

    return (
        <div className="max-w-2xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden">
                <div className="p-8 sm:p-10">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
                            Daily grind
                        </p>
                        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                            Add a problem
                        </h1>
                        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                            Track problems with shared difficulty/topics and your personal tags.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="problemId" className={labelClass}>Problem ID</label>
                                <input
                                    type="text"
                                    id="problemId"
                                    value={problemId}
                                    onChange={(e) => setProblemId(e.target.value)}
                                    className={inputClass}
                                    placeholder="e.g. LC-123"
                                />
                            </div>
                            <div>
                                <label htmlFor="difficulty" className={labelClass}>Difficulty</label>
                                <select
                                    id="difficulty"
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
                            <label htmlFor="description" className={labelClass}>Description</label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className={`${inputClass} min-h-[100px]`}
                                placeholder="Describe the problem..."
                            />
                        </div>

                        <div>
                            <label htmlFor="url" className={labelClass}>Problem URL</label>
                            <input
                                type="url"
                                id="url"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className={inputClass}
                                placeholder="e.g. https://leetcode.com/problems/two-sum/"
                            />
                        </div>

                        <div>
                            <label htmlFor="topics" className={labelClass}>Problem Topics (shared with all users)</label>
                            <input
                                type="text"
                                id="topics"
                                value={topics}
                                onChange={(e) => setTopics(e.target.value)}
                                className={inputClass}
                                placeholder="e.g. arrays, binary-search, greedy"
                            />
                        </div>

                        <div>
                            <label htmlFor="userTags" className={labelClass}>Your Personal Tags (only for you)</label>
                            <input
                                type="text"
                                id="userTags"
                                value={userTags}
                                onChange={(e) => setUserTags(e.target.value)}
                                className={inputClass}
                                placeholder="e.g. practice, revision, needs-optimization"
                            />
                        </div>

                        {isLoading && (
                            <p className="rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 px-4 py-3 text-sm text-sky-700 dark:text-sky-400">
                                Adding problem...
                            </p>
                        )}
                        {error && (
                            <p className="rounded-2xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-400">
                                {error}
                            </p>
                        )}
                        {success && (
                            <p className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400">
                                {success}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition ${
                                isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-sky-600 hover:bg-sky-700'
                            }`}
                        >
                            {isLoading ? 'Adding...' : 'Add Problem'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LogForm;
