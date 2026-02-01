"use client";

import { useState } from "react";
import type { User, UserStatus, SanctionType } from "@/lib/admin-mock";
import { initialUsers } from "@/lib/admin-mock";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [detailUserId, setDetailUserId] = useState<string | null>(null);
  const [withdrawConfirmId, setWithdrawConfirmId] = useState<string | null>(null);

  const setUserStatus = (id: string, status: UserStatus) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
  };

  const handleForceWithdraw = (id: string) => {
    setUserStatus(id, "탈퇴");
    setWithdrawConfirmId(null);
  };

  const setUserSanction = (id: string, sanction: SanctionType) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, sanction } : u)));
  };

  const detailUser = detailUserId ? users.find((u) => u.id === detailUserId) : null;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        사용자 관리
      </h1>

      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  닉네임
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  가입일
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  마지막 접속일
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  상태
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  신고 누적
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  제재
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  동작
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-zinc-100 dark:border-zinc-700"
                >
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                    {user.nickname}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {user.joinedAt}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {user.lastLoginAt}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={user.status}
                      onChange={(e) =>
                        setUserStatus(user.id, e.target.value as UserStatus)
                      }
                      className={`rounded border px-2 py-0.5 text-xs font-medium ${
                        user.status === "정상"
                          ? "border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400"
                          : user.status === "이용제한"
                            ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400"
                            : "border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-400"
                      }`}
                    >
                      <option value="정상">정상</option>
                      <option value="이용제한">이용제한</option>
                      <option value="탈퇴">탈퇴</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                    {user.reportCount}회
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        user.sanction === "영구정지"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          : user.sanction === "임시정지"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                            : "bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-400"
                      }`}
                    >
                      {user.sanction}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setDetailUserId(user.id)}
                        className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                      >
                        상세
                      </button>
                      {user.status !== "탈퇴" && (
                        <button
                          type="button"
                          onClick={() => setWithdrawConfirmId(user.id)}
                          className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                        >
                          강제 탈퇴
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 상세 사이드 패널 */}
      {detailUser && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md border-l border-zinc-200 bg-white shadow-xl dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                사용자 상세
              </h2>
              <button
                type="button"
                onClick={() => setDetailUserId(null)}
                className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
                aria-label="닫기"
              >
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  닉네임
                </p>
                <p className="text-zinc-900 dark:text-zinc-100">{detailUser.nickname}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  이메일
                </p>
                <p className="text-zinc-900 dark:text-zinc-100">{detailUser.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  가입일
                </p>
                <p className="text-zinc-900 dark:text-zinc-100">{detailUser.joinedAt}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  마지막 접속일
                </p>
                <p className="text-zinc-900 dark:text-zinc-100">
                  {detailUser.lastLoginAt}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  신고 누적 횟수
                </p>
                <p className="text-zinc-900 dark:text-zinc-100">
                  {detailUser.reportCount}회
                </p>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  제재 관리
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setUserSanction(detailUser.id, "임시정지")}
                    className="rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-400 dark:hover:bg-amber-900/30"
                  >
                    임시정지
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserSanction(detailUser.id, "영구정지")}
                    className="rounded-md border border-red-300 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-red-100 dark:border-red-700 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                  >
                    영구정지
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserSanction(detailUser.id, "없음")}
                    className="rounded-md border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
                  >
                    해제
                  </button>
                </div>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                  현재: {detailUser.sanction} (데모: 클릭 시 목록에 반영)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 강제 탈퇴 확인 모달 */}
      {withdrawConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-lg bg-white p-6 dark:bg-zinc-800">
            <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              강제 탈퇴 처리
            </h2>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              해당 사용자를 강제 탈퇴 처리하시겠습니까?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setWithdrawConfirmId(null)}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => handleForceWithdraw(withdrawConfirmId)}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                탈퇴 처리
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
