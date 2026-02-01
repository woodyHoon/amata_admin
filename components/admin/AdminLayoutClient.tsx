"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

const SESSION_KEY = "amata_admin_session";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const session = sessionStorage.getItem(SESSION_KEY);
    const isLoginPage = pathname === "/admin" || pathname === "/admin/";
    if (!isLoginPage && !session) {
      router.replace("/admin");
    }
  }, [mounted, pathname, router]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-zinc-900">
        <span className="text-zinc-500">로딩 중...</span>
      </div>
    );
  }

  const isLoginPage = pathname === "/admin" || pathname === "/admin/";
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-zinc-100 dark:bg-zinc-900">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  );
}
