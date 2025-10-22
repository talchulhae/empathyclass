import React, { useState, useEffect } from 'react';
import { Counselor } from '../types';
import { getCounselorById } from '../services/counselingService';

interface CounselorMyPageProps {
  counselor: Counselor | null;
  onBack: () => void;
}

const BackArrowIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const CopyIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 4.625-2.625 2.625m2.625-2.625-2.625-2.625m2.625 2.625H12" />
    </svg>
);

const CounselorMyPage: React.FC<CounselorMyPageProps> = ({ counselor, onBack }) => {
  const [referredCounselors, setReferredCounselors] = useState<Counselor[]>([]);
  const [copySuccess, setCopySuccess] = useState('');

  useEffect(() => {
    if (counselor && counselor.referrals.length > 0) {
      const referred = counselor.referrals
        .map(id => getCounselorById(id))
        .filter((c): c is Counselor => c !== undefined);
      setReferredCounselors(referred);
    }
  }, [counselor]);

  if (!counselor) {
    return (
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <p>상담사 정보를 불러올 수 없습니다.</p>
            <button onClick={onBack} className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-primary rounded-md">
                돌아가기
            </button>
        </div>
    );
  }
  
  const handleCopy = () => {
    navigator.clipboard.writeText(counselor.referralCode).then(() => {
        setCopySuccess('코드가 복사되었습니다!');
        setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
        setCopySuccess('복사에 실패했습니다.');
        setTimeout(() => setCopySuccess(''), 2000);
    });
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 mb-6 text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
            <BackArrowIcon className="w-4 h-4" />
            게시판으로 돌아가기
        </button>

      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
        {counselor.name} 상담사님
      </h2>
      <p className="text-slate-500 mb-8">마이페이지에 오신 것을 환영합니다.</p>

      <div className="space-y-6">
        {/* Referral Code Section */}
        <div className="p-4 border border-slate-200 rounded-lg">
          <h3 className="font-semibold text-slate-700 mb-2">나의 추천 코드</h3>
          <p className="text-sm text-slate-500 mb-3">
            동료 상담사님께 코드를 공유하여 함께 성장하는 커뮤니티를 만들어주세요.
          </p>
          <div className="flex items-center gap-2 p-3 bg-slate-100 rounded-md">
            <span className="flex-grow font-mono text-primary font-bold text-lg">{counselor.referralCode}</span>
            <button onClick={handleCopy} className="p-2 text-slate-500 hover:bg-slate-200 rounded-full transition-colors">
                <CopyIcon className="w-5 h-5"/>
            </button>
          </div>
          {copySuccess && <p className="text-sm text-green-600 mt-2">{copySuccess}</p>}
        </div>

        {/* Referred Counselors Section */}
        <div className="p-4 border border-slate-200 rounded-lg">
          <h3 className="font-semibold text-slate-700 mb-3">내가 추천한 상담사 ({referredCounselors.length}명)</h3>
          {referredCounselors.length > 0 ? (
            <ul className="space-y-2">
              {referredCounselors.map(c => (
                <li key={c.id} className="p-3 bg-slate-50 rounded-md text-slate-600">
                  {c.name} 상담사님
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-center text-slate-400 py-4">아직 추천을 통해 가입한 상담사님이 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CounselorMyPage;
