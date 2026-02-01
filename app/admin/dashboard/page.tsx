"use client";

import Link from "next/link";
import { dashboardStats, recentReports } from "@/lib/admin-mock";

export default function DashboardPage() {
  const stats = [
    { label: "가입 사용자 수", value: dashboardStats.totalUsers.toLocaleString(), href: "/admin/users" },
    { label: "활성 모임 수", value: dashboardStats.activeEvents.toLocaleString(), href: "/admin/events" },
    { label: "오늘 접속자", value: dashboardStats.todayActiveUsers.toLocaleString() },
    { label: "검토 대기 신고", value: dashboardStats.pendingReports.toString() },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        대시보드
      </h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
          >
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
            {stat.href ? (
              <Link
                href={stat.href}
                className="mt-1 block text-2xl font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
              >
                {stat.value}
              </Link>
            ) : (
              <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                {stat.value}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="border-b border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-900 dark:border-zinc-700 dark:text-zinc-100">
          최근 신고
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                <th className="px-4 py-2 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  유형
                </th>
                <th className="px-4 py-2 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  대상
                </th>
                <th className="px-4 py-2 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  신고일시
                </th>
                <th className="px-4 py-2 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  상태
                </th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-zinc-100 dark:border-zinc-700"
                >
                  <td className="px-4 py-2 text-zinc-900 dark:text-zinc-100">
                    {report.type}
                  </td>
                  <td className="px-4 py-2 text-zinc-900 dark:text-zinc-100">
                    {report.target}
                  </td>
                  <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">
                    {report.reportedAt}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        report.status === "검토중"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
