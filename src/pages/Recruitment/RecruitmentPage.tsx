import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Mail, Phone, MapPin, CalendarDays, ChevronDown,
  Cpu, Dna, ShieldCheck, FileText, Users, Sparkles,
} from 'lucide-react'; // 아이콘 사용을 위해 import 필요

// 모집 공고 데이터 (공고가 끝나면 noticeOpen 초기값을 false로 두거나 패널을 제거)
const NOTICE = {
  title: '연구원(박사과정) 및 박사후연구원(Post-doc) 모집 공고',
  org: '상명대학교 Intelligent Computing & Security Research Institute',
  intro:
    'AI·바이오 융합 연구를 함께 수행할 연구원(박사과정)과 박사후연구원을 모집합니다. ' +
    '본 연구실은 한국생명공학연구원·독성과학연구소와 협력하여 AI-Ready 바이오 데이터 구축 및 AI 활용 연구를, ' +
    '한국식품연구원과 K-NAVI 기능성 플랫폼 연구를 수행하고 있습니다.',
};

const POSITIONS = [
  { label: '연구원', target: '박사과정 (석사학위 소지자, 입학 예정자 포함)' },
  { label: '박사후연구원 (Post-doc)', target: '박사학위 취득자 또는 취득 예정자' },
];

const TASKS = [
  {
    no: '①',
    org: '한국생명공학연구원',
    title: '장내 마이크로바이옴 데이터 기반 AI-Ready 데이터셋 구축 및 연구 지원 AI 에이전트 개발',
    items: [
      '장내 마이크로바이옴 데이터 기반 AI-Ready 데이터셋 구축',
      '연구자의 데이터 분석과 연구를 지원하는 AI 에이전트 개발',
    ],
  },
  {
    no: '②',
    org: '독성과학연구소',
    title: '신약 독성 예측을 위한 전사체 AI-ready 데이터셋 구축 및 PoC 검증',
    items: [
      '신약 독성 예측을 위한 전사체 AI-ready 데이터셋 구축',
      '구축한 데이터셋을 활용한 AI 모델 PoC(개념 검증)',
    ],
  },
  {
    no: '③',
    org: '',
    title: 'CV 기반 딥러닝 모델 연구 및 NPU 관련 모델 최적화',
    items: [],
  },
];

const FIELDS = [
  { icon: Cpu, name: 'AI', desc: '딥러닝, 데이터 기반 모델링, AI 에이전트' },
  { icon: Dna, name: 'Bio', desc: '마이크로바이옴, 전사체, 바이오 AI·패턴인식' },
  { icon: ShieldCheck, name: 'Security', desc: '데이터 보안 및 멀티미디어 보안' },
];

const DUTIES = [
  '바이오 데이터 수집·전처리·품질 관리 및 AI-Ready 데이터셋 구축',
  'AI 모델 및 연구 지원 에이전트 개발·검증',
  '과제 수행 결과의 논문 작성, 학회 발표, 보고서 작성',
  '협력 기관 및 연구실 구성원과의 공동 연구',
];

const REQUIREMENTS = [
  '연구 과제 수행에 성실히 참여할 수 있는 분',
  '협업과 소통에 적극적인 분',
];

const SUPPORT = [
  '연구 인건비 지원',
  'NVIDIA H200 · RTX 6000 GPU 서버 등 고성능 연구 인프라',
  '개인별 연구 공간 제공',
  '국제학회 참가 지원 (석·박사과정)',
  '기업 연계 산학 프로젝트 및 공동 연구 참여',
  '야간 연구 시 석식 및 간식 지원',
];

const SCHEDULE = [
  { icon: CalendarDays, label: '모집 기간', value: '2026. 12. 2(수) ~ 2027. 1. 14(목)' },
  { icon: FileText, label: '접수 방법', value: '이력서(자유 양식)와 연구 계획서를 이메일로 제출' },
  { icon: Users, label: '선발 절차', value: '서류 검토 후 면담 · 상시 개별 상담 가능' },
  { icon: MapPin, label: '장소', value: '미래백년관 R320호' },
];

