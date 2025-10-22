import React from 'react';
import { Counselor } from '../types';

interface CounselingRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  counselor: Counselor;
}

const CounselingRequestModal: React.FC<CounselingRequestModalProps> = ({ isOpen, onClose, onConfirm, counselor }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative"
        onClick={(e) => e.stopPropagation()} // Prevent modal close when clicking inside
      >
        <button 
            onClick={onClose} 
            className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 text-2xl font-bold"
            aria-label="Close modal"
        >
            &times;
        </button>

        <h2 className="text-xl font-bold text-slate-800 text-center">유료 상담 신청</h2>
        
        <div className="my-6 p-4 bg-slate-50 rounded-md text-center">
            <p className="text-slate-600">
                <span className="font-bold text-primary">{counselor.name} ({counselor.nickname})</span> 상담사님께
            </p>
            <p className="text-slate-600">상담을 신청하시겠습니까?</p>
        </div>

        <div className="text-sm text-slate-500 space-y-2">
            <p>
                ✓ '신청 확정'을 누르시면 상담사님께 회원님의 연락처 정보가 전달됩니다.
            </p>
            <p>
                ✓ 24시간 내에 상담사님이 직접 연락을 드려 구체적인 상담 일정과 비용을 조율할 예정입니다.
            </p>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors"
          >
            취소
          </button>
          <button 
            onClick={onConfirm}
            className="px-6 py-2 text-sm font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors"
          >
            신청 확정
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounselingRequestModal;
