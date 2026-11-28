"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction, type FormState } from "@/app/actions/auth";

export default function RegisterPage() {
    const [state, action, pending] = useActionState<FormState, FormData>(registerAction, {});

    return (
        <main className="mx-auto max-w-sm p-6">
            <h1 className="mb-4 text-2xl font-bold">إنشاء حساب عيادة</h1>
            <form action={action} className="flex flex-col gap-3">
                <input name="clinicName" placeholder="اسم العيادة" required className="rounded border p-2" />
                <input name="ownerName" placeholder="اسمك" required className="rounded border p-2" />
                <input name="email" type="email" placeholder="البريد الإلكتروني" required className="rounded border p-2" />
                <input name="password" type="password" placeholder="كلمة المرور" minLength={8} required className="rounded border p-2" />
                {state.error && <p className="text-sm text-red-600">{state.error}</p>}
                <button disabled={pending} className="rounded bg-black p-2 text-white disabled:opacity-50">
                    {pending ? "جارٍ الإنشاء..." : "إنشاء الحساب"}
                </button>
            </form>
            <p className="mt-4 text-sm">
                لديك حساب؟ <Link href="/login" className="underline">تسجيل الدخول</Link>
            </p>
        </main>
    );
}