
import React, { useState } from 'react';
import { Counselor } from '../types';

interface CounselorAuthProps {
  onRegister: (data: Omit<Counselor, 'id' | 'referralCode' | 'referrals' | 'paymentStatus'>, referralCode?: string) => void;
  onBack: () => void;
}

// --- 아이콘 컴포넌트들 ---

const BackArrowIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.06-1.06L11.25 12.94l-1.72-1.72a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l3.75-3.75Z" clipRule="evenodd" />
    </svg>
);

const GiftIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
    </svg>
);

const DocumentIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-1.105 0-2.002.895-2.002 2.002v11.25A2.25 2.25 0 0 0 4.875 23.5H18a2.25 2.25 0 0 0 2.25-2.25V15.75m-12.75-9.75h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 6 12.375v-4.5c0-.621.504-1.125 1.125-1.125Z" />
    </svg>
);

const LogoIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="none" stroke="#ef4444" strokeWidth="4"/>
        <text x="50" y="40" fontFamily="sans-serif" fontSize="24" fill="#ef4444" textAnchor="middle" fontWeight="bold">공감</text>
        <text x="50" y="75" fontFamily="sans-serif" fontSize="24" fill="#ef4444" textAnchor="middle" fontWeight="bold">학교</text>
    </svg>
);

const ChartIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
    </svg>
);

const FocusIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 0 1 3-3h.008c1.657 0 3.002 1.343 3.002 3v8.25a3 3 0 0 1-3 3h-.008Z" />
    </svg>
);

const StarIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.32 1.011l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .32-1.011l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
);

const CreditCardIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15A2.25 2.25 0 0 0 2.25 6.75v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
    </svg>
);


// --- 컴포넌트들 ---

const Stepper: React.FC<{currentStep: number}> = ({ currentStep }) => {
    const steps = ['가치 제안', '파트너십 조건', '정보 입력', '비용 결제', '신청 완료'];
    return (
        <div className="flex items-center justify-center mb-10">
            {steps.map((step, index) => (
                <React.Fragment key={index}>
                    <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all ${index + 1 <= currentStep ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
                            {index + 1 < currentStep ? '✓' : index + 1}
                        </div>
                        <p className={`mt-2 text-xs text-center transition-all ${index + 1 <= currentStep ? 'text-primary font-semibold' : 'text-slate-500'}`}>{step}</p>
                    </div>
                    {index < steps.length - 1 && <div className={`flex-auto border-t-2 mx-2 sm:mx-4 transition-all ${index + 1 < currentStep ? 'border-primary' : 'border-slate-200'}`}></div>}
                </React.Fragment>
            ))}
        </div>
    );
};

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b">
                    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <div className="p-6 overflow-y-auto">
                    {children}
                </div>
                <div className="p-4 border-t flex justify-end">
                    <button onClick={onClose} className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark">닫기</button>
                </div>
            </div>
        </div>
    );
};


