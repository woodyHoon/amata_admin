// 아마타 어드민 데모용 Mock 데이터

export type AdminRole = "슈퍼어드민" | "운영어드민";
export type AdminStatus = "활성" | "비활성";

export interface AdminAccount {
  id: string;
  loginId: string;
  name: string;
  role: AdminRole;
  createdAt: string;
  status: AdminStatus;
}

export const initialAdminAccounts: AdminAccount[] = [
  { id: "1", loginId: "admin@amata.kr", name: "시스템 관리자", role: "슈퍼어드민", createdAt: "2024-01-15", status: "활성" },
  { id: "2", loginId: "ops1@amata.kr", name: "운영팀 김철수", role: "운영어드민", createdAt: "2024-03-01", status: "활성" },
  { id: "3", loginId: "ops2@amata.kr", name: "운영팀 이영희", role: "운영어드민", createdAt: "2024-05-10", status: "비활성" },
];

export type UserStatus = "정상" | "이용제한" | "탈퇴";
export type SanctionType = "없음" | "임시정지" | "영구정지";

export interface User {
  id: string;
  nickname: string;
  email: string;
  joinedAt: string;
  lastLoginAt: string;
  status: UserStatus;
  reportCount: number;
  sanction: SanctionType;
}

export const initialUsers: User[] = [
  { id: "u1", nickname: "모임왕", email: "user1@example.com", joinedAt: "2024-06-01", lastLoginAt: "2025-01-30", status: "정상", reportCount: 0, sanction: "없음" },
  { id: "u2", nickname: "친구만들기", email: "user2@example.com", joinedAt: "2024-07-15", lastLoginAt: "2025-01-29", status: "이용제한", reportCount: 3, sanction: "임시정지" },
  { id: "u3", nickname: "산책좋아요", email: "user3@example.com", joinedAt: "2024-08-20", lastLoginAt: "2025-01-28", status: "정상", reportCount: 1, sanction: "없음" },
  { id: "u4", nickname: "탈퇴유저", email: "user4@example.com", joinedAt: "2024-05-01", lastLoginAt: "2024-12-01", status: "탈퇴", reportCount: 5, sanction: "영구정지" },
];

export type PopupPosition = "진입 전" | "진입 후";

export interface Popup {
  id: string;
  position: PopupPosition;
  title: string;
  startDate: string;
  endDate: string;
  enabled: boolean;
  link?: string;
}

export const initialPopups: Popup[] = [
  { id: "p1", position: "진입 전", title: "v1.2.0 업데이트 안내", startDate: "2025-01-20", endDate: "2025-02-28", enabled: true },
  { id: "p2", position: "진입 후", title: "설날 이벤트 공지", startDate: "2025-01-25", endDate: "2025-02-15", enabled: true },
  { id: "p3", position: "진입 후", title: "신규 기능 소개", startDate: "2025-01-01", endDate: "2025-01-31", enabled: false },
];

export type EventStatus = "활성" | "비활성" | "삭제";

export interface Event {
  id: string;
  name: string;
  creatorNickname: string;
  creatorId: string;
  createdAt: string;
  status: EventStatus;
  participantCount: number;
}

export const initialEvents: Event[] = [
  { id: "e1", name: "주말 등산 모임", creatorNickname: "모임왕", creatorId: "u1", createdAt: "2025-01-25", status: "활성", participantCount: 8 },
  { id: "e2", name: "카페에서 공부해요", creatorNickname: "친구만들기", creatorId: "u2", createdAt: "2025-01-20", status: "비활성", participantCount: 5 },
  { id: "e3", name: "저녁 러닝", creatorNickname: "산책좋아요", creatorId: "u3", createdAt: "2025-01-28", status: "활성", participantCount: 12 },
];

export interface EventParticipant {
  id: string;
  userId: string;
  nickname: string;
  joinedAt: string;
}

export function getEventParticipants(eventId: string): EventParticipant[] {
  const mock: Record<string, EventParticipant[]> = {
    e1: [
      { id: "ep1", userId: "u1", nickname: "모임왕", joinedAt: "2025-01-25" },
      { id: "ep2", userId: "u3", nickname: "산책좋아요", joinedAt: "2025-01-26" },
    ],
    e2: [
      { id: "ep3", userId: "u2", nickname: "친구만들기", joinedAt: "2025-01-20" },
    ],
    e3: [
      { id: "ep4", userId: "u3", nickname: "산책좋아요", joinedAt: "2025-01-28" },
    ],
  };
  return mock[eventId] ?? [];
}

// 대시보드용
export const dashboardStats = {
  totalUsers: 12580,
  activeEvents: 342,
  todayActiveUsers: 892,
  pendingReports: 7,
};

export const recentReports = [
  { id: "r1", type: "부적절한 언행", target: "모임왕", reportedAt: "2025-01-30 14:00", status: "검토중" },
  { id: "r2", type: "스팸", target: "친구만들기", reportedAt: "2025-01-29 10:30", status: "처리완료" },
];

// 정책 기본 텍스트
export const defaultTerms = `제1조 (목적)
본 약관은 아마타 서비스의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.

제2조 (정의)
(생략)`;

export const defaultPrivacy = `1. 개인정보의 수집 및 이용 목적
아마타 서비스 제공, 회원 관리, 민원 처리 등을 위해 최소한의 개인정보를 수집합니다.

2. 수집하는 개인정보 항목
(생략)`;
