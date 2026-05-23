'use client';

import { useState, use, type FormEvent } from 'react';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'https://api.glit.in';

export default function Activate({
    searchParams,
}: {
    searchParams: Promise<{ success?: string }>;
}) {
    const params = use(searchParams);

    if (params.success === 'true') {
        return <SuccessView />;
    }

    return <EnterCodeView />;
}

function SuccessView() {
    return (
        <main className="flex flex-1 items-center justify-center px-6">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700 dark:bg-green-900/40 dark:text-green-300">
                    ✓
                </div>
                <h1 className="mb-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                    You&rsquo;re connected
                </h1>
                <p className="text-zinc-600 dark:text-zinc-400">
                    Go back to your terminal &mdash; Glitool is signing you in.
                </p>
                <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-500">
                    You can close this tab.
                </p>
            </div>
        </main>
    );
}

function EnterCodeView() {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        const normalized = code.trim().toUpperCase();
        if (!/^[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(normalized)) {
            setError('Code should look like ABC-123.');
            return;
        }
        setSubmitting(true);
        window.location.href =
            `${BACKEND_URL}/auth/github?user_code=${encodeURIComponent(normalized)}`;
    }

    return (
        <main className="flex flex-1 items-center justify-center px-6 py-16">
            <div className="w-full max-w-md">
                <h1 className="mb-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                    Activate Glitool
                </h1>
                <p className="mb-8 text-zinc-600 dark:text-zinc-400">
                    Enter the code shown in your terminal, then sign in with GitHub.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => {
                            setCode(e.target.value);
                            if (error) setError('');
                        }}
                        placeholder="ABC-123"
                        autoFocus
                        autoComplete="off"
                        spellCheck={false}
                        maxLength={7}
                        aria-label="Activation code"
                        aria-invalid={error ? true : undefined}
                        className="w-full rounded-md border border-zinc-300 bg-white px-4 py-3 text-center text-lg uppercase tracking-[0.3em] text-zinc-900 outline-none transition focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-100"
                    />

                    {error && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-md bg-zinc-900 py-3 font-medium text-white transition hover:bg-zinc-700 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                    >
                        {submitting ? 'Redirecting…' : 'Continue with GitHub'}
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-500">
                    The code expires 5 minutes after it&rsquo;s shown.
                </p>
            </div>
        </main>
    );
}
