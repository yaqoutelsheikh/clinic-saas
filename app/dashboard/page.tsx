import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default function DashboardPage() {
    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold">لوحة التحكم</h1>
            <Suspense fallback={<p className="my-4 text-sm text-gray-500">جارٍ التحميل...</p>}>
                <SessionInfo />
            </Suspense>
        </main>
    );
}

async function SessionInfo() {
    const session = await auth();
    if (!session?.user) redirect("/login");

    return (
        <>
      <pre className="my-4 rounded bg-gray-100 p-3 text-sm">
        {JSON.stringify(session.user, null, 2)}
      </pre>
            <form
                action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/login" });
                }}
            >
                <button className="rounded border px-3 py-1">تسجيل الخروج</button>
            </form>
        </>
    );
}