const NOTICE_CONTACT = {
  name: '황경화',
  role: '학술연구교수',
  phone: '010-8675-4448',
  emails: ['hwa@smu.ac.kr', 'hoi7i@naver.com'],
};

const NoticeSection = ({ no, title, children }: { no: number; title: string; children: ReactNode }) => (
  <div>
    <div className="flex items-center gap-3 mb-5">
      <span className="w-7 h-7 shrink-0 rounded-lg bg-[#263A77]/40 border border-[#4dabf7]/30 flex items-center justify-center text-[#4dabf7] text-xs font-bold">
        {no}
      </span>
      <h4 className="text-lg font-bold text-white">{title}</h4>
    </div>
    {children}
  </div>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="flex items-start text-gray-400 text-sm leading-relaxed">
        <span className="mr-3 text-[#4dabf7]">―</span>
        {item}
      </li>
    ))}
  </ul>
);

const RecruitmentPage = () => {
  const [noticeOpen, setNoticeOpen] = useState(true);

  // 연락처 정보 데이터화
  const contacts = [
    { name: "Prof. Jongwon Kim", email: "jwkim@smu.ac.kr", role: "Professor" },
    { name: "Prof. Daesik Jung", email: "jungsoft97@smu.ac.kr", role: "Professor" },
    { name: "Kyeongmin Jeon", email: "wjsrudals69@naver.com", role: "Lab Leader" },
  ];

  return (
    <div className="w-full bg-[#0f1420] pt-32 pb-24 min-h-screen text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        {/* 1. Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-[#4dabf7] font-semibold tracking-widest uppercase text-lg mb-3">Join Our Team</h2>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-white">
            Recruitment
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            With IC&SRI, we are recruiting passionate researchers<br className="hidden md:block"/>
            to build the future of artificial intelligence.
          </p>

          {/* Now Recruiting 토글 버튼 */}
          <button
            onClick={() => setNoticeOpen((v) => !v)}
            aria-expanded={noticeOpen}
            className="group mt-10 inline-flex items-center gap-3 px-6 py-3 !rounded-full !bg-[#4dabf7]/10 hover:!bg-[#4dabf7]/20 !border !border-[#4dabf7]/40 hover:!border-[#4dabf7]/70 transition-all duration-300"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#4dabf7] opacity-75 animate-ping"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4dabf7]"></span>
            </span>
            <span className="font-semibold text-[#4dabf7] tracking-wide">Now Recruiting</span>
            <span className="hidden sm:inline text-xs text-gray-400">박사과정 · Post-doc</span>
            <ChevronDown
              size={18}
              className={`text-[#4dabf7] transition-transform duration-300 ${noticeOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* 1-1. 모집 공고 패널 */}
        {noticeOpen && (
          <div className="mb-20 bg-[#151b2b] rounded-3xl border border-[#4dabf7]/20 overflow-hidden text-left">
            {/* 공고 헤더 */}
            <div className="bg-gradient-to-r from-[#1a2333] to-[#151b2b] px-8 md:px-12 py-10 border-b border-white/5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4dabf7]/15 border border-[#4dabf7]/30 text-[#4dabf7] text-xs font-bold tracking-wider mb-5">
                <Sparkles size={12} /> NOW RECRUITING
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-snug">{NOTICE.title}</h3>
              <p className="text-[#4dabf7] text-sm font-medium mb-6">{NOTICE.org}</p>
              <p className="text-gray-400 leading-relaxed max-w-4xl">{NOTICE.intro}</p>
            </div>

            {/* 공고 본문 */}
            <div className="px-8 md:px-12 py-10 space-y-12">
              <NoticeSection no={1} title="모집 분야 및 대상">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {POSITIONS.map((p) => (
                    <div key={p.label} className="bg-[#0f1420]/60 border border-white/10 rounded-xl p-5">
                      <p className="text-white font-semibold mb-1.5">{p.label}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">{p.target}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                  AI, 데이터 분석, 생명과학, 바이오정보, 독성학 등 관련 분야 경험자를 우대하며,{' '}
                  <span className="text-[#4dabf7]">Computer Vision 연구자</span>를 우대합니다.
                </p>
              </NoticeSection>

              <NoticeSection no={2} title="수행 과제">
                <div className="space-y-4">
                  {TASKS.map((t) => (
                    <div key={t.no} className="bg-[#0f1420]/60 border border-white/10 rounded-xl p-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[#4dabf7] font-bold">{t.no}</span>
                        <p className="text-white font-medium flex-1 min-w-[12rem]">{t.title}</p>
                        {t.org && (
                          <span className="px-2.5 py-1 rounded-full bg-[#263A77]/30 border border-[#263A77]/50 text-[#4dabf7] text-xs whitespace-nowrap">
                            {t.org}
                          </span>
                        )}
                      </div>
                      {t.items.length > 0 && (
                        <div className="pl-7 pt-3">
                          <Bullets items={t.items} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </NoticeSection>

              <NoticeSection no={3} title="주요 연구 분야">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {FIELDS.map((f) => (
                    <div
                      key={f.name}
                      className="group bg-[#0f1420]/60 border border-white/10 rounded-xl p-5 hover:border-[#4dabf7]/40 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1c2536] flex items-center justify-center text-[#4dabf7] mb-4 group-hover:scale-110 transition-transform">
                        <f.icon size={20} />
                      </div>
                      <p className="text-white font-semibold mb-1.5">{f.name}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </NoticeSection>

              <NoticeSection no={4} title="담당 업무">
                <Bullets items={DUTIES} />
              </NoticeSection>

              <NoticeSection no={5} title="자격 요건">
                <Bullets items={REQUIREMENTS} />
                <p className="mt-4 text-sm text-gray-500">
                  * 관련 분야 논문 게재 또는 프로젝트 수행 경험자 우대
                </p>
              </NoticeSection>

              <NoticeSection no={6} title="연구 환경 및 지원">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                  <Bullets items={SUPPORT.slice(0, 3)} />
                  <Bullets items={SUPPORT.slice(3)} />
                </div>
                <p className="mt-4 text-sm text-gray-500">* 연봉: 협의 후 결정</p>
              </NoticeSection>

              <NoticeSection no={7} title="모집 일정 및 방법">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SCHEDULE.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start gap-4 bg-[#0f1420]/60 border border-white/10 rounded-xl p-5"
                    >
                      <div className="w-10 h-10 shrink-0 rounded-lg bg-[#1c2536] flex items-center justify-center text-[#4dabf7]">
                        <row.icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{row.label}</p>
                        <p className="text-sm text-gray-300 leading-relaxed">{row.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </NoticeSection>

              <NoticeSection no={8} title="문의">
                <div className="bg-[#0f1420]/60 border border-white/10 rounded-xl p-6">
                  <p className="text-white font-semibold">
                    {NOTICE_CONTACT.name}
                    <span className="ml-2 text-sm font-normal text-gray-500">{NOTICE_CONTACT.role}</span>
                  </p>
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                    <a
                      href={`tel:${NOTICE_CONTACT.phone.replace(/-/g, '')}`}
                      className="flex items-center gap-2 text-gray-400 text-sm font-mono hover:text-[#4dabf7] transition-colors"
                    >
                      <Phone size={15} /> {NOTICE_CONTACT.phone}
                    </a>
                    {NOTICE_CONTACT.emails.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="flex items-center gap-2 text-gray-400 text-sm font-mono hover:text-[#4dabf7] transition-colors"
                      >
                        <Mail size={15} /> {em}
                      </a>
                    ))}
                  </div>
                </div>
              </NoticeSection>
            </div>
          </div>
        )}
        
        {/* 2. Open Positions Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {/* Undergraduate Card */}
          <div className="group relative bg-[#151b2b] rounded-3xl p-8 md:p-10 border border-white/5 hover:border-[#4dabf7]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#263A77]/10">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-6xl font-bold text-white">00</span>
            </div>
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-[#263A77]/30 text-[#4dabf7] text-xs font-bold tracking-wider mb-6 border border-[#263A77]/50">
                Undergraduate
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">학부 과정</h3>
              <p className="text-gray-500 mb-8 text-sm">Undergraduate Student</p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Qualification</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> 프로그래밍 기초 지식
                    </li>
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> 인공지능 기초 지식
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* M.S. Student Card */}
          <div className="group relative bg-[#151b2b] rounded-3xl p-8 md:p-10 border border-white/5 hover:border-[#4dabf7]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#263A77]/10">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-6xl font-bold text-white">01</span>
            </div>
            
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-[#263A77]/30 text-[#4dabf7] text-xs font-bold tracking-wider mb-6 border border-[#263A77]/50">
                MASTER'S
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">석사 과정</h3>
              <p className="text-gray-500 mb-8 text-sm">M.S. Student</p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Qualification</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> Python, C 프로그래밍 구현 능력
                    </li>
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> Deep Learning / Machine Learning 기초 지식
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Ph.D. Student Card */}
          <div className="group relative bg-[#151b2b] rounded-3xl p-8 md:p-10 border border-white/5 hover:border-[#4dabf7]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#263A77]/10">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
               <span className="text-6xl font-bold text-white">02</span>
            </div>

            <div className="relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-[#263A77]/30 text-[#4dabf7] text-xs font-bold tracking-wider mb-6 border border-[#263A77]/50">
                PH.D.
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">박사 과정</h3>
              <p className="text-gray-500 mb-8 text-sm">Ph.D. Student</p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Qualification</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> 관련 분야 석사 학위 소지자
                    </li>
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> 국제 학회/저널 논문 게재 경험
                    </li>
                    <li className="flex items-start text-gray-400 text-sm">
                      <span className="mr-3 text-[#4dabf7]">―</span> 독립적인 연구 프로젝트 수행 가능자
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 3. Apply Section (수정된 부분) */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#1a2333] to-[#151b2b] rounded-3xl border border-white/5 p-8 md:p-12">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
             
             {/* Left Column: Description & Contacts */}
             <div>
               <h2 className="text-3xl font-bold mb-4 text-white">How to Apply</h2>
               <p className="text-gray-400 leading-relaxed mb-8">
                 관심 있는 학생은 아래 이메일로 서류를 제출해주세요.<br/>
                 검토 후 개별적으로 면담 일정을 안내해 드리겠습니다.
               </p>

               {/* New Contact List Design */}
               <div className="grid grid-cols-1 gap-3">
                 {contacts.map((contact, index) => (
                   <div 
                     key={index} 
                     className="group flex flex-col sm:flex-row sm:items-center justify-between bg-[#0f1420]/60 border border-white/10 rounded-xl p-4 hover:border-[#4dabf7]/50 transition-all duration-300 hover:bg-[#0f1420]"
                   >
                     <div className="flex items-center gap-4 mb-2 sm:mb-0">
                       <div className="w-10 h-10 rounded-lg bg-[#1c2536] flex items-center justify-center text-[#4dabf7] group-hover:scale-110 transition-transform">
                         <Mail size={20} />
                       </div>
                       <div>
                         <p className="text-white font-medium">{contact.name}</p>
                         <p className="text-xs text-gray-500 uppercase tracking-wider">{contact.role}</p>
                       </div>
                     </div>
                     <a 
                       href={`mailto:${contact.email}`} 
                       className="text-gray-400 text-sm font-mono hover:text-[#4dabf7] transition-colors pl-14 sm:pl-0"
                     >
                       {contact.email}
                     </a>
                   </div>
                 ))}
               </div>
             </div>

             {/* Right Column: Required Documents */}
             <div className="lg:border-l border-white/5 lg:pl-12 flex flex-col justify-center">
                <h4 className="text-sm font-semibold text-[#4dabf7] uppercase tracking-wide mb-6">Required Documents</h4>
                <ul className="space-y-4">
                  {[
                    "Resume (이력서)",
                    "Academic Transcript (성적증명서)",
                    "Research Statement (자기소개 및 연구계획)"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center p-4 rounded-xl bg-[#151b2b]/50 border border-white/5 text-gray-300">
                      <div className="w-2 h-2 rounded-full bg-[#4dabf7] mr-4 shadow-[0_0_10px_#4dabf7]"></div>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default RecruitmentPage;