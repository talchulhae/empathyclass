import React from 'react';
import { Counselor } from '../types';

interface CounselorCardProps {
  counselor: Counselor;
  onRequest: (counselor: Counselor) => void;
}

const ProfileIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
);

const CounselorCard: React.FC<CounselorCardProps> = ({ counselor, onRequest }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-slate-200 flex flex-col">
      <div className="flex-grow">
        <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <ProfileIcon className="w-10 h-10"/>
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-800">{counselor.name} 상담사</h3>
                <p className="text-sm text-slate-500">{counselor.nickname}</p>
            </div>
        </div>

        <div className="mb-4">
            <span className="inline-block bg-primary-light text-primary-dark text-xs font-semibold px-2.5 py-1 rounded-full">
                # {counselor.specialty}
            </span>
        </div>
        
        <p className="text-slate-600 text-sm leading-relaxed">
          "{counselor.introduction}"
        </p>
      </div>

      <div className="mt-6">
        <button
          onClick={() => onRequest(counselor)}
          className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2"
        >
          상담 신청하기
        </button>
      </div>
    </div>
  );
};

export default CounselorCard;
