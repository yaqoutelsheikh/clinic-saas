"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type FormState } from "@/app/actions/auth";

export default function LoginPage() {
    const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});

    return (
        <main className="mx-auto max-w-sm p-6">
            <h1 className="mb-4 text-2xl font-bold">تسجيل الدخول</h1>
            <form action={action} className="flex flex-col gap-3">
                <input name="email" type="email" placeholder="البريد الإلكتروني" required className="rounded border p-2" />
                <input name="password" type="password" placeholder="كلمة المرور" required className="rounded border p-2" />
                {state.error && <p className="text-sm text-red-600">{state.error}</p>}
                <button disabled={pending} className="rounded bg-black p-2 text-white disabled:opacity-50">
                    {pending ? "جارٍ الدخول..." : "دخول"}
                </button>
            </form>
            <p className="mt-4 text-sm">
                ليس لديك حساب؟ <Link href="/register" className="underline">أنشئ عيادتك</Link>
            </p>
        </main>
    );
}