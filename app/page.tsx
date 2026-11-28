import Link from "next/link";

export default function Home() {
  return (
      <main className="mx-auto max-w-sm p-6">
        <h1 className="mb-4 text-2xl font-bold">Clinic SaaS</h1>
        <div className="flex gap-3">
          <Link href="/login" className="underline">تسجيل الدخول</Link>
          <Link href="/register" className="underline">إنشاء عيادة</Link>
        </div>
      </main>
  );
}