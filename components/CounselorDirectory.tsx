import React, { useState } from 'react';
import { Counselor, User } from '../types';
import CounselorCard from './CounselorCard';
import CounselingRequestModal from './CounselingRequestModal';

interface CounselorDirectoryProps {
  counselors: Counselor[];
  currentUser: User | null;
  onBack: () => void;
}

const BackArrowIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);


const CounselorDirectory: React.FC<CounselorDirectoryProps> = ({ counselors, currentUser, onBack }) => {
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(null);
  const categories = [
    '전체',
    '청소년 상담',
    '부부 상담',
    '진로 상담',
    '대인관계',
    '우울/불안',
    '자존감'
  ];
  const [activeCategory, setActiveCategory] = useState('전체');

  const handleRequestClick = (counselor: Counselor) => {
    if (!currentUser) {
        alert("로그인이 필요합니다.");
        return;
    }
    setSelectedCounselor(counselor);
  };

  const handleConfirmRequest = () => {
    if (!selectedCounselor) return;
    // In a real application, this would trigger an API call to record the request.
    // For this demo, we'll just show an alert.
    alert(`${selectedCounselor.name} 상담사님께 상담 신청이 완료되었습니다. 24시간 내에 기재하신 연락처로 상담사님이 직접 연락드릴 예정입니다.`);
    setSelectedCounselor(null); // Close the modal
  };

  const filteredCounselors = activeCategory === '전체'
    ? counselors
    : counselors.filter(c => c.specialty === activeCategory);

  return (
    <div>
       <button onClick={onBack} className="flex items-center gap-2 mb-6 text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
            <BackArrowIcon className="w-4 h-4" />
            게시판으로 돌아가기
        </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">전문 상담사 찾기</h2>
        <p className="text-slate-500 mt-2">마음이 힘들 때, 기댈 수 있는 전문가가 여기 있습니다.</p>
      </div>
      
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
              activeCategory === category
                ? 'bg-primary text-white shadow'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCounselors.length > 0 ? (
          filteredCounselors.map(counselor => (
            <CounselorCard key={counselor.id} counselor={counselor} onRequest={handleRequestClick} />
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 text-center py-16 bg-white rounded-lg shadow-md border">
            <p className="text-slate-500">아쉽게도 '{activeCategory}' 분야의 상담사님을 찾을 수 없어요.</p>
            <p className="text-slate-500 mt-2">다른 분야를 선택해보는 건 어떠세요?</p>
          </div>
        )}
      </div>

      {selectedCounselor && (
        <CounselingRequestModal
            isOpen={!!selectedCounselor}
            onClose={() => setSelectedCounselor(null)}
            onConfirm={handleConfirmRequest}
            counselor={selectedCounselor}
        />
      )}
    </div>
  );
};

export default CounselorDirectory;