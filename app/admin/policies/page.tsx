"use client";

import { useState } from "react";
import { defaultTerms, defaultPrivacy } from "@/lib/admin-mock";

type TabId = "terms" | "privacy";

export default function PoliciesPage() {
  const [activeTab, setActiveTab] = useState<TabId>("terms");
  const [terms, setTerms] = useState(defaultTerms);
  const [privacy, setPrivacy] = useState(defaultPrivacy);
  const [toast, setToast] = useState(false);

  const handleSave = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: "terms", label: "이용약관" },
    { id: "privacy", label: "개인정보처리방침" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          정책 관리
        </h1>
        <button
          type="button"
          onClick={handleSave}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          저장
        </button>
      </div>

      <div className="flex gap-1 border-b border-zinc-200 dark:border-zinc-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100"
                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        {activeTab === "terms" && (
          <>
            <h2 className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              이용약관 본문
            </h2>
            <textarea
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              rows={16}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 font-mono text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            />
          </>
        )}
        {activeTab === "privacy" && (
          <>
            <h2 className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              개인정보처리방침 본문
            </h2>
            <textarea
              value={privacy}
              onChange={(e) => setPrivacy(e.target.value)}
              rows={16}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 font-mono text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            />
          </>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900">
          저장되었습니다 (데모)
        </div>
      )}
    </div>
  );
}