const CounselorAuth: React.FC<CounselorAuthProps> = ({ onRegister, onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    nickname: '',
    birthDate: '',
    contact: '',
    email: '',
    address: '',
    specialty: '',
    bankName: '',
    accountNumber: '',
    referralCode: '',
    agreedToTerms: false,
  });
  const [error, setError] = useState('');
  const [modalContent, setModalContent] = useState<'terms' | 'privacy' | null>(null);

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 3) {
      if (!formData.name || !formData.nickname || !formData.birthDate || !formData.contact || !formData.email || !formData.address || !formData.specialty || !formData.bankName || !formData.accountNumber) {
        setError('모든 필수 항목을 입력해주세요.');
        return;
      }
      setError('');
      handleNext();
    } else if (step === 4) { // 결제 완료 후 최종 제출
        const { referralCode, ...counselorData } = formData;
        onRegister(counselorData, referralCode.trim() || undefined);
        handleNext();
    }
  };
  
  const getModalContent = () => {
    if (modalContent === 'terms') {
        return (
            <div className="prose prose-sm max-w-none text-slate-700">
                <p><strong>공감학교심리상담센터 온라인회원가입 약관입니다.</strong></p>
                <ul>
                    <li>본 약관은 공감학교심리상담센터가 시행하는 회원모집 의 일환으로 온라인상의 등록이며 회원가입의 절차로서 공감학교심리상담센터의 회원으로 등록함을 본인은 인정하는 바입니다.</li>
                    <li>공감학교심리상담센터의 회원가입과 동시에 본 회원은 수익을 창출할 수 있는 홍보 및 영업으로 공감학교심리상담센터 이미지를 훼손하면 안되고 만약 위반시는 자격을 박탈 당할 수 있습니다.</li>
                    <li>공감학교심리상담센터의 영업전략에 있어 고객 정보를 유출하는 자는 수당지급을 보류할 수 있습니다.</li>
                    <li>회원유치를 하기위해 과대한 PR을 하는 경우 본인이 모든 책임을 져야 하며 경고 조치에도 불구하고 지속적인 과대 영업할동으로 공감학교심리상담센터의 이미지를 실추시키면 법적인 제재조치를 감수해야 합니다.</li>
                </ul>
                <p>이하 공감학교심리상담센터를 "본사" 라 합니다.</p>
                
                <h3>제 1 장 총 칙</h3>
                <h4>제 1 조 (목 적)</h4>
                <p>본 약관은 본사에서 제공하는 본사 홈페이지(이하 "홈페이지")를 이용함에 있어 홈페이지 회원의 제반 권리, 의무 및 관련 절차 등을 규정하는데 그 목적이 있습니다.</p>
                
                <h4>제 2 조 (약관의 효력 및 변경)</h4>
                <ol>
                    <li>① 본 약관은 홈페이지에 가입된 고객을 포함하여 홈페이지를 이용하고자 하는 모든 이용자에 대하여 그 효력을 발생합니다.</li>
                    <li>② 본 약관의 내용은 홈페이지 화면에 게시, 기타 회원에게 공시하는 방법으로 알리며, 회원이 홈페이지에 가입함으로써 효력이 발생합니다.</li>
                    <li>③ 본 약관은 본사에서 필요하다고 인정되는 경우 변경할 수 있으며, 약관이 변경된 경우에는 제2항과 같은 방법으로 공시합니다.</li>
                </ol>
                
                <h4>제 3 조 (약관 외 준칙)</h4>
                <p>이 약관에 명시되지 않은 사항은 전기통신기본법, 전기통신사업법 등 기타 관계법령 및 회사가 정한 홈페이지의 세부이용지침 등의 규정에 따릅니다.</p>
                
                <h4>제 4 조 (용어의 정의)</h4>
                <p>이 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
                <ol>
                    <li>① 회원 : 본사의 홈페이지 이용계약을 체결한 개인이나 법인 또는 법인에 준하는 단체</li>
                    <li>② 운영자 : 서비스의 전반적인 관리와 원활한 운영을 위하여 회사가 선정한 사람</li>
                    <li>③ ID : 회원식별과 회원의 서비스 이용을 위하여 회원이 선정하고 회사가 승인하는 문자와 숫자의 조합</li>
                    <li>④ 비밀번호 : 회원의 비밀 보호를 위해 회원 자신이 설정한 문자와 숫자의 조합</li>
                    <li>⑤ 해지 : 본사 또는 회원이 서비스 신청 후 이용계약을 해약하는 것</li>
                </ol>
                
                <h3>제 2 장 홈페이지 이용계약 체결</h3>
                <h4>제 5 조 (이용계약의 성립, 기간 및 갱신)</h4>
                <ol>
                    <li>① 약관을 확인하시고 "동의"버튼을 누르시면 약관에 동의한 것으로 봅니다.</li>
                    <li>② 이용계약은 고객의 이용신청에 대하여 회사가 승낙함으로써 성립합니다.</li>
                    <li>③ 본 계약의 기본 기간은 최초 계약일로부터 2년으로 합니다.</li>
                    <li>④ 파트너 프로그램(동료 상담사 추천)을 통해 리크루팅 수당을 지급받는 경우, 해당 수당이 지급된 날짜를 기준으로 계약 기간이 자동으로 1년씩 연장됩니다.</li>
                    <li>⑤ 계약 기간 만료 2개월 전까지 양 당사자 중 어느 일방이 서면으로 계약 종료 의사를 통지하지 않는 경우, 본 계약은 동일한 조건으로 1년씩 자동으로 연장되는 것으로 봅니다.</li>
                </ol>

                <h4>제 6 조 (이용신청 및 승낙)</h4>
                <ol>
                    <li>① 이용신청은 홈페이지의 신규회원가입 화면에서 고객이 다음 사항을 가입신청양식에 기록하여 신청합니다. 단, 명칭, 기입 순서는 바뀔 수 있습니다
                        <ol className="list-decimal ml-5">
                            <li>회원 ID</li>
                            <li>비밀번호</li>
                            <li>비밀번호확인질문</li>
                            <li>비밀번호 확인시 답변</li>
                            <li>이름</li>
                            <li>닉네임</li>
                            <li>거주지역</li>
                            <li>Email 주소</li>
                            <li>휴대폰번호</li>
                            <li>홍보 마케터 ID</li>
                            <li>은행명</li>
                            <li>은행계좌</li>
                            <li>생년월일</li>
                            <li>기타 본사에서 필요하다고 인정하는 사항 (접속 IP 등)</li>
                        </ol>
                    </li>
                    <li>② 본사는 다음과 같은 경우 이용신청자의 이용 신청 승낙을 제한할 수 있고, 이 사유가 해소될 때까지 승낙을 유보할 수 있습니다.
                        <ol className="list-decimal ml-5">
                            <li>기술상 서비스 제공이 불가능한 경우</li>
                            <li>실명이 아니거나, 다른 사람의 명의사용 등 이용자 등록 시 허위로 신청하는 경우</li>
                            <li>이용자 등록 사항을 누락하거나 오기하여 신청하는 경우</li>
                            <li>사회의 안녕 질서 또는 미풍양속을 저해하거나, 저해할 목적으로 신청한 경우</li>
                            <li>제17조 제2항에 의하여 이전에 회원 자격을 상실한 적이 있는 경우, 다만, 동 자격 상실 이후 1년 이상 경과한 자로 회사의 회원 재가입 승낙을 받을 경우는 예외로 합니다.</li>
                            <li>기타 회사가 정한 이용신청 요건이 만족되지 않았을 경우</li>
                        </ol>
                    </li>
                </ol>

                <h4>제 7 조 (회원정보의 변경)</h4>
                <ol>
                    <li>① 회원은 이용 신청 시 기재한 사항이 변경되었을 경우 회사가 정한 별도의 이용방법으로 정해진 양식 및 방법에 의하여 수정하여야 합니다.</li>
                    <li>② 회원가입시 입력한 ID, 홍보마케터ID 등 일부 항목은 식별을 위한 정보로 가입이 완료된 이후에는 변경이 되지 않습니다.</li>
                </ol>
                
                <h3>제 3 장 홈페이지 이용</h3>
                <h4>제 8 조 (홈페이지의 이용시간)</h4>
                <ol>
                    <li>① 홈페이지의 이용은 연중무휴 1일 24시간을 원칙으로 합니다. 다만, 회사의 업무상이나 기술상의 이유로 홈페이지가 일시 중지될 수 있고, 또한 운영상의 목적으로 회사가 정한 기간에는 홈페이지가 일시 중지될 수 있습니다. 이러한 경우 회사는 사전 또는 사후에 이를 공지합니다.</li>
                    <li>② 본사는 홈페이지를 일정범위로 분할하여 각 범위 별로 이용 가능한 시간을 별도로 정할 수 있으며 이 경우 그 내용을 공지합니다.</li>
                </ol>
                
                <h4>제 9 조 (홈페이지의 변경 및 중지)</h4>
                <ol>
                    <li>① 본사는 수시로 서비스의 향상을 위하여 기존 홈페이지의 전부 또는 일부 내용을 별도의 통지 없이 변경할 수 있습니다.</li>
                    <li>② 본사는 다음 각 호에 해당하는 경우 홈페이지의 전부 또는 일부를 제한하거나 중지할 수 있습니다.
                        <ol className="list-decimal ml-5">
                            <li>홈페이지용 설비의 보수 등 공사로 인한 부득이한 경우</li>
                            <li>회원이 본사의 영업활동을 방해하는 경우</li>
                            <li>정전, 설비장애 또는 이용 량 폭주 등으로 정상적인 홈페이지 이용에 지장이 있는 경우</li>
                        </ol>
                    </li>
                    <li>③ 본사 홈페이지의 변경, 중지로 발생하는 문제에 대해서는 어떠한 책임도 지지 않습니다.</li>
                </ol>
                
                <h4>제 10 조 (정보의 제공 및 광고의 게재)</h4>
                <ol>
                    <li>① 본사 홈페이지의 운용과 관련하여 홈페이지 화면, 이메일 등의 회사에서 지정하는 위치에 광고 등을 게재할 수 있습니다.</li>
                    <li>② 회원은 본사에서 제공하는 홈페이지 배너 광고에 대한 임의의 삭제, 비방 기타 홈페이지 배너 광고 방해 행위 등을 할 수 없습니다.</li>
                    <li>③ 본사 홈페이지를 운용함에 있어서 각종 정보를 홈페이지에 게재하는 방법 등으로 회원에게 제공 할 수 있습니다.</li>
                </ol>
                
                <h4>제 11 조 (게시물 또는 내용물의 삭제)</h4>
                <ol>
                    <li>① 본사는 회원이 게시하거나 전달하는 홈페이지 내의 모든 내용물(회원간 전달 포함)이 다음의 경우에 해당한다고 판단되는 경우 사전통지 없이 삭제 할 수 있으며, 이에 대해 회사는 어떠한 책임도 지지 않습니다.
                        <ol className="list-decimal ml-5">
                            <li>본사 및 다른 회원, 제3자를 비방, 중상모략, 명예손상 시키는 내용인 경우</li>
                            <li>공공질서 및 미풍양속에 위반한 경우</li>
                            <li>범죄적 행위에 결부된다고 인정되는 내용인 경우</li>
                            <li>본사의 저작권, 제3자의 저작권 등 기타 권리를 침해하는 내용인 경우</li>
                            <li>제2항 소정의 세부이용지침을 통하여 회사에서 규정한 게시기간을 초과한 경우</li>
                            <li>본사에서 제공하는 홈페이지와 관련 없는 내용인 경우</li>
                            <li>기타 관계법령 및 본사의 지침 등에 위반된다고 판단되는 경우</li>
                        </ol>
                    </li>
                    <li>② 본사는 게시물에 관련된 세부이용지침을 별도로 정하여 시행할 수 있으며, 회원은 그 지침에 따라 각종 게시물(회원간 전달 포함)을 등록하거나 삭제 하여야 합니다.</li>
                </ol>

                <h4>제 12 조 (게시물의 저작권)</h4>
                <p>홈페이지에 게재된 모든 자료(회원간 전달 포함)에 대한 권리는 다음과 같습니다.</p>
                <ol>
                    <li>① 게시물에 대한 권리와 책임은 게시자에게 있으며 공감학교심리상담센터는 게시자의 동의 없이 이를 서비스 내 게재 이외에 영리적 목적으로 사용할 수 없습니다. 단, 비영리 목적인 경우에는 그러하지 아니하며 본사 타 회사 내 게재권을 갖습니다.</li>
                    <li>② 회원은 홈페이지를 이용하여 얻은 정보를 가공, 판매하는 행위 등 서비스 에 게재된 자료를 영리목적으로 이용하거나 제3자에게 이용하게 할 수 없으며, 게시물에 대한 저작권 침해는 관계 법령의 적용을 받습니다.</li>
                </ol>

                <h3>제 4 장 계약당사자의 의무</h3>
                <h4>제 13 조 (본사의 의무)</h4>
                <ol>
                    <li>① 본사는 홈페이지 제공과 관련하여 알고 있는 회원의 신상정보를 본인의 승낙 없이 제3자에게 누설, 배포하지 않습니다. 단, 법률의 규정에 따른 적법한 절차에 의한 경우에는 그러하지 않습니다.</li>
                    <li>② 제1항의 범위 내에서, 본사의 업무와 관련하여 회원의 사전 동의 없이 회원 전체 또는 일부의 개인정보에 관한 통계자료를 작성하여 이를 사용할 수 있고, 이를 위하여 회원의 컴퓨터에 쿠키를 전송할 수 있습니다. 이 경우 회원은 쿠키의 수신을 거부하거나 쿠키의 수신에 대하여 경고하도록 사용하는 컴퓨터의 브라우저의 설정을 변경할 수 있으며, 쿠키의 설정 변경에 의해 서비스 이용이 변경되는 것은 회원의 책임입니다.</li>
                    <li>③ 본사는 홈페이지와 관련한 회원의 불만사항이 접수되는 경우 이를 신속하게 처리하여야 하며, 신속한 처리가 곤란한 경우 그 사유와 처리 일정을 홈페이지 화면에 게재하거나 전자우편 등을 통하여 동 회원에게 통지합니다.</li>
                </ol>

                <h4>제 14 조 (회원의 의무)</h4>
                <ol>
                    <li>① 회원은 홈페이지를 이용할 때 다음 각 호의 행위를 하여서는 안됩니다.
                        <ol className="list-decimal ml-5">
                            <li>이용 신청 시 허위사실 기재, 다른 회원의 ID 및 비밀번호 도용, 부정사용 행위</li>
                            <li>본사의 홈페이지 정보를 이용하여 얻은 정보를 공감학교심리상담센터의 사전 승낙 없이 복제 또는 유통시키거나 상업적으로 이용하는 행위</li>
                            <li>타인의 명예를 손상시키거나 불이익을 주는 행위</li>
                            <li>본사의 저작권, 제3자의 저작권 등 기타 권리를 침해하는 행위</li>
                            <li>공공질서 및 미풍양속에 위반되는 내용의 정보, 문장, 도형,음성 등을 타인에게 유포하는 행위</li>
                            <li>홈페이지와 관련된 설비의 오동작이나 정보 등의 파괴 및 혼란을 유발시키는 컴퓨터 바이러스 감염 자료를 등록 또는 유포하는 행위</li>
                            <li>홈페이지 운영을 고의로 방해하거나 홈페이지의 안정적 운영을 방해할 수 있는 정보 및 수신자의 의사에 반하여 광고성 정보를 전송하는 행위</li>
                        </ol>
                    </li>
                    <li>② 회원은 관계 법령, 본 약관의 규정, 이용안내 및 서비스 상에 공지한 주의사항, 본사가 통지하는 사항 등을 준수하여야 하며, 기타 공감학교심리상담센터의 업무에 방해가 되는 행위를 하여서는 안됩니다.</li>
                </ol>

                <h4>제 15 조 (회원 ID와 비밀번호 관리에 대한 의무와 책임)</h4>
                <ol>
                    <li>① 회원 ID와 비밀 번호의 관리 소홀, 부정 사용에 의하여 발생하는 모든 결과에 대한 책임은 회원 본인에게 있으며, 본사의 시스템 고장 등 본사의 책임 있는 사유로 발생하는 문제에 대해서는 본사가 책임을 집니다.</li>
                    <li>② 회원은 본인의 ID 및 비밀번호를 제3자에게 이용하게 해서는 안되며, 회원 본인의 ID 및 비밀번호를 도난 당하거나 제3자가 사용하고 있음을 인지하는 경우에는 바로 본사에 통보하고 본사의 안내가 있는 경우 그에 따라야 합니다.</li>
                    <li>③ 회원의 ID는 본사의 사전 동의 없이 변경할 수 없습니다.</li>
                </ol>

                <h4>제 16 조 (회원에 대한 통지)</h4>
                <ol>
                    <li>① 회원에 대한 통지를 하는 경우 본사는 회원이 등록한 전자우편 주소 또는 SMS 등으로 할 수 있습니다.</li>
                    <li>② 본사는 불특정 다수 회원에 대한 통지의 경우 홈페이지 게시판 등에 게시함으로써 개별 통지에 갈음할 수 있습니다.</li>
                </ol>

                <h3>제 5 장 계약해지 및 이용제한</h3>
                <h4>제 17 조 (계약해지 및 이용제한)</h4>
                <ol>
                    <li>① 회원이 홈페이지 이용계약을 해지하고자 할 경우에는 본인이 홈페이지 상에서 또는 본사가 정한 별도의 이용방법으로 본사에 해지신청을 하여야 합니다.</li>
                    <li>② 본사는 회원이 제14조에 규정한 회원의 의무를 이행하지 않을 경우 사전 통지 없이 이용계약을 해지하거나 또는 서비스 이용을 중지할 수 있습니다.</li>
                    <li>③ 본사는 회원 가입 후 어느 정도의 기간 동안 사용 이력이 없는 회원에 대해 사용의사를 묻는 고지를 하고, 회사가 정한 기한 내에 답변이 없는 경우 이용계약을 해지할 수 있습니다.</li>
                    <li>④ 본 조 제2항 및 제3항의 본사는 조치에 대하여 회원은 본사가 정한 절차에 따라 이의신청을 할 수 있습니다.</li>
                </ol>
                
                <h4>제 18 조 (양도 금지)</h4>
                <p>회원은 홈페이지의 이용권한, 기타 이용 계약상 지위를 타인에게 양도, 증여할 수 없으며 게시물에 대한 저작권을 포함한 모든 권리 및 책임은 이를 게시한 회원에게 있습니다.</p>

                <h3>제 6 장 손해 배상 등</h3>
                <h4>제 19 조 (손해 배상)</h4>
                <ol>
                    <li>① 본 홈페이지는 회원의 편의를 위하여 제공하는 것으로서, 본 홈페이지 서비스 중 무료서비스의 경우에는 서비스 이용과 관련하여 발생한 어떠한 손해에 대하여도 본사에서 책임을 지지 않습니다. 단 유료 서비스일 경우 각 서비스 별로 제공되는 손해배상규정에 의해 보상 받을 수 있습니다.</li>
                    <li>② 회원이 본 약관을 위반함으로 인하여 본사에 손해가 발생하게 되는 경우 이 약관을 위반한 회원은 본사에 발생하는 모든 손해를 배상하여야 합니다.</li>
                    <li>③ 회원이 홈페이지를 이용함에 있어 행한 불법행위나 본 약관 위반행위로 인하여 공감학교심리상담센터는 당해 회원 이외의 제3자로부터 손해배상 청구 또는 소송을 비롯한 각종 이의제기를 받는 경우 당해 회원은 자신의 책임과 비용으로 공감학교심리상담센터를 면책시켜야 하며, 본사가 면책되지 못한 경우 당해 회원은 그로 인하여 본사에 발생한 모든 손해를 배상하여야 합니다.</li>
                </ol>
                
                <h4>제 20 조 (면책 사항)</h4>
                <ol>
                    <li>① 본사는 천재지변 또는 이에 준하는 불가항력으로 인하여 홈페이지를 제공할 수 없는 경우에는 홈페이지 제공에 관한 책임이 면제됩니다.</li>
                    <li>② 본사는 회원의 귀책사유로 인한 홈페이지의 이용장애에 대하여 책임을 지지 않습니다.</li>
                    <li>③ 본사는 회원이 홈페이지를 이용하여 기대하는 수익을 상실한 것에 대하여 책임을 지지 않으며 그 밖에 홈페이지를 통하여 얻은 자료로 인한 손해 등에 대하여도 책임을 지지 않습니다. 본사는 회원이 홈페이지에 게재한 사실의 신뢰도 및 정확성 등 내용에 대하여는 책임을 지지 않습니다.</li>
                    <li>④ 본사는 회원 상호간 또는 회원과 제3자 상호간에 홈페이지를 매개로 발생한 분쟁에 대해서는 개입할 의무가 없으며 이로 인한 손해를 배상할 책임도 없습니다.</li>
                </ol>
                
                <h4>제 21 조 (법률의 적용)</h4>
                <ol>
                    <li>① 회원의 홈페이지 사용으로 발생되는 모든 법적 문제는 대한민국 관계법령의 적용을 받습니다.</li>
                    <li>② 홈페이지 이용과 관련하여 회사와 회원 사이에 분쟁이 발생한 경우, 쌍방간에 분쟁의 해결을 위해 성실히 협의한 후가 아니면 제소할 수 없습니다.</li>
                    <li>③ 본 조 제1항의 협의에서도 분쟁이 해결되지 않을 경우 양 당사자는 민사소송법상의 관할법원에 소를 제기할 수 있습니다.</li>
                </ol>
                
                <h4>부칙</h4>
                <p>① (시행일) 이 약관은 2022년 6월 14일부터 시행합니다.</p>
            </div>
        );
    }
    if (modalContent === 'privacy') {
        return (
            <div className="prose prose-sm max-w-none text-slate-700">
                <p><strong>1. 개인정보의 수집 및 이용목적</strong></p>
                <p>개인정보는 생존하는 개인에 관한 정보로서 실명 등의 사항으로 당사 회원 개인을 식별할 수 있는 정보(당해 정보만으로는 특정 개인을 식별할 수 없더라도 다른 정보와 용이하게 결합하여 식별할 수 있는 것을 포함)를 말합니다. 당사가 수집한 개인정보는 다음의 목적을 위해 활용합니다. 정회원 가입에 대한 절차와 방법 안내, 신규 서비스(제품) 개발 및 특화, 본인확인 · 인증, 신용판단, 서비스 · 상품 제공 및 안내, 이용 빈도 파악 및 인구통계학적 특성에 따른 서비스 제공, 개인맞춤형 서비스 제공, 서비스 · 상품 개발 · 특화, 이용자 및 서비스 이용에 대한 통계 · 분석(이용자의 연령 · 지역 · 성별 · 이용내역), 물품배송, 고객관계관리 · 마케팅[CRM : 고지사항 전달, 서비스 이용상황 확인, 서비스 신청 및 해지 기타 업무처리에 필요한 동의 · 철회 등 의사확인, 민원처리 등 커뮤니케이션, 설문조사, 기념일 등 선물 · 메시지 · 경품 발송, · 이벤트 안내 및 유치, 이를 위한 텔레마케팅이나 광고성 정보전달, 물품배송, 고지사항 우편물 발송, 가입 의사 확인, 분쟁 조정을 위한 기록보존, 불만처리 등 민원처리, 개인맞춤서비스 제공</p>

                <p><strong>2. 수집하는 개인정보항목 및 방법</strong></p>
                <p>공감학교는 최초 회원가입시 가장 필수적인 개인정보인 회원님의 아이디, 비밀번호(암호화), 이름, 닉네임, 생년월일, 이메일, 휴대폰, 주소, 직업, IP 등이며, 기타서비스 제공에 필요한 추가적인 정보기재를 요청하거나 설문조사나 이벤트시에 집단적 통계나 상품의 발송을 위해 다시 정보를 요청할 수 있습니다. 단, 이때에 기입하신 개인정보는 해당서비스제공이나 회원님께 사전에 밝힌 목적이외의 다른 용도에는 어떠한 사유로도 허용되지 않음을 알려드립니다.</p>

                <p><strong>3. 개인정보의 보유 및 이용기간</strong></p>
                <p>회사는 원칙적으로 이용자의 개인정보를 회원 탈퇴 시 지체없이 파기하고 있습니다. 단, 이용자에게 개인정보 보관기간에 대해 별도의 동의를 얻은 경우, 또는 법령에서 일정 기간 정보보관 의무를 부과하는 경우에는 해당 기간 동안 개인정보를 안전하게 보관합니다. 법률 규정에 의하거나 수사기관에의 제공 등 목적을 위하여, 회원탈퇴 후에도 회원님의 개인정보를 일정한 시점까지 보유할 수 있습니다. 전자상거래 등에서의 소비자 보호에 관한 법률, 전자금융거래법, 통신비밀보호법 등 법령에서 일정기간 정보의 보관을 규정하는 경우는 아래와 같습니다. 공감학교는 이 기간 동안 법령의 규정에 따라 개인정보를 보관하며, 본 정보를 다른 목적으로는 절대 이용하지 않습니다.</p>
                <ul>
                    <li>
                        <strong>전자상거래 등에서 소비자 보호에 관한 법률</strong>
                        <ul className="list-disc ml-4">
                            <li>계약 또는 청약철회 등에 관한 기록: 5년 보관</li>
                            <li>대금결제 및 재화 등의 공급에 관한 기록: 5년 보관</li>
                            <li>소비자의 불만 또는 분쟁처리에 관한 기록: 3년 보관</li>
                        </ul>
                    </li>
                    <li className="mt-2">
                        <strong>전자금융거래법</strong>
                        <ul className="list-disc ml-4">
                            <li>전자금융에 관한 기록: 5년 보관</li>
                        </ul>
                    </li>
                    <li className="mt-2">
                        <strong>통신비밀보호법</strong>
                         <ul className="list-disc ml-4">
                            <li>로그인 기록: 3개월</li>
                        </ul>
                    </li>
                </ul>
            </div>
        );
    }
    return null;
  };


  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h3 className="text-xl font-bold text-center text-slate-800 mb-2">상담사님의 전문성, 이제 수익이 됩니다</h3>
            <p className="text-center text-slate-500 mb-8">공감학교는 단순한 상담 플랫폼이 아닌, 상담사님을 위한 새로운 비즈니스 파트너입니다.</p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary-light text-primary-dark rounded-full"><FocusIcon className="w-6 h-6"/></div>
                <div>
                  <h4 className="font-bold text-slate-800">상담 본질에만 집중하세요</h4>
                  <p className="text-sm text-slate-600">신규 고객 유치, 플랫폼 홍보, 운영은 저희가 맡겠습니다. 상담사님은 가장 중요한 '상담' 그 자체에만 집중하며 전문성을 발휘할 수 있습니다.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary-light text-primary-dark rounded-full"><ChartIcon className="w-6 h-6"/></div>
                <div>
                  <h4 className="font-bold text-slate-800">안정적인 상담 비즈니스 구축</h4>
                  <p className="text-sm text-slate-600">더 이상 불안정하게 고객을 찾아다닐 필요가 없습니다. 공감학교의 활성화된 커뮤니티를 통해 꾸준한 상담 수요를 확보하고, 예측 가능한 수익을 만들어가세요.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-primary-light text-primary-dark rounded-full"><StarIcon className="w-6 h-6"/></div>
                <div>
                  <h4 className="font-bold text-slate-800">파트너십을 통한 폭발적인 시너지</h4>
                  <p className="text-sm text-slate-600">상담 수익 외 추가적인 고수익 창출의 기회입니다. 신뢰하는 동료 상담사님을 추천하고, 함께 성장하며 업계 최고 수준의 리워드를 받으세요.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button onClick={handleNext} className="w-full px-6 py-3 font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors">
                파트너십 기회 자세히 알아보기
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-6">상담사님을 위한 성장 지원 프로그램</h3>
            
            <div className="space-y-6">
                <div className="p-5 border border-slate-200 rounded-lg bg-white">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-indigo-100 rounded-full text-primary">
                           <DocumentIcon className="w-5 h-5"/>
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg">핵심 상담 활동 지원</h4>
                    </div>
                    <p className="text-sm text-slate-600">
                        플랫폼 이용, 신규 고객 유치, 홍보 및 행정 지원 등 비즈니스 운영 부담은 공감학교가 맡겠습니다. 상담사님께서는 가장 중요한 '상담'에만 집중하며 전문성을 발휘하세요.
                    </p>
                </div>

                <div className="p-5 border border-slate-200 rounded-lg bg-white">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-amber-100 rounded-full text-amber-600">
                           <GiftIcon className="w-5 h-5"/>
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg">동료와 함께 성장하는 파트너 프로그램 (선택)</h4>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">
                        신뢰하는 동료 상담사님을 공감학교 파트너로 추천해주세요. 함께 전문가 커뮤니티를 키워나가는 과정에서 시너지를 만들고, 감사의 의미로 리워드를 지급해 드립니다.
                    </p>
                    <div className="p-3 bg-amber-50 rounded-md text-center">
                        <p className="text-amber-800">상담사 1명 추천 시 <b className="font-bold">100만원</b> 리워드 지급</p>
                    </div>
                </div>
                
                <div className="p-5 border border-slate-200 rounded-lg bg-slate-50">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-slate-200 rounded-full text-slate-700">
                           <CreditCardIcon className="w-5 h-5"/>
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg">투명한 파트너십 비용 안내</h4>
                    </div>
                    <div className="divide-y divide-slate-200">
                        <div className="py-3">
                            <div className="flex justify-between items-baseline text-sm text-slate-600">
                                <span>초기 보증금</span>
                                <span className="font-bold text-base text-slate-800">1,000만원</span>
                            </div>
                            <p className="text-xs text-primary font-semibold text-right mt-1">✓ 계약 만료 시 100% 전액 환불되는 안전 자산입니다.</p>
                        </div>
                        <div className="py-3">
                            <div className="flex justify-between items-baseline text-sm text-slate-600">
                                <span>월 사용료 (선불)</span>
                                <span className="font-bold text-base text-slate-800">30만원</span>
                            </div>
                             <p className="text-xs text-slate-500 text-right mt-1">하루 1만원, 커피 2잔 값으로 시작하는 나의 사업</p>
                        </div>
                         <div className="py-3 flex justify-between items-baseline text-sm text-slate-600">
                             <span>기본 계약기간</span>
                             <span className="font-bold text-base text-slate-800">2년</span>
                         </div>
                    </div>
                </div>
            </div>

             <div className="mt-8">
                <label className="flex items-start cursor-pointer">
                    <input
                        type="checkbox"
                        name="agreedToTerms"
                        checked={formData.agreedToTerms}
                        onChange={handleChange}
                        className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary-light mt-0.5"
                    />
                     <span className="ml-3 text-sm text-slate-600">
                        위 파트너십 조건을 모두 확인했으며, {' '}
                        <button type="button" onClick={() => setModalContent('terms')} className="font-semibold text-primary underline hover:text-primary-dark">서비스 이용약관</button>과{' '}
                        <button type="button" onClick={() => setModalContent('privacy')} className="font-semibold text-primary underline hover:text-primary-dark">개인정보 처리방침</button>에
                        동의합니다. (필수)
                    </span>
                </label>
            </div>
            <div className="mt-8 flex justify-between gap-4">
               <button type="button" onClick={handlePrev} className="w-1/3 px-4 py-2.5 font-semibold text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors">이전</button>
               <button onClick={handleNext} disabled={!formData.agreedToTerms} className="w-2/3 px-6 py-3 font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed">
                동의하고 다음으로
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <form onSubmit={handleSubmit}>
            <h3 className="text-xl font-bold text-slate-800 mb-6">상담사 정보 입력</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-1">이름 (필수)</label>
                  <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} className="w-full input-field" placeholder="홍길동" required />
                </div>
                <div>
                  <label htmlFor="nickname" className="block text-sm font-medium text-slate-600 mb-1">닉네임 (필수)</label>
                  <input id="nickname" name="nickname" type="text" value={formData.nickname} onChange={handleChange} className="w-full input-field" placeholder="따뜻한상담사" required />
                </div>
              </div>
              <div>
                <label htmlFor="birthDate" className="block text-sm font-medium text-slate-600 mb-1">생년월일 (필수)</label>
                <input id="birthDate" name="birthDate" type="text" value={formData.birthDate} onChange={handleChange} className="w-full input-field" placeholder="YYYY-MM-DD" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact" className="block text-sm font-medium text-slate-600 mb-1">휴대폰번호 (필수)</label>
                  <input id="contact" name="contact" type="tel" value={formData.contact} onChange={handleChange} className="w-full input-field" placeholder="010-1234-5678" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">Email 주소 (필수)</label>
                  <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} className="w-full input-field" placeholder="counselor@example.com" required />
                </div>
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-slate-600 mb-1">거주지역 (필수)</label>
                <input id="address" name="address" type="text" value={formData.address} onChange={handleChange} className="w-full input-field" placeholder="예: 서울시 강남구" required />
              </div>
              <div>
                <label htmlFor="specialty" className="block text-sm font-medium text-slate-600 mb-1">주요 상담 분야 (필수)</label>
                <input id="specialty" name="specialty" type="text" value={formData.specialty} onChange={handleChange} className="w-full input-field" placeholder="예: 청소년 상담, 부부 관계, 진로 설계" required />
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200">
                <p className="text-sm font-medium text-slate-600 mb-3">수당 지급을 위한 정보를 입력해주세요.</p>
                <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="bankName" className="block text-sm font-medium text-slate-600 mb-1">은행명 (필수)</label>
                            <input id="bankName" name="bankName" type="text" value={formData.bankName} onChange={handleChange} className="w-full input-field" placeholder="공감은행" required />
                        </div>
                        <div>
                            <label htmlFor="accountNumber" className="block text-sm font-medium text-slate-600 mb-1">계좌번호 (필수)</label>
                            <input id="accountNumber" name="accountNumber" type="text" value={formData.accountNumber} onChange={handleChange} className="w-full input-field" placeholder="'-' 없이 숫자만 입력" required />
                        </div>
                    </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200">
                <div>
                  <label htmlFor="referralCode" className="block text-sm font-medium text-slate-600 mb-1">추천 코드 (선택)</label>
                  <input id="referralCode" name="referralCode" type="text" value={formData.referralCode} onChange={handleChange} className="w-full input-field" placeholder="동료 상담사에게 받은 코드를 입력하세요."/>
                </div>
              </div>
            </div>
            {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
            <div className="mt-8 flex justify-between gap-4">
               <button type="button" onClick={handlePrev} className="w-1/3 px-4 py-2.5 font-semibold text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors">이전</button>
               <button type="submit" className="w-2/3 px-4 py-2.5 font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors">결제 단계로 이동</button>
            </div>
          </form>
        );
    case 4:
        return (
            <form onSubmit={handleSubmit}>
                <h3 className="text-xl font-bold text-slate-800 mb-6">초기 비용 결제</h3>
                <div className="p-6 border border-primary-light rounded-lg bg-indigo-50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 flex items-center justify-center bg-primary-light rounded-full text-primary-dark">
                           <CreditCardIcon className="w-5 h-5"/>
                        </div>
                        <h4 className="font-bold text-primary-dark text-lg">결제 정보</h4>
                    </div>
                    <div className="space-y-3 text-slate-700">
                        <div className="flex justify-between items-center">
                            <span>초기 보증금:</span>
                            <span className="font-semibold">10,000,000원</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span>첫 달 사용료 (선불):</span>
                            <span className="font-semibold">300,000원</span>
                        </div>
                         <div className="flex justify-between items-center text-lg font-bold text-slate-800 pt-2 border-t border-primary-light">
                            <span>총 결제 금액:</span>
                            <span>10,300,000원</span>
                        </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-dashed border-primary-light">
                        <p className="text-sm text-slate-600 mb-2">아래 계좌로 입금 후, '입금 완료' 버튼을 눌러주세요.</p>
                        <div className="p-3 bg-white rounded text-center">
                            <p className="font-mono font-semibold text-slate-800">신한은행 100-036-062776</p>
                            <p className="text-sm text-slate-500">(예금주: (유)공감학교심리상담센터)</p>
                        </div>
                    </div>
                </div>
                 <div className="mt-8 flex justify-between gap-4">
                    <button type="button" onClick={handlePrev} className="w-1/3 px-4 py-2.5 font-semibold text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors">이전</button>
                    <button type="submit" className="w-2/3 px-6 py-3 font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors">
                        입금을 완료했습니다
                    </button>
                </div>
            </form>
        );
    case 5:
        return (
             <div className="text-center">
                <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-800">파트너십 신청이 정상적으로 접수되었습니다.</h3>
                <p className="text-slate-500 mt-2 mb-6">소중한 시간을 내어주셔서 감사합니다. <br/>입금 내역 확인 후 24시간 내에 계정을 활성화하고, 기재하신 연락처로 안내 드릴 예정입니다.</p>
                <button onClick={onBack} className="w-full px-6 py-2.5 font-semibold text-white bg-primary rounded-md hover:bg-primary-dark transition-colors">
                    메인으로 돌아가기
                </button>
            </div>
        )
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8">
        <Modal
            isOpen={modalContent !== null}
            onClose={() => setModalContent(null)}
            title={modalContent === 'terms' ? '서비스 이용약관' : '개인정보 처리방침'}
        >
            {getModalContent()}
        </Modal>

        {step < 5 && (
            <button onClick={onBack} className="flex items-center gap-2 mb-6 text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
                <BackArrowIcon className="w-4 h-4" />
                게시판으로 돌아가기
            </button>
        )}
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <style>{`.input-field { appearance: none; border-radius: 0.375rem; border-width: 1px; border-color: #cbd5e1; padding: 0.5rem 0.75rem; width: 100%; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); } .input-field:focus { outline: 2px solid transparent; outline-offset: 2px; --tw-ring-color: #a5b4fc; border-color: #6366f1; }`}</style>
            
            {step < 5 && (
                <div className="text-center mb-8">
                    <LogoIcon className="w-16 h-16 mx-auto mb-4"/>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                        공감학교 파트너 상담사로 새로운 성장을 시작하세요.
                    </h2>
                    <p className="text-slate-500 mt-2">
                        상담사님의 전문성이 비즈니스가 되는 곳
                    </p>
                </div>
            )}
            
            <Stepper currentStep={step} />
            {renderStep()}
        </div>
    </div>
  );
};

export default CounselorAuth;
