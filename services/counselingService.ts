import { Post, Comment, User, Counselor } from '../types';

// Mock Data
let counselors: Counselor[] = [
  // --- 청소년 상담 (10명) ---
  { id: 'c1', name: '이수민', nickname: '수민쌤', introduction: '따뜻한 공감과 지지로 당신의 마음 곁을 함께 걷겠습니다.', birthDate: '1985-03-15', email: 'sumin@example.com', address: '서울시 강남구', contact: '010-1234-5678', specialty: '청소년 상담', bankName: '신한은행', accountNumber: '110123456789', referralCode: 'WELCOME10', referrals: ['c2'], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c7', name: '김민준', nickname: '민준쌤', introduction: '청소년기의 복잡한 마음, 안전한 공간에서 함께 이야기 나눠요.', birthDate: '1991-04-10', email: 'minjun@example.com', address: '서울시 서대문구', contact: '010-1111-2222', specialty: '청소년 상담', bankName: '우리은행', accountNumber: '440111222333', referralCode: 'TEENSPIRIT', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c8', name: '박은지', nickname: '은지쌤', introduction: '학업 스트레스, 친구 관계 고민, 제가 들어드릴게요.', birthDate: '1989-12-05', email: 'eunji@example.com', address: '경기도 수원시', contact: '010-2222-3333', specialty: '청소년 상담', bankName: '국민은행', accountNumber: '220222333444', referralCode: 'STUDYBUDDY', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c9', name: '정현수', nickname: '현수쌤', introduction: '말로 표현하기 힘든 감정들, 차근차근 함께 풀어나가요.', birthDate: '1993-06-20', email: 'hyunsoo@example.com', address: '인천시 남동구', contact: '010-3333-4444', specialty: '청소년 상담', bankName: '하나은행', accountNumber: '330333444555', referralCode: 'FEELINGOOD', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c10', name: '최아름', nickname: '아름쌤', introduction: '여러분의 가능성을 믿어요. 더 나은 내일을 향한 걸음을 응원합니다.', birthDate: '1990-01-30', email: 'areum@example.com', address: '서울시 강동구', contact: '010-4444-5555', specialty: '청소년 상담', bankName: '신한은행', accountNumber: '110444555666', referralCode: 'DREAMHIGH', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c11', name: '윤도현', nickname: '도현쌤', introduction: '방황해도 괜찮아요. 길을 잃은 마음의 나침반이 되어드릴게요.', birthDate: '1987-11-11', email: 'dohyun@example.com', address: '부산시 부산진구', contact: '010-5555-6666', specialty: '청소년 상담', bankName: '농협은행', accountNumber: '660555666777', referralCode: 'COMPASS', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c12', name: '배서아', nickname: '서아쌤', introduction: '가족에게도 말 못 할 고민, 편안하게 털어놓으세요.', birthDate: '1992-08-18', email: 'seoa@example.com', address: '대구시 달서구', contact: '010-6666-7777', specialty: '청소년 상담', bankName: '기업은행', accountNumber: '550666777888', referralCode: 'SECRETPLACE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c13', name: '신유준', nickname: '유준쌤', introduction: '스스로를 더 사랑하고 이해할 수 있도록 돕겠습니다.', birthDate: '1994-02-25', email: 'yujun@example.com', address: '광주시 서구', contact: '010-7777-8888', specialty: '청소년 상담', bankName: '국민은행', accountNumber: '220777888999', referralCode: 'LOVETEEN', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c14', name: '임채원', nickname: '채원쌤', introduction: '그림, 음악 등 다양한 매체로 여러분의 마음을 표현하도록 도와요.', birthDate: '1988-10-03', email: 'chaewon@example.com', address: '대전시 유성구', contact: '010-8888-9999', specialty: '청소년 상담', bankName: '우리은행', accountNumber: '440888999000', referralCode: 'ARTHEART', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c15', name: '한지우', nickname: '지우쌤', introduction: '스마트폰 중독, 게임 문제 등 미디어 사용 습관을 함께 점검해요.', birthDate: '1990-05-12', email: 'jiwoo@example.com', address: '울산시 남구', contact: '010-9999-0000', specialty: '청소년 상담', bankName: '하나은행', accountNumber: '330999000111', referralCode: 'DIGIDETOX', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },

  // --- 부부 상담 (10명) ---
  { id: 'c2', name: '김지혜', nickname: '지혜쌤', introduction: '관계의 어려움, 지혜로운 소통으로 함께 해결해나가요.', birthDate: '1990-11-20', email: 'jihye@example.com', address: '경기도 성남시', contact: '010-2345-6789', specialty: '부부 상담', bankName: '국민은행', accountNumber: '220456789123', referralCode: 'NEWCOUNSEL', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c16', name: '박서연', nickname: '서연쌤', introduction: '두 사람의 마음이 다시 이어지도록, 소통의 다리가 되어 드릴게요.', birthDate: '1986-08-22', email: 'seoyeon@example.com', address: '경기도 고양시', contact: '010-3333-4444', specialty: '부부 상담', bankName: '하나은행', accountNumber: '330123456789', referralCode: 'LOVEBRIDGE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c17', name: '이동건', nickname: '동건쌤', introduction: '갈등의 원인을 깊이 탐색하고, 건강한 해결책을 함께 찾습니다.', birthDate: '1982-04-14', email: 'dongun@example.com', address: '서울시 송파구', contact: '010-4444-5555', specialty: '부부 상담', bankName: '신한은행', accountNumber: '110987654321', referralCode: 'TOGETHER4EVER', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  // FIX: Escaped inner single quotes in the 'introduction' string to prevent a syntax error.
  { id: 'c18', name: '정윤아', nickname: '윤아쌤', introduction: '서로 다른 \'우리\'가 되어가는 여정을 지지하고 응원합니다.', birthDate: '1988-09-01', email: 'yoona@example.com', address: '부산시 수영구', contact: '010-5555-6666', specialty: '부부 상담', bankName: '기업은행', accountNumber: '550112233445', referralCode: 'WEAREONE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c19', name: '최민호', nickname: '민호쌤', introduction: '성격 차이, 재정 문제, 육아 갈등 등 현실적인 고민을 다룹니다.', birthDate: '1985-02-28', email: 'minho@example.com', address: '대구시 북구', contact: '010-6666-7777', specialty: '부부 상담', bankName: '농협은행', accountNumber: '660554433221', referralCode: 'REALCOUPLE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c20', name: '강소희', nickname: '소희쌤', introduction: '감정적인 대화가 아닌, 성숙한 대화를 나누는 법을 코칭합니다.', birthDate: '1991-07-15', email: 'sohee@example.com', address: '인천시 부평구', contact: '010-7777-8888', specialty: '부부 상담', bankName: '우리은행', accountNumber: '440789012345', referralCode: 'TALKTALK', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c21', name: '한태준', nickname: '태준쌤', introduction: '위기의 부부를 위한 심층 상담, 관계 회복의 전문가입니다.', birthDate: '1980-03-03', email: 'taejun@example.com', address: '서울시 용산구', contact: '010-8888-9999', specialty: '부부 상담', bankName: '하나은행', accountNumber: '330678901234', referralCode: 'CRISISCARE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c22', name: '유하영', nickname: '하영쌤', introduction: '재혼 가정, 국제 부부 등 다양한 형태의 파트너십을 이해합니다.', birthDate: '1989-05-20', email: 'hayoung@example.com', address: '경기도 용인시', contact: '010-9999-0000', specialty: '부부 상담', bankName: '국민은행', accountNumber: '220901234567', referralCode: 'NEWFAMILY', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c23', name: '오세훈', nickname: '세훈쌤', introduction: '다시 설렘을 찾고 싶으신가요? 관계 개선 프로그램을 제안합니다.', birthDate: '1987-12-12', email: 'sehun@example.com', address: '서울시 강서구', contact: '010-0000-1111', specialty: '부부 상담', bankName: '신한은행', accountNumber: '110000111222', referralCode: 'RELOVE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c24', name: '문채영', nickname: '채영쌤', introduction: '결혼 전 예비부부를 위한 상담도 진행합니다. 행복한 시작을 준비하세요.', birthDate: '1992-10-10', email: 'chaeyoung@example.com', address: '광주시 광산구', contact: '010-1111-2222', specialty: '부부 상담', bankName: '기업은행', accountNumber: '550111222333', referralCode: 'PREPCOUPLE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },

  // --- 진로 상담 (10명) ---
  { id: 'c3', name: '박현우', nickname: '현우쌤', introduction: '당신의 잠재력을 발견하고 원하는 미래를 설계하도록 돕습니다.', birthDate: '1988-07-01', email: 'hyunwoo@example.com', address: '인천시 연수구', contact: '010-3456-7890', specialty: '진로 상담', bankName: '하나은행', accountNumber: '330789123456', referralCode: 'GROWTOGETHER', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c25', name: '안수진', nickname: '수진쌤', introduction: '이직, 전직, 퇴사 고민, 커리어의 전환점에서 함께하겠습니다.', birthDate: '1985-09-17', email: 'sujin@example.com', address: '서울시 마포구', contact: '010-1212-3434', specialty: '진로 상담', bankName: '국민은행', accountNumber: '220121234345', referralCode: 'NEWJOB', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c26', name: '송재민', nickname: '재민쌤', introduction: '좋아하는 일과 잘하는 일 사이에서 길을 찾는 당신을 위한 안내자.', birthDate: '1990-03-22', email: 'jaemin@example.com', address: '경기도 분당구', contact: '010-3434-5656', specialty: '진로 상담', bankName: '우리은행', accountNumber: '440343456567', referralCode: 'FINDPATH', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c27', name: '윤지아', nickname: '지아쌤', introduction: '직무 스트레스, 번아웃 증후군, 건강한 직장 생활을 되찾도록 돕습니다.', birthDate: '1989-11-08', email: 'jia@example.com', address: '서울시 영등포구', contact: '010-5656-7878', specialty: '진로 상담', bankName: '신한은행', accountNumber: '110565678789', referralCode: 'WORKLIFE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c28', name: '백승호', nickname: '승호쌤', introduction: '나만의 강점을 발견하고, 차별화된 커리어 포트폴리오를 만듭니다.', birthDate: '1987-01-19', email: 'seungho@example.com', address: '부산시 해운대구', contact: '010-7878-9090', specialty: '진로 상담', bankName: '하나은행', accountNumber: '330787890901', referralCode: 'MYSTRENGTH', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c29', name: '조은솔', nickname: '은솔쌤', introduction: '대학생, 취업준비생을 위한 맞춤형 진로 설계 전문가입니다.', birthDate: '1994-04-05', email: 'eunsol@example.com', address: '서울시 관악구', contact: '010-9090-1212', specialty: '진로 상담', bankName: '농협은행', accountNumber: '660909012123', referralCode: 'FIRSTJOB', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c30', name: '하동훈', nickname: '동훈쌤', introduction: '경력 단절 후 새로운 시작을 두려워 마세요. 당신의 도전을 응원합니다.', birthDate: '1983-08-30', email: 'donghoon@example.com', address: '경기도 일산', contact: '010-1234-4321', specialty: '진로 상담', bankName: '기업은행', accountNumber: '550123443210', referralCode: 'RESTART', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c31', name: '서예진', nickname: '예진쌤', introduction: '창업, 프리랜서 등 나만의 길을 가려는 분들을 위한 멘토가 되어드립니다.', birthDate: '1991-06-16', email: 'yejin@example.com', address: '서울시 성동구', contact: '010-4321-5432', specialty: '진로 상담', bankName: '국민은행', accountNumber: '220432154321', referralCode: 'MYWAY', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c32', name: '류정우', nickname: '정우쌤', introduction: '성취와 만족, 두 마리 토끼를 잡는 커리어 플래닝을 도와드립니다.', birthDate: '1986-10-25', email: 'jungwoo@example.com', address: '인천시 송도', contact: '010-5432-6543', specialty: '진로 상담', bankName: '신한은행', accountNumber: '110543265432', referralCode: 'SUCCESS', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c33', name: '표지민', nickname: '지민쌤', introduction: '직장 내 리더십, 조직 관리의 어려움을 겪는 분들을 위한 코칭 전문가.', birthDate: '1984-07-07', email: 'jimin@example.com', address: '서울시 서초구', contact: '010-6543-7654', specialty: '진로 상담', bankName: '우리은행', accountNumber: '440654376543', referralCode: 'LEADERSHIP', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },

  // --- 자존감 (10명) ---
  { id: 'c4', name: '최유진', nickname: '유진쌤', introduction: '혼란스러운 마음을 정리하고, 나다운 삶을 찾도록 돕겠습니다.', birthDate: '1992-05-25', email: 'yujin@example.com', address: '부산시 해운대구', contact: '010-4567-8901', specialty: '자존감', bankName: '우리은행', accountNumber: '440123456789', referralCode: 'SELFESTEEM', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c34', name: '강지안', nickname: '지안쌤', introduction: '스스로를 비난하는 목소리를 멈추고, 따뜻한 위로를 건네는 법을 배워요.', birthDate: '1993-01-15', email: 'jian@example.com', address: '서울시 강남구', contact: '010-7654-3210', specialty: '자존감', bankName: '하나은행', accountNumber: '330765432109', referralCode: 'BEKIND', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c35', name: '문성민', nickname: '성민쌤', introduction: '타인의 시선에서 자유로워지는 연습, 제가 함께 할게요.', birthDate: '1988-03-12', email: 'sungmin@example.com', address: '경기도 화성시', contact: '010-3210-9876', specialty: '자존감', bankName: '국민은행', accountNumber: '220321098765', referralCode: 'BEFREE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c36', name: '허유나', nickname: '유나쌤', introduction: '완벽하지 않아도 괜찮아요. 당신의 존재 자체로 소중합니다.', birthDate: '1991-09-09', email: 'yuna.heo@example.com', address: '대구시 중구', contact: '010-9876-5432', specialty: '자존감', bankName: '신한은행', accountNumber: '110987654321', referralCode: 'IMOKAY', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c37', name: '나도윤', nickname: '도윤쌤', introduction: '과거의 상처가 현재의 나를 붙잡고 있다면, 이제는 놓아줄 시간입니다.', birthDate: '1987-05-02', email: 'doyoon@example.com', address: '서울시 종로구', contact: '010-5432-1098', specialty: '자존감', bankName: '기업은행', accountNumber: '550543210987', referralCode: 'LETITGO', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c38', name: '손예리', nickname: '예리쌤', introduction: '거절하는 것을 두려워 마세요. 건강한 경계를 세우도록 돕습니다.', birthDate: '1994-08-28', email: 'yeri@example.com', address: '인천시 계양구', contact: '010-1098-7654', specialty: '자존감', bankName: '우리은행', accountNumber: '440109876543', referralCode: 'SAYNO', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c39', name: '위하늘', nickname: '하늘쌤', introduction: '나를 사랑하는 작은 습관부터 함께 만들어가요.', birthDate: '1990-12-24', email: 'haneul@example.com', address: '경기도 평택시', contact: '010-7654-3210', specialty: '자존감', bankName: '농협은행', accountNumber: '660765432109', referralCode: 'HABITLOVE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c40', name: '전태양', nickname: '태양쌤', introduction: '당신 안에 숨겨진 빛을 발견하도록 돕는 거울이 되어드릴게요.', birthDate: '1986-06-01', email: 'taeyang@example.com', address: '부산시 동래구', contact: '010-3210-9876', specialty: '자존감', bankName: '하나은행', accountNumber: '330321098765', referralCode: 'SHINING', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c41', name: '홍가은', nickname: '가은쌤', introduction: '실수와 실패는 성장의 과정일 뿐, 자책하지 않도록 지지합니다.', birthDate: '1992-02-14', email: 'gaeun@example.com', address: '서울시 노원구', contact: '010-9876-5432', specialty: '자존감', bankName: '국민은행', accountNumber: '220987654321', referralCode: 'GROWING', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c42', name: '엄지원', nickname: '지원쌤', introduction: '몸과 마음은 연결되어 있습니다. 바디 포지티브 상담을 진행합니다.', birthDate: '1989-10-18', email: 'jiwon@example.com', address: '경기도 안산시', contact: '010-5432-1098', specialty: '자존감', bankName: '신한은행', accountNumber: '110543210987', referralCode: 'BODYLOVE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },

  // --- 우울/불안 (10명) ---
  { id: 'c5', name: '정다빈', nickname: '다빈쌤', introduction: '불안과 우울의 터널을 지나, 편안한 일상으로 돌아갈 수 있도록 함께하겠습니다.', birthDate: '1989-09-12', email: 'dabin@example.com', address: '대구시 수성구', contact: '010-5678-9012', specialty: '우울/불안', bankName: '기업은행', accountNumber: '550789123456', referralCode: 'FINDSUNSHINE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c43', name: '신동욱', nickname: '동욱쌤', introduction: '끝없는 걱정의 고리를 끊어낼 수 있도록 인지행동치료로 돕습니다.', birthDate: '1984-11-05', email: 'dongwook@example.com', address: '서울시 동작구', contact: '010-1010-2020', specialty: '우울/불안', bankName: '우리은행', accountNumber: '440101020203', referralCode: 'STOPWORRY', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c44', name: '고은별', nickname: '은별쌤', introduction: '무기력 속에 숨겨진 당신의 마음 신호에 귀를 기울입니다.', birthDate: '1991-08-21', email: 'eunbyeol@example.com', address: '경기도 부천시', contact: '010-2020-3030', specialty: '우울/불안', bankName: '하나은행', accountNumber: '330202030304', referralCode: 'LISTENDEEP', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c45', name: '류선우', nickname: '선우쌤', introduction: '공황, 사회불안 등 특정 불안 증상에 대한 전문적인 상담을 제공합니다.', birthDate: '1987-04-16', email: 'sunwoo@example.com', address: '서울시 양천구', contact: '010-3030-4040', specialty: '우울/불안', bankName: '신한은행', accountNumber: '110303040405', referralCode: 'PANICOUT', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c46', name: '천송이', nickname: '송이쌤', introduction: '마음챙김과 명상을 통해 지금, 여기에 머무는 연습을 함께해요.', birthDate: '1990-02-02', email: 'songyi@example.com', address: '제주도 제주시', contact: '010-4040-5050', specialty: '우울/불안', bankName: '농협은행', accountNumber: '660404050506', referralCode: 'MINDFUL', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c47', name: '하진우', nickname: '진우쌤', introduction: '감정의 파도에 휩쓸리지 않고, 조절하는 법을 익힐 수 있습니다.', birthDate: '1986-07-29', email: 'jinwoo@example.com', address: '부산시 남구', contact: '010-5050-6060', specialty: '우울/불안', bankName: '국민은행', accountNumber: '220505060607', referralCode: 'EMOTIONWAVE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c48', name: '안세연', nickname: '세연쌤', introduction: '산후우울증, 육아 스트레스로 힘든 어머님들의 마음을 보듬어드립니다.', birthDate: '1989-03-25', email: 'seyeon@example.com', address: '경기도 시흥시', contact: '010-6060-7070', specialty: '우울/불안', bankName: '기업은행', accountNumber: '550606070708', referralCode: 'DEARMOM', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c49', name: '황인성', nickname: '인성쌤', introduction: '우울감은 의지의 문제가 아닙니다. 전문적인 도움이 필요하다는 신호입니다.', birthDate: '1983-09-14', email: 'insung@example.com', address: '서울시 은평구', contact: '010-7070-8080', specialty: '우울/불안', bankName: '우리은행', accountNumber: '440707080809', referralCode: 'NOTYOURFAULT', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c50', name: '도해인', nickname: '해인쌤', introduction: '당신의 이야기를 안전하게 들어줄 단 한 사람이 필요하다면, 저를 찾아주세요.', birthDate: '1993-11-30', email: 'haein@example.com', address: '대전시 서구', contact: '010-8080-9090', specialty: '우울/불안', bankName: '하나은행', accountNumber: '330808090901', referralCode: 'SAFEHERE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c51', name: '마동현', nickname: '동현쌤', introduction: '외상 후 스트레스(PTSD) 전문, 트라우마의 고통에서 벗어나도록 돕겠습니다.', birthDate: '1985-01-20', email: 'donghyun.ma@example.com', address: '서울시 중랑구', contact: '010-9090-0101', specialty: '우울/불안', bankName: '신한은행', accountNumber: '110909001012', referralCode: 'TRAUMACARE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },

  // --- 대인관계 (10명) ---
  { id: 'c6', name: '강태오', nickname: '태오쌤', introduction: '사람들 속에서 편안해지는 법, 건강한 관계 맺기를 도와드립니다.', birthDate: '1987-02-28', email: 'taeoh@example.com', address: '서울시 마포구', contact: '010-6789-0123', specialty: '대인관계', bankName: '농협은행', accountNumber: '660456789123', referralCode: 'RELATIONSHIP', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c52', name: '김나리', nickname: '나리쌤', introduction: '친구, 동료, 가족과의 갈등, 관계의 매듭을 함께 풀어가요.', birthDate: '1990-08-08', email: 'nari@example.com', address: '경기도 안양시', contact: '010-0123-4567', specialty: '대인관계', bankName: '국민은행', accountNumber: '220012345678', referralCode: 'CONNECT', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c53', name: '이재훈', nickname: '재훈쌤', introduction: '사회생활이 어려운 당신을 위한 소통 기술 트레이너.', birthDate: '1986-05-19', email: 'jaehoon@example.com', address: '서울시 강서구', contact: '010-4567-8901', specialty: '대인관계', bankName: '우리은행', accountNumber: '440456789012', referralCode: 'SOCIALSKILL', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c54', name: '박채은', nickname: '채은쌤', introduction: '애착유형 검사를 통해 나의 관계 패턴을 이해하고 개선합니다.', birthDate: '1992-11-23', email: 'chaeeun@example.com', address: '부산시 동구', contact: '010-8901-2345', specialty: '대인관계', bankName: '하나은행', accountNumber: '330890123456', referralCode: 'ATTACHMENT', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c55', name: '정태민', nickname: '태민쌤', introduction: '혼자가 편하지만 외로운 당신, 소속감과 유대감을 되찾도록 돕습니다.', birthDate: '1988-01-07', email: 'taemin@example.com', address: '인천시 서구', contact: '010-2345-6789', specialty: '대인관계', bankName: '신한은행', accountNumber: '110234567890', referralCode: 'BELONGING', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c56', name: '최수아', nickname: '수아쌤', introduction: '모든 사람에게 좋은 사람이 될 필요는 없어요. 나를 지키는 관계 맺기.', birthDate: '1993-04-12', email: 'suah@example.com', address: '서울시 성북구', contact: '010-6789-0123', specialty: '대인관계', bankName: '기업은행', accountNumber: '550678901234', referralCode: 'PROTECTME', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c57', name: '윤하준', nickname: '하준쌤', introduction: '이별의 아픔, 관계의 상실을 건강하게 애도하는 과정을 함께합니다.', birthDate: '1987-09-28', email: 'hajun@example.com', address: '대구시 달성군', contact: '010-0123-4567', specialty: '대인관계', bankName: '농협은행', accountNumber: '660012345678', referralCode: 'HEALING', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c58', name: '배주희', nickname: '주희쌤', introduction: '말 한마디에 상처받는 당신, 더 단단한 마음 근육을 키워나가요.', birthDate: '1991-02-18', email: 'joohee@example.com', address: '경기도 광명시', contact: '010-4567-8901', specialty: '대인관계', bankName: '국민은행', accountNumber: '220456789012', referralCode: 'STRONGER', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c59', name: '신정혁', nickname: '정혁쌤', introduction: '직장 내 정치, 갑질 문제로 소진된 당신의 마음을 돌봅니다.', birthDate: '1985-10-10', email: 'junghyuk@example.com', address: '서울시 구로구', contact: '010-8901-2345', specialty: '대인관계', bankName: '우리은행', accountNumber: '440890123456', referralCode: 'OFFICECARE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
  { id: 'c60', name: '임나영', nickname: '나영쌤', introduction: '새로운 사람을 만나는 것이 두려운 당신을 위한 사회불안 극복 프로그램.', birthDate: '1994-07-22', email: 'nayoung@example.com', address: '울산시 중구', contact: '010-2345-6789', specialty: '대인관계', bankName: '하나은행', accountNumber: '330234567890', referralCode: 'MEWPEOPLE', referrals: [], agreedToTerms: true, paymentStatus: 'completed' },
];

let users: User[] = [
  { id: 'u1', name: '고민많은학생', email: 'student@example.com' },
  { id: 'u2', name: '지친직장인', email: 'worker@example.com' },
];

let posts: Post[] = [
  {
    id: 'p1',
    title: '요즘 너무 무기력하고 지쳐요',
    content: '안녕하세요. 최근에 직장을 옮겼는데, 새로운 환경에 적응하는 게 너무 힘드네요. 매일 아침 일어나는 것부터가 고역이고, 주말에도 아무것도 하고 싶지 않아요. 예전에는 활기찼는데, 요즘은 웃을 일도 없고 계속 가라앉는 기분입니다. 제가 이상한 걸까요?',
    author: users[1],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    comments: [],
  },
  {
    id: 'p2',
    title: '진로 문제 때문에 부모님과 계속 부딪혀요',
    content: '저는 제가 하고 싶은 일이 있는데, 부모님께서는 안정적인 직업을 원하세요. 부모님을 실망시켜드리고 싶지 않지만, 제 꿈을 포기하고 싶지도 않아요. 대화를 시도해봐도 항상 같은 결론으로 끝나서 너무 답답하고 외로워요. 어떻게 해야 할지 모르겠습니다.',
    author: users[0],
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    comments: [],
  },
];

// --- Counselor Functions ---

export const getAllCounselors = (): Counselor[] => {
  return [...counselors];
};

export const getCounselorByCode = (code: string): Counselor | undefined => {
  return counselors.find(c => c.referralCode === code || c.name === code);
};

export const getCounselorById = (id: string): Counselor | undefined => {
    return counselors.find(c => c.id === id);
};

export const createCounselor = (data: Omit<Counselor, 'id' | 'referralCode' | 'referrals' | 'paymentStatus'>, referralCode?: string): Counselor => {
  const newCounselor: Counselor = {
    id: `c${counselors.length + 1}`,
    ...data,
    introduction: '새로운 파트너, 공감학교와 함께합니다.', // 기본 소개 문구
    referralCode: `COUNSEL${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    referrals: [],
    paymentStatus: 'pending',
  };
  counselors.push(newCounselor);

  if (referralCode) {
    const referringCounselor = counselors.find(c => c.referralCode === referralCode);
    if (referringCounselor) {
      referringCounselor.referrals.push(newCounselor.id);
    }
  }
  return newCounselor;
};


// --- Post & Comment Functions ---

export const getAllPosts = (): Post[] => {
  return [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getPostById = (id: string): Post | undefined => {
    return posts.find(p => p.id === id);
}

export const addPost = (title: string, content: string, author: User): Post => {
  const newPost: Post = {
    id: `p${Date.now()}`,
    title,
    content,
    author,
    createdAt: new Date().toISOString(),
    comments: [],
  };
  posts.push(newPost);
  return newPost;
};

export const addComment = (postId: string, content: string, authorName: string, isAI: boolean): Comment | undefined => {
  const post = posts.find(p => p.id === postId);
  if (post) {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      content,
      author: authorName,
      createdAt: new Date().toISOString(),
      isAI,
    };
    // To keep demo data fresh, let's not add duplicate AI comments on initialization
    if (isAI && post.comments.some(c => c.author === authorName)) {
        return post.comments.find(c => c.author === authorName);
    }
    post.comments.push(newComment);
    post.comments.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return newComment;
  }
  return undefined;
};