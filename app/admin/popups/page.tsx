"use client";

import { useState } from "react";
import type { Popup, PopupPosition } from "@/lib/admin-mock";
import { initialPopups } from "@/lib/admin-mock";

export default function PopupsPage() {
  const [popups, setPopups] = useState<Popup[]>(initialPopups);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    position: "진입 전" as PopupPosition,
    title: "",
    startDate: "",
    endDate: "",
    enabled: true,
    link: "",
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({
      position: "진입 전",
      title: "",
      startDate: new Date().toISOString().slice(0, 10),
      endDate: "",
      enabled: true,
      link: "",
    });
    setShowModal(true);
  };

  const openEdit = (p: Popup) => {
    setEditingId(p.id);
    setForm({
      position: p.position,
      title: p.title,
      startDate: p.startDate,
      endDate: p.endDate,
      enabled: p.enabled,
      link: p.link ?? "",
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingId) {
      setPopups((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                position: form.position,
                title: form.title,
                startDate: form.startDate,
                endDate: form.endDate,
                enabled: form.enabled,
                link: form.link || undefined,
              }
            : p
        )
      );
    } else {
      const newPopup: Popup = {
        id: `p${Date.now()}`,
        position: form.position,
        title: form.title,
        startDate: form.startDate,
        endDate: form.endDate,
        enabled: form.enabled,
        link: form.link || undefined,
      };
      setPopups((prev) => [...prev, newPopup]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (typeof window !== "undefined" && window.confirm("이 팝업을 삭제하시겠습니까?")) {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          팝업 관리
        </h1>
        <button
          type="button"
          onClick={openAdd}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          등록
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  노출 위치
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  제목
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  노출 기간
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  사용 여부
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  동작
                </th>
              </tr>
            </thead>
            <tbody>
              {popups.map((popup) => (
                <tr
                  key={popup.id}
                  className="border-b border-zinc-100 dark:border-zinc-700"
                >
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                    {popup.position}
                  </td>
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                    {popup.title}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {popup.startDate} ~ {popup.endDate}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        popup.enabled
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-400"
                      }`}
                    >
                      {popup.enabled ? "사용" : "미사용"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(popup)}
                        className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                      >
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(popup.id)}
                        className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                      >
                        삭제
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-zinc-800">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {editingId ? "팝업 수정" : "팝업 등록"}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  노출 위치
                </label>
                <select
                  value={form.position}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, position: e.target.value as PopupPosition }))
                  }
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                >
                  <option value="진입 전">홈 진입 전 (업데이트 안내)</option>
                  <option value="진입 후">홈 진입 후 (공지/광고)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  제목
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  placeholder="팝업 제목"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    시작일
                  </label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                    className="w-full rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    종료일
                  </label>
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                    className="w-full rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  링크 (선택)
                </label>
                <input
                  type="text"
                  value={form.link}
                  onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  placeholder="https://"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="enabled"
                  checked={form.enabled}
                  onChange={(e) => setForm((f) => ({ ...f, enabled: e.target.checked }))}
                  className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-600"
                />
                <label htmlFor="enabled" className="text-sm text-zinc-700 dark:text-zinc-300">
                  사용
                </label>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                저장
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
