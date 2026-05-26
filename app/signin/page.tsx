import { LoginForm } from "@/components/login-form";

export default function SignInPage({
    searchParams,
}: {
    searchParams: { message?: string };
}) {
    return (
        <div className="flex min-h-[calc(100dvh-72px)] w-full items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-900 p-6 md:p-10">
            <div className="w-full max-w-sm space-y-4">
                {searchParams.message && (
                    <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-sm text-amber-700 dark:text-amber-400 text-center">
                        {searchParams.message}
                    </div>
                )}
                <LoginForm mode="signin" />
            </div>
        </div>
    );
}
