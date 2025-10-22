import React from 'react';
import { Comment as CommentType } from '../types';

interface CommentProps {
  comment: CommentType;
}

const BotIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M8.25 7.5a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Zm0 9a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Zm-3.75-4.5a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Zm15 4.5a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Z" clipRule="evenodd" />
      <path d="M2.25 9.75A.75.75 0 0 1 3 9h18a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Z" />
    </svg>
);

const CounselorIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z" />
    </svg>
);

const Comment: React.FC<CommentProps> = ({ comment }) => {
  const formattedDate = new Date(comment.createdAt).toLocaleString('ko-KR', {
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const getPersonaStyle = () => {
    switch (comment.author) {
      case '공감학교':
        return {
          bg: 'bg-indigo-50',
          iconContainer: 'bg-indigo-200 text-indigo-600',
          authorText: 'text-indigo-700',
          icon: <BotIcon className="w-6 h-6" />,
        };
      case '김도현 대표상담사':
        return {
          bg: 'bg-teal-50',
          iconContainer: 'bg-teal-200 text-teal-600',
          authorText: 'text-teal-700',
          icon: <CounselorIcon className="w-5 h-5" />,
        };
      case '박서준 전문상담사':
        return {
          bg: 'bg-sky-50',
          iconContainer: 'bg-sky-200 text-sky-600',
          authorText: 'text-sky-700',
          icon: <CounselorIcon className="w-5 h-5" />,
        };
      default: // Real Counselor
        return {
          bg: '',
          iconContainer: 'bg-secondary-light text-secondary-dark',
          authorText: 'text-slate-800',
          icon: <CounselorIcon className="w-5 h-5" />,
        };
    }
  };

  const style = getPersonaStyle();

  return (
    <div className={`flex gap-4 ${comment.isAI ? `p-4 rounded-lg ${style.bg}` : ''}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${style.iconContainer}`}>
        {style.icon}
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-2">
          <p className={`font-bold ${style.authorText}`}>{comment.author}</p>
          <p className="text-xs text-slate-400">{formattedDate}</p>
        </div>
        <p className="mt-1 text-slate-700 leading-relaxed">{comment.content}</p>
      </div>
    </div>
  );
};

export default Comment;
