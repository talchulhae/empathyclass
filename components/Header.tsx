import React from 'react';
import { User, Counselor } from '../types';

interface HeaderProps {
  currentUser: User | null;
  currentCounselor: Counselor | null;
  onLogoClick: () => void;
  onMyPageClick: () => void;
  onCounselorLoginClick: () => void;
  onCounselorDirectoryClick: () => void;
  onGeneralLogout: () => void;
  onCounselorLogout: () => void;
}

const LogoIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="none" stroke="#ef4444" strokeWidth="4"/>
        <text x="50" y="40" fontFamily="sans-serif" fontSize="24" fill="#ef4444" textAnchor="middle" fontWeight="bold">공감</text>
        <text x="50" y="75" fontFamily="sans-serif" fontSize="24" fill="#ef4444" textAnchor="middle" fontWeight="bold">학교</text>
    </svg>
);


const Header: React.FC<HeaderProps> = ({ 
  currentUser, 
  currentCounselor, 
  onLogoClick,
  onMyPageClick,
  onCounselorLoginClick,
  onCounselorDirectoryClick,
  onGeneralLogout,
  onCounselorLogout
}) => {
  
  const renderControls = () => {
    if (currentCounselor) {
      return (
        <div className="flex items-center gap-2 sm:gap-4">
            <span className="text-sm text-slate-600 hidden sm:block">
                {currentCounselor.name} 상담사님
            </span>
            <button
                onClick={onMyPageClick}
                className="px-3 py-1.5 text-sm font-semibold text-primary bg-white border border-primary rounded-full hover:bg-indigo-50 transition-colors"
            >
                마이페이지
            </button>
            <button
                onClick={onCounselorLogout}
                className="px-3 py-1.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
                로그아웃
            </button>
        </div>
      );
    }
    
    if (currentUser) {
       return (
        <div className="flex items-center gap-2 sm:gap-4">
            <span className="text-sm text-slate-600 hidden sm:block">
                {currentUser.name}님
            </span>
             <button
                onClick={onCounselorDirectoryClick}
                className="px-3 py-1.5 text-sm font-semibold text-primary bg-white border border-primary rounded-full hover:bg-indigo-50 transition-colors"
            >
                전문가 찾기
            </button>
            <button
                onClick={onGeneralLogout}
                className="px-3 py-1.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
                로그아웃
            </button>
             <button
                onClick={onCounselorLoginClick}
                className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors"
            >
              상담사 모드
            </button>
        </div>
       );
    }

    return (
       <div className="flex items-center gap-4">
        <button
            onClick={onCounselorDirectoryClick}
            className="px-3 py-1.5 text-sm font-semibold text-primary bg-white border border-primary rounded-full hover:bg-indigo-50 transition-colors"
        >
            전문가 찾기
        </button>
        <button
            onClick={onCounselorLoginClick}
            className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2"
        >
            상담사 로그인
        </button>
      </div>
    );
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={onLogoClick}
        >
          <LogoIcon className="w-8 h-8" />
          <h1 className="text-xl md:text-2xl font-bold text-slate-800">공감학교 심리상담센터</h1>
        </div>
        <div className="flex items-center gap-4">
          {renderControls()}
        </div>
      </div>
    </header>
  );
};

export default Header;