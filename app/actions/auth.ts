"use server";

import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { db } from "@/lib/db";
import { loginSchema, registerSchema } from "@/lib/validations/auth";

export type FormState = { error?: string };

function makeSlug(name: string) {
    const base = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return `${base || "clinic"}-${randomBytes(3).toString("hex")}`;
}

export async function registerAction(_: FormState, formData: FormData): Promise<FormState> {
    const parsed = registerSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return { error: "تحقق من البيانات المدخلة (كلمة المرور 8 أحرف على الأقل)" };

    const { clinicName, ownerName, email, password } = parsed.data;

    const exists = await db.user.findUnique({ where: { email } });
    if (exists) return { error: "هذا البريد مسجّل مسبقاً" };

    const passwordHash = await bcrypt.hash(password, 12);
    const trialEnd = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    try {
        await db.$transaction(async (tx) => {
            const clinic = await tx.clinic.create({
                data: { name: clinicName, slug: makeSlug(clinicName) },
            });
            await tx.user.create({
                data: { email, name: ownerName, passwordHash, role: "OWNER", clinicId: clinic.id },
            });
            await tx.subscription.create({
                data: { clinicId: clinic.id, plan: "BASIC", status: "TRIALING", currentPeriodEnd: trialEnd },
            });
        });
    } catch {
        return { error: "تعذّر إنشاء الحساب، حاول مرة أخرى" };
    }

    // خارج try/catch عمداً: signIn يرمي redirect ولا يجب ابتلاعه
    await signIn("credentials", { email, password, redirectTo: "/dashboard" });
    return {};
}

export async function loginAction(_: FormState, formData: FormData): Promise<FormState> {
    const parsed = loginSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return { error: "بيانات غير صالحة" };

    try {
        await signIn("credentials", { ...parsed.data, redirectTo: "/dashboard" });
    } catch (e) {
        if (e instanceof AuthError) return { error: "البريد أو كلمة المرور غير صحيحة" };
        throw e; // يمرّر الـ redirect عند النجاح
    }
    return {};
}