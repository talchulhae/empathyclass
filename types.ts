export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Counselor {
  id: string;
  name: string;
  nickname: string;
  introduction: string; // 새로 추가된 필드
  birthDate: string;
  email: string;
  address: string;
  contact: string;
  specialty: string;
  bankName: string;
  accountNumber: string;
  referralCode: string;
  referrals: string[]; // array of counselor ids
  agreedToTerms: boolean;
  paymentStatus: 'pending' | 'completed';
}

export interface Comment {
  id: string;
  content: string;
  author: string; // Could be a user name, counselor name, or AI persona name
  createdAt: string;
  isAI: boolean;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: User;
  createdAt: string;
  comments: Comment[];
}

// Corresponds to AiPersona enum in services/geminiService.ts
export const AiAuthorNames = {
    0: '공감학교', // GONGGAM_SCHOOL
    1: '김도현 대표상담사', // HEART_KEEPER
    2: '박서준 전문상담사', // HOPE_MESSENGER
};
