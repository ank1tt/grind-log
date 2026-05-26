import { LoginForm } from "@/components/login-form";

export default function SignUpPage() {
    return (
        <div className="flex min-h-[calc(100dvh-72px)] w-full items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-900 p-6 md:p-10">
            <div className="w-full max-w-sm">
                <LoginForm mode="signup" />
            </div>
        </div>
    );
}
