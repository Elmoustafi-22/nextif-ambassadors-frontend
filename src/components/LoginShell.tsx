import type { ReactNode } from "react";

export default function LoginShell({ portal, description, children }: {
  portal: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-dvh bg-slate-100 lg:grid lg:grid-cols-2">
      <aside className="hidden lg:flex min-h-dvh flex-col justify-between bg-[#002d62] px-12 xl:px-20 py-12 text-white">
        <div className="flex items-center gap-3">
          <img src="/nextif-mark.svg" alt="" className="h-11 w-11 rounded-xl" />
          <span className="text-xl font-bold tracking-tight">NextIF</span>
        </div>
        <div className="max-w-lg py-12">
          <p className="mb-4 text-sm font-semibold text-blue-200">{portal} Portal</p>
          <h2 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">Welcome to NextIF</h2>
          <p className="mt-5 text-lg leading-relaxed text-blue-100">{description}</p>
        </div>
        <p className="text-sm text-blue-200">NextIF</p>
      </aside>
      <div className="min-h-dvh flex flex-col items-center justify-center px-4 py-8 sm:px-8">
        <div className="w-full max-w-[460px]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm">
            <img src="/nextif-mark.svg" alt="NextIF" className="mb-6 h-12 w-12 rounded-xl" />
            {children}
          </div>
          <footer className="mt-6 text-center text-sm leading-relaxed text-slate-600">
            &copy; {new Date().getFullYear()} NextIF {portal} Portal. All rights reserved.
          </footer>
        </div>
      </div>
    </main>
  );
}
