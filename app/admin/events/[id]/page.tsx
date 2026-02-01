"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { initialEvents } from "@/lib/admin-mock";
import { getEventParticipants, type EventParticipant } from "@/lib/admin-mock";

export default function EventParticipantsPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;

  const event = useMemo(
    () => initialEvents.find((e) => e.id === eventId),
    [eventId]
  );

  const [participants, setParticipants] = useState<EventParticipant[]>(() =>
    getEventParticipants(eventId)
  );

  const handleKick = (participantId: string) => {
    if (typeof window !== "undefined" && window.confirm("해당 참여자를 강제 퇴장 처리하시겠습니까?")) {
      setParticipants((prev) => prev.filter((p) => p.id !== participantId));
    }
  };

  if (!event) {
    return (
      <div className="space-y-6">
        <p className="text-zinc-600 dark:text-zinc-400">모임을 찾을 수 없습니다.</p>
        <Link
          href="/admin/events"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          모임 목록으로
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          ← 목록
        </button>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          참여자 관리: {event.name}
        </h1>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
          개설자: {event.creatorNickname} · 상태: {event.status}
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="border-b border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-900 dark:border-zinc-700 dark:text-zinc-100">
          참여자 목록 ({participants.length}명)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  닉네임
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  참여일
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-400">
                  동작
                </th>
              </tr>
            </thead>
            <tbody>
              {participants.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-zinc-500 dark:text-zinc-400">
                    참여자가 없습니다.
                  </td>
                </tr>
              ) : (
                participants.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-zinc-100 dark:border-zinc-700"
                  >
                    <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                      {p.nickname}
                    </td>
                    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                      {p.joinedAt}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => handleKick(p.id)}
                        className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                      >
                        퇴장
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
