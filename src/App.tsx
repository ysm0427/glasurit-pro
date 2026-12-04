// src/App.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Sliders, Trash2, Plus, X, Maximize, Beaker, Sun, Target, Edit3, CheckCircle, MessageSquare, Send, Save, RefreshCw, Camera, AlertTriangle, Image as ImageIcon, Cloud, Layers, ChevronDown, ChevronUp, BookOpen, Share2, Zap, Search, FileSpreadsheet, History, Mail, Code, Calendar, Eye, ThumbsUp, QrCode, Smartphone, Monitor, Link, Check, Users, Lock, ShieldCheck, Briefcase, MapPin, UserCheck, Hash, ChevronLeft, ChevronRight, Loader2, Copy, Calculator, LogOut, Crown, BarChart3, Printer, HelpCircle, Activity, Shield, Palette } from 'lucide-react';
import { TONER_DB, shortcuts, PEARL_LEVELS, OEM_COLORS } from './tonerDB';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, setDoc, onSnapshot, getDoc } from "firebase/firestore";
import ClearMixer from './components/ClearMixer';
import ClearGuide from './components/ClearGuide';
// Firebase 설정 및 초기화
const firebaseConfig = {
  apiKey: "AIzaSyAaVn1BUqEhBNFLDuCMu9zy2VQpOdGHMvI",
  authDomain: "josek-pro.firebaseapp.com",
  projectId: "josek-pro",
  storageBucket: "josek-pro.firebasestorage.app",
  messagingSenderId: "704984614633",
  appId: "1:704984614633:web:42f263f9ebfcaf68089278",
  measurementId: "G-6T7TJRKH1J"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
if (typeof window !== 'undefined' && !document.querySelector('#tailwind-script')) {
  const script = document.createElement('script');
  script.id = 'tailwind-script';
  script.src = 'https://cdn.tailwindcss.com';
  document.head.appendChild(script);
}

// 🔄 가장 최신 패치(V2.9)의 날짜와 버전을 상단 배지에 자동 연동
const PATCH_HISTORY = [
  {
    version: "V3.4",
    date: "2026.12.04",
    title: "현장 20회+ 최적화 · 전원 무료·무제한 · 관리자 전용 분리 & 엑셀 v16 단가취합 연동 (3사 공통)",
    details: "※ 현장 최적의 적용을 위해 20회 이상 수정·보완을 진행한 버전입니다.\n① 전원 무료·무제한 버전 전환(유료 제한 전면 폐지) 및 최초 입장 시 '주 사용 페인트(안료)' 선택·직접 입력 + 하단 비공식 독립 도구 안내·필수 동의 체크박스 배치\n② 구석 자물쇠 아이콘 관리자 비밀번호 전용 진입 분리, 일반 사용자 UI 100% 유지(관리자 메뉴·모니터링 비노출, 참여자 목록에서 관리자 제외) & 관리자 전용 대시보드(지점 팀 방 현황, 실시간 Active vs 누적 PC·모바일·패드, 누적 접속 횟수·최근 접속 시간)\n③ 모바일·패드 화면 꺼짐(visibilitychange) 및 2.5분 무조작 시 실시간 활성 인원 즉시 제외(localStorage 보존, 화면 복귀 시 자동 복귀) & 쿨타임 기반 접속 로그 기록\n④ 지점별 팀 방 완전 격리(톡방·시편·참여자) 및 작업자 중복 로그인 방지(deviceId 단일 문서·배합 데이터 100% 보존)\n⑤ 차량입고현황_통합관리_2027년_v16.xlsx 연동(글라슈리트 기본값 0원, 뒤 4자리 통합 검색, 수리/교환/시편·판수 자동 인식, 상단 고정 요약, 1L·3L·5L 거래처 단가표 자동 취합 계산기, 월별 추세·총 판수 차트, A4 가로 1장 인쇄) & 초등학생 눈높이 4단계 사용 가이드(총 가격÷총 용량(g) 원리 포함)"
  },
  {
    version: "V3.3",
    date: "2026.12.04",
    title: "월별 차량 입고 현황 + 차량번호 검색기 + 배합 보기 엑셀 복사 개편 (3사 공통)",
    details: "① Step 1 엑셀 기본 양식을 좌측 차량 입고 현황표(A~I열: 등록날짜·차량번호·브랜드/차종·컬러코드·작업내용·특이사항·도료브랜드·총사용량·배합보기)와 우측 차량번호 검색기·월별 요약(K~L열)으로 개편 ② Step 2 복사 시 A~I열 1행 데이터와 브랜드별 총 사용량(숫자 g), 클릭 즉시 해당 조색 Pro로 열리는 배합 보기 하이퍼링크 자동 생성 ③ 작업자 중복 로그인 방지(deviceId 단일 문서·배합 데이터 100% 보존) 통합 검증 완료"
  },
  {
    version: "V3.2",
    date: "2026.12.04",
    title: "작업자 중복 로그인 방지(배합 데이터 100% 보존) & 월별 부자재+페인트 엑셀 양식·수식 개편",
    details: "① deviceId 기반 1인 1문서 단일 관리 및 동일 작업자(이름+지점·공용IP 보조) 중복 로그인 감지 시 이전 기기 forceLogout 전환 ② 중복 로그아웃 시 인증 키만 삭제하여 작성 중이던 배합 데이터 100% 보존 ③ 엑셀 Step 1(A~H열+F열 수식+I~L열 우측 집계표+연분홍 헤더/분류별 색상 서식) 및 Step 2(안료·펄·클리어·희석제 행 단위 복사) 개편"
  },
  {
    version: "V3.1",
    date: "2026.12.03",
    title: "시편 브랜드 구분 · 닉네임 표기 · 워터큐 전용 자료실 및 제작 과정 개편",
    details: "① 3사 공통 시편 게시판에 워터큐·스피스헥커·글라슈리트 브랜드 자동 저장 및 색상 배지·검색 적용 ② 최초 로그인 작업자 이름 입력란 '닉네임 사용 가능' 문구 3사 통일 ③ 워터큐 96종 원문 대조·단축번호(180→Q-0180) 자동이동·전용 기술자료실 4탭 및 스크롤 개선 ④ 제작 과정 다크 테마 통일 및 상단 업데이트 알림 배지 탑재"
  },
  {
    version: "V3.0",
    date: "2026.12.02",
    title: "3사 통합 플랫폼(Water-Q · Spies Hecker · Glasurit) & 공통 톡방 구축",
    details: "노루페인트 워터큐(Water-Q) 신규 구축, 글라슈리트 최신 UI·관리자 승인 이식, 3사 브랜드별 테마(틸그린/레드/블루) 통일 및 원클릭 스위처·1회 승인 프리패스·3사 공통 실시간 톡방·작업자·시편 게시판 통합 동기화 완료"
  },
  {
    version: "V2.9-01",
    date: "2026.11.06",
    title: "[1] 3중 철통 세션 킬러 강화",
    details: "개별 삭제 및 강퇴 시 예외 없는 100% 즉시 강제 튕김(3중 철통 세션 킬러) 패치"
  },
  {
    version: "V2.9-02",
    date: "2026.11.06",
    title: "[2] 기기 간 초고속 연동 작동 복구",
    details: "멀티 디바이스 간 지연 없는 실시간 상태 공유 및 동기화 복구"
  },
  {
    version: "V2.9-03",
    date: "2026.11.06",
    title: "[3] 브랜드 간 상호 전환 게이트 URL 라우팅",
    details: "상단 좌측 헥커 및 글라슈리트 버튼 실제 URL 라우팅 정확한 매핑 연결"
  },
  {
    version: "V2.9-04",
    date: "2026.11.06",
    title: "[4] 시편 게시판 작동 복구",
    details: "현장 데이터와 연동되는 시편 게시판의 등록, 열람, 공유 기능 작동 상태 정상화"
  },
  {
    version: "V2.9-05",
    date: "2026.11.06",
    title: "[5] 패치 히스토리 팝업 인터랙션 연동",
    details: "패치 히스토리 영역 클릭 시 시스템 전체 개편 이력 및 상세 버전 내역 팝업 조회"
  },
  {
    version: "V2.9-06",
    date: "2026.11.06",
    title: "[6] 모바일/PC 레이아웃 시인성 최적화",
    details: "전체 기능 모바일 및 PC 레이아웃 시인성 최적화 및 최종 빌드 검증 완료"
  },
  {
    version: "V2.9-07",
    date: "2026.11.06",
    title: "[7] 시편 게시판 타인 게시물 보안",
    details: "타인 게시물 무단 삭제 방지 및 관리자 비밀번호(****) 입력 프롬프트 연동"
  },
  {
    version: "V2.9-08",
    date: "2026.11.06",
    title: "[8] 톡방 타임스탬프 및 철통 보안 삭제",
    details: "연/월/일 시:분:초 정밀 타임스탬프 표기 및 본인 개별 삭제 / 관리자(****) 전체·개별 삭제 기능"
  },
  {
    version: "V2.9-09",
    date: "2026.11.06",
    title: "[9] 화면 눈 보호 모드 탑재",
    details: "화면 눈 보호 모드 ON/OFF 스위치 탑재 및 스마트 반전 필터 적용"
  },
  {
    version: "V2.7",
    date: "2026.11.04",
    title: "세션 리셋 타이머 & 패치 히스토리 시스템 도입",
    details: "12시간 세션 자동 리셋, 상단 실시간 카운트다운 알림 배지 및 패치 내역 조회 기능 탑재"
  },
  {
    version: "V2.6",
    date: "2026.10.28",
    title: "실시간 접속 작업자 현황 & 마스터 관리 기능 구축",
    details: "파이어베이스 연동 전국 작업자 실시간 접속 명단 공유 및 관리자 전용 일괄 리셋 구현"
  },
  {
    version: "V2.5",
    date: "2026.10.23",
    title: "4대 브랜드 투명(Clear) 가이드 & 캔디 최적화 패치",
    details: "글라슈리트·스피스헥커·시켄스·피피지 4사 클리어코트 TDS 통합 자료실 및 캔디 배합 고도화"
  },
  {
    version: "V2.2",
    date: "2026.10.18",
    title: "PP(분말) 완료 가이드 & 3Coat 펄 수지 계산 정밀화",
    details: "WT·PP·OEM 컬러 통합 검색 DB 구축 및 베이스(20%)·펄(30%) 필수 수지량 자동 합산 적용"
  },
  {
    version: "V2.0",
    date: "2026.10.15",
    title: "조색 Pro 통합 시스템 초기 구축",
    details: "멀티 브랜드 조색 데이터베이스 구축 및 실시간 현장 연동 기반 마련"
  }
];

// 🔄 배열의 첫 번째(최신) 항목을 읽어와 상단 배지에 자동 반영

const LAST_PATCH_DATE = "2026.12.04 (V3.4 현장 20회+ 최적화 · 전원 무료·무제한 · 관리자 분리 · v16 단가취합 연동)";

const GUIDE_IMAGES: Record<string, any[]> = {
  theory: [
    { id: 1, title: '색의 인식과 3원색', desc: '빛의 혼합 / 안료 혼합 원리', url: '/image1.jpg' },
    { id: 2, title: '단색안료 특성', desc: '유기안료와 무기안료의 차이점', url: '/image2.jpg' },
    { id: 3, title: '빛과 안료 상호작용', desc: '솔리드 / 알루미늄 / 간섭펄 반사 원리', url: '/image3.jpg' },
    { id: 15, title: '추가 이론 자료 1', desc: '상세 가이드 페이지 (15)', url: '/image15.jpg' },
  ],
  spectrum: [
    { id: 4, title: '조색제 포스터의 이해', desc: '기호 읽는 법', url: '/image4.jpg' },
    { id: 5, title: '솔리드 포지셔닝 맵', desc: '솔리드 컬러 별 위치도', url: '/image5.jpg' },
    { id: 6, title: '황색/적색 계열도', desc: '명암 및 채도 방향성에 따른 비교', url: '/image6.jpg' },
    { id: 7, title: '청색/녹색/흑색 계열도', desc: '각 계열별 측면/정면 이색 비교', url: '/image7.jpg' },
  ],
  effect: [
    { id: 8, title: '이펙트 포지셔닝 맵', desc: '이펙트 컬러 조색제 별 위치도', url: '/image8.jpg' },
    { id: 9, title: '알루미늄 입자 특성', desc: '콘플레이크 vs 실버달러 형상 비교', url: '/image9.jpg' },
    { id: 10, title: '펄(Pearl) 입자 특성', desc: '천연 마이카 vs 시라릭 펄 현미경', url: '/image10.jpg' },
    { id: 11, title: 'PP펄 (파우더) 특성', desc: 'PP201~PP901 입자 및 현미경 비교', url: '/image11.jpg' },
  ],
  special: [
    { id: 12, title: 'WT386 특성', desc: '측면밝기조정제 명암 변화 원리', url: '/image12.jpg' },
    { id: 13, title: '3코트 컬러 특성', desc: '3코트 도장 및 얼룩 발생 주의사항', url: '/image13.jpg' },
    { id: 14, title: '틴티드 크리어 (Tinted Clear)', desc: '착색 클리어 시스템', url: '/image14.jpg' },
  ]
};

const ALL_GUIDE_IMAGES = [...GUIDE_IMAGES.theory, ...GUIDE_IMAGES.spectrum, ...GUIDE_IMAGES.effect, ...GUIDE_IMAGES.special];
// 스크롤 먹통(잠금) 버그 영구 해결: isAnyModalOpen 관련 useEffect 완전히 삭제 (이 자리에 있던 useEffect 코드를 날렸습니다)

// 국기 표시 헬퍼 컴포넌트 추가
const FlagIcon = ({ country, className = "" }: { country: string, className?: string }) => {
    if (country === 'DE') return <span className={`inline-block ${className}`} title="독일">🇩🇪</span>;
    if (country === 'US') return <span className={`inline-block ${className}`} title="미국">🇺🇸</span>;
    if (country === 'NL') return <span className={`inline-block ${className}`} title="네덜란드">🇳🇱</span>;
    return null;
};

// ==========================================
// 📚 4대 브랜드 교육용 마스터 데이터베이스 (8대 카테고리 비교 차트)
// ==========================================
const EIGHT_CATEGORY_CHART = [
    { cat: "1️⃣ 표준 범용형 (사계절 전천후 메인)", 
      gl: "P-C-20 (Universal)\n• 사계절 안정적인 밸런스\n• 흐름성과 건조 속도 최적화", 
      sp: "HS 8030 / HS 8055\n• 국내 정비공장 부동의 메인\n• 압도적인 두께감과 깊은 광택", 
      sk: "Autoclear Plus HS\n• 시켄스의 상징적 베스트셀러\n• 황변 없는 유리알 극상 투명도", 
      pp: "D8173 (Premium UHS) / D8131\n• PPG 정석 사계절 범용 유광\n• 날씨·온도 구애 없는 유연한 레벨링" },
    { cat: "2️⃣ 저온/자연건조형 (⚠️2026 핵심 트렌드)", 
      gl: "P-C-15 (Air Drying)\n• 20°C 대기 온도 자연 건조 특화\n• 열처리 부스 연료비 극적 절감", 
      sp: "Speed-TEC 8810\n• 60°C 5~10분 / 20°C 30~40분\n• 하이테크 초속건의 대명사", 
      sk: "Aero PC (Aerodry PC)\n• 20°C에서 30~45분 완전 건조\n• 열처리 부스 가스비 최대 70% 절감", 
      pp: "D8177 / D8178 (Low Energy)\n• 20°C 20분대 지촉 / 상온 40분 경화\n• 도막 살오름성과 속도의 밸런스 최적화" },
    { cat: "3️⃣ 프리미엄 초속건형 (작업성+살오름성 보강)", 
      gl: "P-C-22 (Performance)\n• 60°C에서 10~15분 건조\n• 저온 건조 공정 고성능 최적화", 
      sp: "Speed-TEC Ultra 8840 ✨\n• 2026 최신 프리미엄 신제품\n• 초속건+초기 광택 저하 완 완벽 보완", 
      sk: "Aero HD ✨\n• 2026 최신 고성능 초속건\n• 에어로 속도에 묵직한 살오름성 결합", 
      pp: "D8130 (UHS Rapid Clear)\n• 2026 PPG 최신형 속건\n• 열처리 10분 내 완결 및 레벨링 향상" },
    { cat: "4️⃣ 하이엔드 고광택형 (최상위 복원/쇼카 전용)", 
      gl: "P-C-30 (High Gloss)\n• 살오름성 우수, 신차급 외관\n• 수용성 90·100라인과 최고의 궁합", 
      sp: "HS Race 8700\n• 8030의 깊은 광택과 속건의 하이브리드\n• 대형 하이테크 서비스센터 선호", 
      sk: "Autoclear Supreme\n• 최고 등급의 플래그십 UHS\n• 압도적인 웻 룩(Wet-look) 거울광", 
      pp: "D8135 (Deltron UHS)\n• PPG의 전설적인 플래그십\n• 압도적으로 묵직한 살오름성 및 영구 광택" },
    { cat: "5️⃣ 스크래치 방지형 (고경도/수입차 OEM)", 
      gl: "P-C-40 (Scratch Resistant)\n• 자동세차 기스에 강한 고경도 도막\n• 벤츠·BMW 매뉴얼 장기 외관 보존", 
      sp: "SuperCoat 8040 / 8450\n• 유럽 프리미엄 수입차 공식 승인\n• 치밀한 가교 결합의 단단한 도막", 
      sk: "Scratch Resistant\n• 자가 복원력(Reflow) 성분 포함\n• 미세 생활 기스는 열을 받으면 자가 치유", 
      pp: "D8105 (CeramiClear)\n• 세계 최초 나노-세라믹 테크놀로지\n• 벤츠 나노클리어 스펙 공식 대응 (경도 3배)" },
    { cat: "6️⃣ 부분 도장 전용 (스팟 리페어/단품 급건)", 
      gl: "P-C-10 (Fast Drying)\n• 범퍼, 문 1~2판 부분 도장 최적\n• 먼지 타기 전 빠른 지촉 건조", 
      sp: "HS Speed 8650\n• 부분 도장 및 당일 출고 특화\n• 야외·열악한 부스 환경에서도 고효율", 
      sk: "Autoclear Rapid\n• 극단적으로 초기 지촉 건조를 앞당김\n• 도장 후 즉시 조립 및 폴리싱 가능", 
      pp: "D8112 (Express Clear)\n• 범퍼 및 사이드미러 당일 출고 전용\n• 10분 내 지촉 도달로 먼지 하자 최소화" },
    { cat: "7️⃣ 친환경 특화 라인 (탄소 저감 원료/규제)", 
      gl: "P-C-50 (Pioneer) / AraClass\n• 100% 지속 가능 재생 원료 사용\n• 글로벌 탄소 배출 저감 기술 결정체", 
      sp: "EcoB / Biomass 인증제\n• 주요 레진 원료를 바이오 유래\n재생 가능 원료로 점진적 전환 적용", 
      sk: "지속 가능한 솔루션 선언\n• 악조노벨 글로벌 친환경 가이드 준수\n• 휘발성 유기화합물(VOC) 최소화", 
      pp: "Envirobase 연동 로우 VOC\n• 친환경 수용성 베이스 EHP와\n최적 결합하는 저휘발성 기술" },
    { cat: "8️⃣ 무광/반광 시스템 (매트 스타일 순정 대응)", 
      gl: "P-C-92 (완전무광) / P-C-94 (반광)\n• 구형 923-55/58 완벽 대체\n• 이색과 얼룩 없는 균일한 매트 제어", 
      sp: "Matt System 8022 / 8024\n• 두 제품의 믹싱 비율에 따라\n• 순정 무광 광도를 소수점 단위 재현", 
      sk: "Mat / Silk Matt System 2.0\n• 얼룩이나 레진 뭉침(희끗함) 없는 복원\n• 가죽 같은 고급스러운 순정 무광 질감", 
      pp: "D8115 (Matt) / D8117 (Semi)\n• 람보르기니·현대 순정 무광 스펙\n• 백화 현상 없는 0~60% 광도 정밀 재현" }
];
const CLEAR_BRANDS_DATA = [
  {
    id: 'glasurit', name: '🇩🇪 바스프 글라슈리트', short: '글라슈리트', color: 'emerald',
    history: '1888년 시작, 앵무새 마크 / "법과 원칙의 엘리트 공학자"',
    philosophy: '타협 없는 표준화와 친환경 정밀함. 철저한 데이터 공학과 법적 환경 규제 준수를 최우선으로 여기는 엘리트 공학자 사상.',
    oem: '포르쉐 클래식 공식 독점 파트너, 독일 3사(벤츠·BMW) 매뉴얼 복원',
    spec: '수용성 90/100 Line & ProClass 2:1 표준화 시스템 (고농축 마이크로 안료)',
    method: '주제 2 : 경화제 1 + 희석제 10% / 1.5회 연속 도장 (1차 클로즈 코트 후 대기 없이 2차 본칠). 1.3~1.4mm 노즐.',
    strategy: '독일 신차의 얇고 치밀한 오리지널 오렌지 필 텍스처 복원. 재료 소모량을 극한으로 줄여야 하는 정석 매뉴얼 작업.',
    masterTip: '여름철 P-H-410(급건) 사용 시 광 죽음 주의. P-C 시리즈는 고형분이 높아 1.5회 만으로도 충분한 두께(40~60µm)가 나옵니다. 무리하게 두껍게 올리면 오렌지 필 변형이나 흐름 하자가 발생하므로 반드시 박막 유지를 지킬 것.',
    products: [
      { name: 'P-C-30 (High Gloss)', desc: '살오름성 우수, 신차급 외관 / 수용성 90·100라인과 최상의 궁합. 고급 세단, 쇼카 등 최상의 외관 품질.' },
      { name: 'P-C-40 (Scratch Resistant)', desc: '세차 기스 및 외부 오염에 강한 고경도 도막 / 장기 외관 보존. 벤츠, BMW 등 수입차 매뉴얼 대응.' },
      { name: 'P-C-20 (Universal)', desc: '사계절 안정적인 밸런스 / 흐름성 및 건조 속도 최적화. 부분 도장부터 전체 도장까지 사계절 메인 클리어.' },
      { name: 'P-C-15 (Air Drying)', desc: '20°C 대기 온도 자연 건조 특화 / 열처리 부스 연료비 극적 절감. 바이오매스 친환경 원료 적용.' },
      { name: 'P-C-10 (Fast Drying)', desc: '범퍼, 문 1~2판 부분 도장 최적 / 먼지 타기 전 빠른 지촉 건조. 60°C 15~20분 내 완결.' },
      { name: 'P-C-92 (Extra Matt) & P-C-94 (Silk Matt)', desc: '구형 923-55/58 매트 시리즈 완벽 대체. 얼룩 뭉침 제어하여 완성차 무광 스펙 매칭.' },
      { name: 'AraClass A-C-14 (Eco Balance 자연건조)', desc: '지속가능 솔루션(Eco Balance) 자연건조 클리어.' },
      { name: 'AraClass A-C-24 (얼티밋 드라잉)', desc: '수명이 다한 타이어 원료로 화석 원료를 대체해 CO₂ 최대 40% 저감. 아우디 F1 R26 도장 보호용.' },
      { name: '923-255 (HS Multi Clear)', desc: '높은 고형분, 빠른 건조, 폴리싱 내성. 대한민국 대표 HS급 (2:1+10%).' },
      { name: '923-631 (Superior Gloss)', desc: '완벽한 흐름, 프리미엄 광택 (3:1:1 배합).' },
      { name: 'baslac 40-40 (HS 유니버설)', desc: 'BASF의 가성비 리피니시 브랜드. 2:1+10% 배합, 높은 고형분.' }
    ]
  },
  {
    id: 'spieshecker', name: '🇺🇸 엑솔타 스피스헥커', short: '스피스헥커', color: 'blue',
    history: '1882년 독일 쾰른 창립(마차용 바니시) ➔ 1900년 자동차 보수 ➔ 1999년 듀폰 ➔ 2013년 엑솔타. (글로벌 본사: 미국 펜실베이니아)',
    philosophy: '[공식 팩트 기반] 스피스헥커는 시간과 에너지 절약을 내세우는 Speed-TEC 시스템(8810 등) 및 1.5회 도장 시스템을 적극 운용하는 엑솔타의 프리미엄 브랜드입니다. (* 미국식 마진 극대화 등은 공식 확인되지 않은 비유입니다.)',
    oem: '2015년 메르세데스-AMG 페트로나스 F1 팀 공식 팀 서플라이어. (* 제네시스 공식 도료 등은 제조사 공식 확인되지 않음.)',
    spec: '[TDS 기준 공식 배합비]\n• 8055 / 8034 : 3:1 (VHS 경화제)\n• 8030 (북미) : 2:1 (HS 경화제)\n• 8700 : 2:1+10% (레이스 3470 경화제)\n• 8810 : 2:1 (별도 신너 없음)\n• 8450 다이아몬드 : 3:1 (ASAP 공정만 2:1)',
    method: '⚠️ VHS 경화제 표기가 지역마다 다름에 극히 주의하십시오.\n- 유럽: 3220 fast, 3225, 3230 slow, 3240 extra slow\n- 미국: 3220 Express, 3230 Medium, 3240 Slow, 3245 Extra Slow\n* 반드시 해당 지역판 TDS 규격을 확인해야 합니다.',
    strategy: 'Speed-TEC 시스템(8810 등)을 활용해 베이스에 경화제를 넣지 않고, 저온(40~45°C) 및 상온(20°C) 건조를 통해 가스비 에너지를 대폭 절약합니다. 무광은 매트 시스템(8185 무광 + 8170 반광)의 혼합 비율로 정밀 제어합니다.',
    masterTip: '⚠️ [마스터 팩트 체크 (오류 바로잡기)]\n1. 8810 클리어는 60°C 5분이 아니라, 공식 TDS 기준 40~45°C 10~15분 또는 20°C 30~55분 건조입니다.\n2. 8450의 공식 명칭은 세라믹이 아니라 다이아몬드(내스크래치)입니다.\n3. "웻온웻 가교, 자동 플롭 제어"는 공식 근거가 없습니다. Speed-TEC에서 Hi-TEC 480에 경화제가 필요 없는 것이 팩트입니다.',
    products: [
      { name: '8810 (퍼마솔리드 HS 스피드 클리어)', desc: '1.5회 또는 2회 도장. 높은 고형분, 낮은 점도로 뛰어난 살오름성. 별도 신너 없이 2:1 배합.' },
      { name: '8700 (퍼마솔리드 HS 레이스 클리어)', desc: 'VHS 레이스 경화제 3470과 2:1+10% 배합. 60°C 15분 또는 40°C 30분 건조. 짧은 시간 뒤 폴리싱 및 재조립 가능.' },
      { name: '8030 (퍼마솔리드 HS 클리어)', desc: 'VOC 준수 하이솔리드, HS/VHS 경화제 모두 사용 가능. 우수한 광택 및 퍼짐성.' },
      { name: '8034 (퍼마솔리드 HS 클리어)', desc: '2K 아크릴 VOC 준수 고광택. 2회 권장(1.5회 가능). 탁월한 탑코트 내구성과 살오름성.' },
      { name: '8055 (퍼마솔리드 HS 클리어)', desc: '하이-텍 퍼포먼스 시스템용 프리미엄 HS (3:1 배합). 기존 프리미엄 대비 건조 성능 탁월.' },
      { name: '8021 (퍼마솔리드 HS 클리어)', desc: '단판넬~전체 수리용 고광택 2액형. 신규 HS 경화제 3006/7/8/9 사용.' },
      { name: '8450 (퍼마솔리드 HS 다이아몬드 클리어)', desc: '공식 스크래치 방지 클리어(다이아몬드). 반영구적 광택 유지 및 우수한 내후성.' },
      { name: '8045 (퍼마크론 MS 옵티플렉스 클리어)', desc: '2:1 타입 신규 미디엄 솔리드. 매우 빠른 건조, 핀홀·다이백 방지.' },
      { name: '8011 (퍼마크론 MS 클리어)', desc: '2K Hi-TEC 베이스 고객용 표준 MS 클리어.' },
      { name: '8185(무광) / 8170(반광) 매트 시스템', desc: '두 제품을 섞어 광택도 조절. 일반 투명 미사용. 모든 OEM 무광 컬러 매칭 범위 대응.' },
      { name: '8560 (퍼마크론 1K 미드코트)', desc: '메탈릭·펄 블렌딩 시 미드코트로 사용하여 정렬 개선.' }
    ]
  },
  {
    id: 'sikkens', name: '🇳🇱 악조노벨 시켄스', short: '시켄스', color: 'orange',
    history: '1792년 네덜란드 흐로닝언에서 Wiert Willem Sikkens가 창립. 1969년 KZO와 AKU 합병으로 Akzo 설립, 1994년 Nobel Industries와 합병하여 현재의 AkzoNobel(악조노벨)이 됨.',
    philosophy: '[공식 팩트 기반] 230년이 넘는 역사를 지닌 정밀 화학 브랜드. 1928년 속건성 Nitro Rubbol, 1970년 최초 2액형 Autocryl 출시 등 혁신을 이어왔습니다.',
    oem: '2008년부터 맥라렌(McLaren) 공식 페인트 파트너. 2020년 BMW·MINI 승인 취득. (국내: 노루페인트 독점 판매권)',
    spec: '[TDS 기준 공식 배합비]\n• LV : 100:50:10 (2:1:10%)\n• LV Superior : 100:60:20\n• Plus HS : 100:50:10 (APAC은 10~20)\n• Aerodry : 100:100\n• 2121 LV : 4:1:1',
    method: 'LV Superior 기준 60°C Fast 15분, Medium 25분, Slow 35분 건조. Aerodry는 60°C 5분 또는 20°C 45분. 도막 두께는 Plus HS 기준 60~80µm.',
    strategy: '수리 크기와 환경에 맞춘 다양한 클리어와 전용 경화제/희석제를 사용하여 최적의 도장 특성(광택, 속건, 스크래치 방지, 매트)을 구현합니다.',
    masterTip: '⚠️ [마스터 팩트 체크 (오류 바로잡기)]\n1. LV Superior의 공식 배합비는 100:60:20 입니다. (2:1:10% 아님)\n2. Aero PC/HD, Supreme 명칭은 공식 자료에 없으며, Aerodry, LV Superior, HSR Antiscratch가 정확합니다.\n3. 매트 2.0 시스템이 아닌 Mix & Matt 시스템이 공식 명칭입니다.',
    products: [
      { name: 'Autoclear Aerodry (오토클리어 에어로드라이)', desc: '2액형 VOC 준수 상온건조 클리어. 오븐 건조에 맞먹는 물성. 100:100 배합 (60°C 5분, 20°C 45분).' },
      { name: 'Autoclear LV Superior (LV 슈페리어)', desc: '모든 상황에서 가장 높은 광택을 내는 클리어 (100:60:20 배합). 일부 지역 자가 복원(self-healing) 기재.' },
      { name: 'Autoclear Plus HS (플러스 HS)', desc: '하이솔리드 아크릴 2액형. 뛰어난 광택·흐름·살오름성. 100:50:10 배합.' },
      { name: 'Autoclear LV', desc: '30°C까지 모든 수리 크기에 쓰는 표준 클리어. 100:50:10 배합.' },
      { name: 'Autoclear Mix & Matt (믹스 앤 매트)', desc: '2액형 매트 클리어. 저광택 성분과 반광 성분을 섞어 광택도 정밀 조절.' },
      { name: 'Autoclear HSR Antiscratch', desc: '하이빌드 2K 클리어. 스크래치 방지 물성, 최적의 흐름, 고광택.' },
      { name: 'Autoclear LV Exclusive', desc: '자가 복원(self-healing) 스크래치 저항 클리어.' },
      { name: 'Autoclear Optima', desc: '고성능 2액형 VOC 준수 클리어, 여러 가지 속건 옵션 제공.' },
      { name: 'Autoclear Rapid Air AS', desc: '빠른 2K 상온건조 스크래치 방지 클리어. 베이킹 필요를 줄인 소규모 수리용.' }
    ]
  },
  {
    id: 'ppg', name: '🇺🇸 피피지(PPG)', short: 'PPG', color: 'purple',
    history: '1883년 미국 피츠버그에서 존 뱁티스트 포드와 존 피트케언이 "피츠버그 플레이트 글라스(Pittsburgh Plate Glass)"로 창립. 이후 글로벌 코팅 기업으로 성장.',
    philosophy: '신차 OEM 라인과의 연속성 및 압도적인 살오름성 지향. 마이크로 젤 테크놀로지를 적용한 아메리칸 하이솔리드 시스템.',
    oem: '스쿠데리아 페라리(Scuderia Ferrari) 공식 파트너. 미국 빅3 및 현대·기아 남양연구소 메인 스펙 연동.',
    spec: '[표준 배합비]\n• UHS 유광 라인(D8135/D8173 등) : 2:1+10~20% (주제 2 : 경화제 1 : 희석제 0.5~1)\n• 매트 무광 라인(D8115/D8117) : 4:1:2 배합',
    method: '1차 미디엄 코트 ➔ 5~10분 플래시 오프(지촉 확인) ➔ 2차 풀 웻(Full Wet) 코트로 묵직한 살오름성 구현.',
    strategy: '단단한 아크릴-폴리우레탄 가교 결합을 통해 소묵(광 죽음) 현상을 차단하고 두꺼운 도막감과 반영구적 거울광을 유지합니다.',
    masterTip: '고형분이 매우 높아 날림 도장(Dry Spray)을 하면 표면이 거칠어집니다. 완벽한 패턴 겹침(70% Overlapping)으로 풀 웻(Full Wet)하게 밀어붙여야 PPG 특유의 거울광 레벨링이 연출됩니다.',
    products: [
      { name: 'D8135 (Deltron UHS Rapid Clear)', desc: '하이엔드 플래그십 베스트셀러. 묵직한 살오름성과 반영구적 거울광. 60°C 15분 경화.' },
      { name: 'D8173 (Premium UHS Clear)', desc: '사계절 메인 표준 클리어. 흐름성이 유연해 뭉침/눈물 하자가 적음.' },
      { name: 'D8131 (2:1 UHS Clearcoat)', desc: '계량이 편리한 2:1 전용 하이솔리드. 안정적 도막 두께와 부드러운 폴리싱.' },
      { name: 'D8177 (Rapid Performance)', desc: '20°C 20~25분 지촉 건조, 60°C 5분 완전 경화. 살오름성 저하를 극복한 초속건.' },
      { name: 'D8178 (Rapid Low Energy)', desc: '극단적 에너지 절감. 열처리 없이 상온 40분 이내 경화 완료.' },
      { name: 'D8105 (CeramiClear)', desc: '나노-세라믹 테크놀로지 고경도 클리어. 일반 클리어 대비 자동세차 스크래치 저항력 3배 이상.' },
      { name: 'D8112 / D8130 (Express / Spot Clear)', desc: '당일 긴급 출고용. 10분 내 지촉 건조 도달로 열악한 환경에서도 먼지 하자 최소화.' },
      { name: 'D8115(Matt) / D8117(Semi-Gloss)', desc: '순정 매트 복원 시스템. 완전 무광부터 실크 반광까지 부피 비율(4:1:2 베이스)로 광도 정밀 제어.' }
    ]
  }
];
export const catalogData = Object.entries(TONER_DB).map(([code, data]) => { return { code, ...data }; });
export const safeNum = (val: any): number => { const num = Number(val); return isNaN(num) ? 0 : num; };
export const formatWeight = (val: any): string => { const num = Number(val); if (isNaN(num)) return "0"; return Number(num.toFixed(2)).toString(); };
export const isTonerMetallic = (role: string) => { const r = role || ''; return r.includes('실버') || r.includes('알루미늄') || r.includes('펄') || r.includes('이펙트') || r.includes('분말') || r.includes('글라스'); };

const textureCache: any = {};
export const getCachedTexture = (type: string, faceColor: string, flopColor: string, isMetallic: boolean): React.CSSProperties => {
  if (!isMetallic || type === 'binder' || type === 'solid' || type === 'candy') return { background: `linear-gradient(135deg, ${faceColor} 0%, ${flopColor} 100%)` };
  const key = `${type}_${faceColor}_${flopColor}`; if (textureCache[key]) return textureCache[key];
  let baseFreq = '0.8', alphaMult = '4', surfaceScale = '1.5', specConst = '1.2';
  if (type === 'xirallic') { baseFreq = '0.6'; alphaMult = '8'; surfaceScale = '3'; specConst = '1.8'; }
  else if (type === 'pearl') { baseFreq = '0.5'; alphaMult = '6'; surfaceScale = '2'; specConst = '1.5'; }
  else if (type === 'silver_fine') { baseFreq = '1.2'; alphaMult = '3'; surfaceScale = '1.2'; specConst = '1.0'; }
  else if (type === 'silver_coarse') { baseFreq = '0.4'; alphaMult = '8'; surfaceScale = '2.5'; specConst = '1.6'; }
  const safeFaceColor = faceColor || '#ffffff'; const safeFlopColor = flopColor || '#ffffff';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><filter id="f"><feTurbulence type="fractalNoise" baseFrequency="${baseFreq}" numOctaves="3"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${alphaMult} -1"/><feSpecularLighting surfaceScale="${surfaceScale}" specularConstant="${specConst}" specularExponent="25" lighting-color="%23ffffff"><feDistantLight azimuth="45" elevation="55"/></feSpecularLighting></filter><rect width="100%25" height="100%25" fill="${encodeURIComponent(safeFaceColor)}"/><rect width="100%25" height="100%25" filter="url(%23f)" opacity="0.6"/></svg>`;
  const result = { backgroundColor: safeFaceColor, backgroundImage: `url("data:image/svg+xml;utf8,${svg}"), radial-gradient(circle at 50% 20%, ${safeFaceColor} 0%, ${safeFlopColor} 80%, #000000 100%)`, backgroundBlendMode: 'overlay, normal' as any, boxShadow: 'inset 0 -10px 30px rgba(0,0,0,0.8)' };
  textureCache[key] = result; return result;
};

export const getBadgeClass = (title: string) => {
  if(title.includes("특성") || title.includes("분말") || title.includes("캔디") || title.includes("배합")) return "bg-teal-50 text-teal-700 border-teal-300 shadow-sm";
  if(title.includes("용도") || title.includes("컬러") || title.includes("확인")) return "bg-indigo-50 text-indigo-700 border-indigo-300 shadow-sm";
  if(title.includes("외관")) return "bg-blue-50 text-blue-700 border-blue-300 shadow-sm";
  if(title.includes("비교") || title.includes("유동성") || title.includes("원리")) return "bg-yellow-100 text-yellow-800 border-yellow-400 shadow-md font-black";
  if(title.includes("경고") || title.includes("주의") || title.includes("한계") || title.includes("철칙")) return "bg-red-50 text-red-700 border-red-300 shadow-sm font-black";
  return "bg-slate-50 text-slate-700 border-slate-300 shadow-sm";
};

export const getTonerDetailBackground = (code: string, role: string, angle: string) => {
  const r = role || ''; let h = 0; let s = 0; let baseL = 50;
  if (code.includes('144')) { h = 215; s = 85; baseL = 35; } 
  else if (r.includes('블루') || r.includes('청')) { h = 210; s = 80; baseL = 40; }
  else if (r.includes('레드') || r.includes('마젠타') || r.includes('적') || r.includes('마룬') || r.includes('캔디')) { h = 350; s = 80; baseL = 40; }
  else if (r.includes('그린') || r.includes('녹') || r.includes('에메랄드')) { h = 150; s = 80; baseL = 35; }
  else if (r.includes('옐로우') || r.includes('황') || r.includes('오렌지')) { h = 45; s = 80; baseL = 50; }
  else if (r.includes('화이트') || r.includes('백')) { h = 0; s = 0; baseL = 90; }
  else if (r.includes('블랙') || r.includes('흑')) { h = 0; s = 0; baseL = 15; }
  else if (r.includes('실버') || r.includes('알루미늄') || code.includes('400')) { h = 210; s = 10; baseL = 60; }
  else { h=0; s=0; baseL=95; } 
  const isMetallic = isTonerMetallic(r) || code.includes('400');
  if (angle === 'face') {
    const l = isMetallic ? Math.min(100, baseL + 25) : Math.min(100, baseL + 10);
    return `radial-gradient(circle at 40% 40%, hsl(${h}, ${s}%, ${Math.min(100, l+20)}%) 0%, hsl(${h}, ${s}%, ${l}%) 60%, hsl(${h}, ${s}%, ${Math.max(0, l-15)}%) 100%)`;
  } else {
    const l = isMetallic ? Math.max(0, baseL - 30) : Math.max(0, baseL - 15);
    return `radial-gradient(circle at 10% 10%, hsl(${h}, ${s}%, ${Math.min(100, l+10)}%) 0%, hsl(${h}, ${s}%, ${l}%) 100%)`;
  }
};

export const packToners = (tonerList: any[]) => { return tonerList.filter((t: any) => t.code).map((t: any) => { const w = t.adjustedWeight || ''; return `${t.code}_${w}`; }).join('*'); };
export const unpackToners = (str: string) => { if (!str) return []; return str.split('*').map((t, i) => { const [c, w] = t.split('_'); return { id: `restored_${Date.now()}_${i}`, code: c || '', adjustedWeight: w || '', history: [], memo: '', isExpanded: false }; }); };

const MUNSELL_WHEEL_COLORS = [
    { name: '빨강', symbol: 'R', hex: '#E60012' }, { name: '다홍', symbol: 'yR', hex: '#EB6100' }, { name: '주황', symbol: 'YR', hex: '#F39800' }, { name: '귤색', symbol: 'rY', hex: '#FCC800' }, { name: '노랑', symbol: 'Y', hex: '#FFF100' }, { name: '노랑연두', symbol: 'gY', hex: '#CFDB00' }, { name: '연두', symbol: 'GY', hex: '#8FC31F' }, { name: '풀색', symbol: 'yG', hex: '#22AC38' }, { name: '녹색', symbol: 'G', hex: '#009944' }, { name: '초록', symbol: 'bG', hex: '#009B6B' }, { name: '청록', symbol: 'BG', hex: '#009E96' }, { name: '바다색', symbol: 'gB', hex: '#00A0C1' }, { name: '파랑', symbol: 'B', hex: '#00A0E9' }, { name: '감청', symbol: 'pB', hex: '#0086D1' }, { name: '남색', symbol: 'PB', hex: '#0068B7' }, { name: '남보라', symbol: 'bP', hex: '#00479D' }, { name: '보라', symbol: 'P', hex: '#1D2088' }, { name: '붉은보라', symbol: 'rP', hex: '#601986' }, { name: '자주', symbol: 'RP', hex: '#920783' }, { name: '연지', symbol: 'pR', hex: '#BE0081' }
];

const MIXING_DATA: Record<string, any> = {
    'R': { c1: '빨강 (R)', h1: '#ff0000', r1: 100 }, 'yR': { c1: '빨강 (R)', h1: '#ff0000', r1: 75, c2: '노랑 (Y)', h2: '#ffff00', r2: 25 }, 'YR': { c1: '빨강 (R)', h1: '#ff0000', r1: 50, c2: '노랑 (Y)', h2: '#ffff00', r2: 50 }, 'rY': { c1: '노랑 (Y)', h1: '#ffff00', r1: 75, c2: '빨강 (R)', h2: '#ff0000', r2: 25 }, 'Y': { c1: '노랑 (Y)', h1: '#ffff00', r1: 100 }, 'gY': { c1: '노랑 (Y)', h1: '#ffff00', r1: 75, c2: '녹색 (G)', h2: '#009900', r2: 25 }, 'GY': { c1: '노랑 (Y)', h1: '#ffff00', r1: 50, c2: '녹색 (G)', h2: '#009900', r2: 50 }, 'yG': { c1: '녹색 (G)', h1: '#009900', r1: 75, c2: '노랑 (Y)', h2: '#ffff00', r2: 25 }, 'G': { c1: '녹색 (G)', h1: '#009900', r1: 100 }, 'bG': { c1: '녹색 (G)', h1: '#009900', r1: 75, c2: '파랑 (B)', h2: '#0000ff', r2: 25 }, 'BG': { c1: '녹색 (G)', h1: '#009900', r1: 50, c2: '파랑 (B)', h2: '#0000ff', r2: 50 }, 'gB': { c1: '파랑 (B)', h1: '#0000ff', r1: 75, c2: '녹색 (G)', h2: '#009900', r2: 25 }, 'B': { c1: '파랑 (B)', h1: '#0000ff', r1: 100 }, 'pB': { c1: '파랑 (B)', h1: '#0000ff', r1: 75, c2: '보라 (P)', h2: '#700070', r2: 25 }, 'PB': { c1: '파랑 (B)', h1: '#0000ff', r1: 50, c2: '보라 (P)', h2: '#700070', r2: 50 }, 'bP': { c1: '보라 (P)', h1: '#700070', r1: 75, c2: '파랑 (B)', h2: '#0000ff', r2: 25 }, 'P': { c1: '보라 (P)', h1: '#700070', r1: 100 }, 'rP': { c1: '보라 (P)', h1: '#700070', r1: 75, c2: '빨강 (R)', h2: '#ff0000', r2: 25 }, 'RP': { c1: '보라 (P)', h1: '#700070', r1: 50, c2: '빨강 (R)', h2: '#ff0000', r2: 50 }, 'pR': { c1: '빨강 (R)', h1: '#ff0000', r1: 75, c2: '보라 (P)', h2: '#700070', r2: 25 },
};

const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => { const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0; return { x: centerX + (radius * Math.cos(angleInRadians)), y: centerY + (radius * Math.sin(angleInRadians)) }; };
const describeArc = (x: number, y: number, innerRadius: number, outerRadius: number, startAngle: number, endAngle: number) => { const startOuter = polarToCartesian(x, y, outerRadius, endAngle); const endOuter = polarToCartesian(x, y, outerRadius, startAngle); const startInner = polarToCartesian(x, y, innerRadius, endAngle); const endInner = polarToCartesian(x, y, innerRadius, startAngle); const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1"; return [ "M", startOuter.x, startOuter.y, "A", outerRadius, outerRadius, 0, largeArcFlag, 0, endOuter.x, endOuter.y, "L", endInner.x, endInner.y, "A", innerRadius, innerRadius, 0, largeArcFlag, 1, startInner.x, startInner.y, "Z" ].join(" "); };

const getPostPaintBrand = (post: any): string => {
  if (post?.paintBrand) return post.paintBrand;
  const firstCode = String(post?.baseFormula?.[0]?.code || post?.pearlFormula?.[0]?.code || '').toUpperCase().trim();
  if (firstCode.startsWith('Q-') || /^Q\d/.test(firstCode)) return '워터큐';
  if (firstCode.startsWith('WT') || firstCode.startsWith('PP') || /^\d{3}$/.test(firstCode)) return '스피스헥커';
  if (/^[MA]-?\d/.test(firstCode) || firstCode.includes('90-')) return '글라슈리트';
  return '브랜드 미지정';
};

const getPaintBrandBadgeClass = (paintBrand: string): string => {
  if (paintBrand === '워터큐') return 'bg-teal-600 text-white';
  if (paintBrand === '스피스헥커') return 'bg-red-600 text-white';
  if (paintBrand === '글라슈리트') return 'bg-blue-600 text-white';
  return 'bg-slate-500 text-white';
};

interface BoardPost {
  id: number; brand: string; code: string; date: string; likes: number; views: number; author: string; spec: string;
  baseFormula: any[]; pearlFormula: any[]; isThreeCoat: boolean; images: string[]; deletedImages?: { url: string; deletedAt: number }[]; 
  isCandyCoat?: boolean; candyCode?: string; candyAdditive?: string; candyClear?: string; candyHardener?: string; candyThinner?: string;
  isClearCoat?: boolean; clearCode?: string; clearWeight?: string; hardenerCode?: string; hardenerWeight?: string; thinnerCode?: string; thinnerWeight?: string;
}

const fetchPublicIp = async (): Promise<string> => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return '';
    const data = await res.json();
    return typeof data?.ip === 'string' ? data.ip.trim() : '';
  } catch {
    return '';
  }
};

const clearOnlyAuthStorage = (prefix: string) => {
  localStorage.removeItem(`${prefix}_auth_data`);
  localStorage.removeItem(`${prefix}_saved_auth_profile`);
  localStorage.removeItem(`${prefix}_device_id`);
  localStorage.removeItem(`${prefix}_is_admin`);
};


// 🔐 관리자 비밀번호 설정 (필요 시 이곳의 값을 변경하세요)
const toBranchKey = (b: string) => (b || '기본지점').trim().replace(/[\/.#$\[\]]/g, '_') || '기본지점';

const ADMIN_PASSWORD = "7777";

const PAINT_BRAND_OPTIONS = ['워터큐', 'PPG', '스피스헥커', '글라슈리트', '엑솔타(크로막스)', '직접 입력'];

const detectDeviceCategory = (): 'PC' | '모바일' | '패드' => {
  if (typeof navigator === 'undefined') return 'PC';
  const ua = navigator.userAgent || '';
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) {
    return '패드';
  }
  if (/iPhone|iPod|Android.*Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
    return '모바일';
  }
  return 'PC';
};

const detectJobTypeAndPanels = (desc: string): { jobType: string; panelCount: number } => {
  const f = (desc || '').trim();
  if (!f) return { jobType: '미입력', panelCount: 0 };
  let jobType = '수리';
  if (f.includes('시편')) jobType = '시편';
  else if (f.includes('수리') && f.includes('교환')) jobType = '수리+교환';
  else if (f.includes('교환')) jobType = '교환';

  let count = 0;
  if (f.includes('앞범퍼')) count += 1;
  if (f.includes('뒤범퍼') || f.includes('뒷범퍼')) count += 1;
  if (f.includes('본네트') || f.includes('본넷') || f.includes('후드')) count += 1;
  if (f.includes('운전석 앞휀다') || f.includes('조수석 앞휀다') || f.includes('조주석 앞휀다')) {
    if (f.includes('운전석 앞휀다')) count += 1;
    if (f.includes('조수석 앞휀다') || f.includes('조주석 앞휀다')) count += 1;
  } else if (f.includes('앞휀다')) count += 1;
  if (f.includes('운전석 앞도어') || f.includes('조수석 앞도어')) {
    if (f.includes('운전석 앞도어')) count += 1;
    if (f.includes('조수석 앞도어')) count += 1;
  } else if (f.includes('앞도어')) count += 1;
  if (f.includes('운전석 뒤도어') || f.includes('운전석 뒷도어') || f.includes('조수석 뒤도어') || f.includes('조수석 뒷도어')) {
    if (f.includes('운전석 뒤도어') || f.includes('운전석 뒷도어')) count += 1;
    if (f.includes('조수석 뒤도어') || f.includes('조수석 뒷도어')) count += 1;
  } else if (f.includes('뒤도어') || f.includes('뒷도어')) count += 1;
  if (f.includes('운전석 뒤휀다') || f.includes('운전석 뒤헨다') || f.includes('운전석 뒷휀다') || f.includes('조수석 뒤휀다') || f.includes('조수석 뒤헨다') || f.includes('조수석 뒷휀다')) {
    if (f.includes('운전석 뒤휀다') || f.includes('운전석 뒤헨다') || f.includes('운전석 뒷휀다')) count += 1;
    if (f.includes('조수석 뒤휀다') || f.includes('조수석 뒤헨다') || f.includes('조수석 뒷휀다')) count += 1;
  } else if (f.includes('뒤휀다') || f.includes('뒷휀다') || f.includes('뒤헨다')) count += 1;
  if (f.includes('백도어') || f.includes('트렁크')) count += 1;
  if (f.includes('루프') || f.includes('천장')) count += 1;
  if (f.includes('운전석 사이드') || f.includes('운전석 스텝') || f.includes('조수석 사이드') || f.includes('조수석 스텝')) {
    if (f.includes('운전석 사이드') || f.includes('운전석 스텝')) count += 1;
    if (f.includes('조수석 사이드') || f.includes('조수석 스텝')) count += 1;
  } else if (f.includes('사이드') || f.includes('스텝') || f.includes('스테프')) count += 1;

  return { jobType, panelCount: Math.max(1, count) };
};

export default function App() {
  const [authForm, setAuthForm] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('glasurit_saved_auth_profile');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return { company: '', location: '', name: '', age: '', role: '사원', mainPaint: '글라슈리트', customMainPaint: '', photo: '' };
  });

  const [isAuthorized, setIsAuthorized] = useState(() => {
    if (typeof window !== 'undefined') {
      const authData = localStorage.getItem('glasurit_auth_data');
      const savedProfile = localStorage.getItem('glasurit_saved_auth_profile');
      // 24시간 이내라도 저장된 작업자 이름 정보가 없으면 무조건 정보 입력 창 띄우기
      if (authData && savedProfile) {
        try {
          const parsed = JSON.parse(authData);
          const profile = JSON.parse(savedProfile);
          const ONE_DAY = 24 * 60 * 60 * 1000;
          if (Date.now() - parsed.timestamp < ONE_DAY && profile.name?.trim()) {
            return true;
          }
        } catch (e) {}
      }
    }
    return false;
  });
// ⏱️ 실시간 접속 타이머 및 상태

  // 🔗 3사 통합 원클릭 승인 연동 (?uid= 파라미터 검증)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const uid = params.get('uid');
    if (!uid) return;
    (async () => {
      try {
        const snap = await getDoc(doc(db, "active_users", uid));
        if (snap.exists()) {
          const data: any = snap.data();
          if (data.forceLogout === true) {
            window.history.replaceState({}, '', window.location.pathname);
            return;
          }
          const profile = {
            company: data.company || '',
            location: data.location || '',
            name: data.name || '',
            age: data.age || '',
            role: data.role || '작업자',
            photo: data.photo || ''
          };
          localStorage.setItem('glasurit_device_id', uid);
          localStorage.setItem('glasurit_saved_auth_profile', JSON.stringify(profile));
          localStorage.setItem('glasurit_auth_data', JSON.stringify({ timestamp: Date.now() }));
          setAuthForm(profile);
          setIsAuthorized(true);
        }
      } catch (e) {}
      window.history.replaceState({}, '', window.location.pathname);
    })();
  }, []);

  const [sessionSeconds, setSessionSeconds] = useState(0);

  useEffect(() => {
    let timer: any = null;
    if (isAuthorized) {
      timer = setInterval(() => {
        setSessionSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setSessionSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isAuthorized]);

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${hrs}시간 ${mins}분 ${secs}초`;
    }
    return `${String(mins).padStart(2, '0')}분 ${String(secs).padStart(2, '0')}초`;
  };
  const resolvedMainPaint = (authForm.mainPaint === '직접 입력' ? (authForm.customMainPaint || '') : (authForm.mainPaint || '')).trim();
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('glasurit_is_admin') === 'true';
    return false;
  });
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminPwModalOpen, setIsAdminPwModalOpen] = useState(false);
  const [adminPwInput, setAdminPwInput] = useState('');
  const [adminPwError, setAdminPwError] = useState('');
  const [allRawUsers, setAllRawUsers] = useState<any[]>([]);
  const [v15SearchQuery, setV15SearchQuery] = useState('');
  const [agreedTerms, setAgreedTerms] = useState<boolean>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('glasurit_agreed_terms') === 'true';
    return false;
  });
  const [v16PriceRows, setV16PriceRows] = useState<{ id: number; name: string; liters: string; price: string }[]>([
    { id: 1, name: '소용량 1L', liters: '1', price: '50000' },
    { id: 2, name: '중용량 3L', liters: '3', price: '135000' },
    { id: 3, name: '대용량 5L', liters: '5', price: '200000' }
  ]);
  const [v16BrandUnitPrices, setV16BrandUnitPrices] = useState<{ waterq: number; hitec: number; glasurit: number }>({
    waterq: 80,
    hitec: 160,
    glasurit: 0 // v16 확정: 글라슈리트 기본값 0원
  });
  const isAuthFormValid = authForm.company.trim() !== '' && authForm.location.trim() !== '' && authForm.name.trim() !== '' && String(authForm.age).trim() !== '' && resolvedMainPaint !== '' && agreedTerms;
  
  const [isApproving, setIsApproving] = useState(false);
  const [approvalMessage, setApprovalMessage] = useState("");
  const [showApprovalSuccess, setShowApprovalSuccess] = useState(false);

  const [authorizedUsers, setAuthorizedUsers] = useState<any[]>([]);
  const [isUsersModalOpen, setIsUsersModalOpen] = useState(false);
  // 🌙 화면 눈 보호 모드 상태 (true = ON: 현재 밝은 화면 / false = OFF: 검정 배경 반전 화면)
  const [isLightOn, setIsLightOn] = useState<boolean>(() => {
    return localStorage.getItem('glasurit_light_mode') !== 'false';
  });

  const toggleLightMode = () => {
    setIsLightOn(prev => {
      const next = !prev;
      localStorage.setItem('glasurit_light_mode', String(next));
      return next;
    });
  };
  const [selectedUserInfo, setSelectedUserInfo] = useState<any>(null);

  // 💬 실시간 톡방 관련 상태 (최상단으로 이동)
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [selectedChatIds, setSelectedChatIds] = useState<string[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [unreadChatCount, setUnreadChatCount] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // 📋 게시판 관련 상태 (최상단으로 이동)
  const [communityPosts, setCommunityPosts] = useState<any[]>([]);
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostTitle, setNewPostTitle] = useState("");


  const handleSendSettlementEmail = () => {
    const branchName = authForm?.location || '우리 지점';
    const workerName = authForm?.name || '작업자';
    const { jobType, panelCount } = detectJobTypeAndPanels(jobDescription);
    const subject = encodeURIComponent(`[${branchName}] 글라슈리트 월간·작업자별 정산 보고서 (${registrationDate || '금일'})`);
    const body = encodeURIComponent(
      `지점: ${branchName}
작업자: ${workerName}
차량번호: ${vehicleNumber || '미입력'}
차종/컬러: ${carModel || '-'} / ${targetColorCode || '-'}
작업내용: ${jobDescription || '-'} (${jobType} · ${panelCount}판)
총 안료 사용량: ${totalFinalWeight}g

※ 차량입고현황_통합관리_2027년_v16.xlsx 정산 기준 보고서`
    );
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`, '_blank');
  };

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPwInput.trim() !== ADMIN_PASSWORD) {
      setAdminPwError('관리자 비밀번호가 일치하지 않습니다.');
      return;
    }
    setAdminPwError('');
    let deviceId = localStorage.getItem('glasurit_device_id');
    if (!deviceId) {
      deviceId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
      localStorage.setItem('glasurit_device_id', deviceId);
    }
    const adminProfile = {
      company: authForm.company?.trim() || '본사 관리',
      location: authForm.location?.trim() || '관리자실',
      name: authForm.name?.trim() || '총괄관리자',
      age: authForm.age || '40',
      role: '관리자',
      mainPaint: resolvedMainPaint || '글라슈리트',
      photo: authForm.photo || ''
    };
    localStorage.setItem('glasurit_is_admin', 'true');
    localStorage.setItem('glasurit_saved_auth_profile', JSON.stringify(adminProfile));
    localStorage.setItem('glasurit_auth_data', JSON.stringify({ timestamp: Date.now() }));
    setIsAdminMode(true);
    setAuthForm(adminProfile);
    try {
      await setDoc(doc(db, "active_users", deviceId), {
        ...adminProfile,
        brand: adminProfile.company,
        branch: adminProfile.location,
        device: detectDeviceCategory(),
        isAdmin: true,
        isActive: true,
        forceLogout: false,
        connectedAt: Date.now(),
        lastActiveAt: Date.now(),
        lastLoginAt: Date.now(),
        date: new Date().toLocaleString('ko-KR')
      }, { merge: true });
    } catch (err) {}
    setIsAdminPwModalOpen(false);
    setAdminPwInput('');
    setIsAuthorized(true);
    setIsAdminModalOpen(true);
  };

  const handleFakeApproval = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthFormValid) return; 
    setIsApproving(true);
    setApprovalMessage("접속 기록 확인 및 마스터(윤성만) 기기로 승인 요청 전송 중...");
    
    const deviceType = detectDeviceCategory();
    const nowKor = new Date().toLocaleString('ko-KR');

    let deviceId = localStorage.getItem('glasurit_device_id');
    if (!deviceId) {
      deviceId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
      localStorage.setItem('glasurit_device_id', deviceId);
    }

    const targetName = authForm.name.trim();
    const targetLocation = authForm.location.trim();
    const publicIp = await fetchPublicIp();

    try {
      const existingSnap = await getDocs(collection(db, "active_users"));
      const dupDocs = existingSnap.docs.filter((docItem) => {
        if (docItem.id === deviceId) return false;
        const d: any = docItem.data();
        if (d.forceLogout === true) return false;
        const dName = String(d.name || '').trim();
        const dLocation = String(d.location || d.branch || '').trim();
        if (dName !== targetName || dLocation !== targetLocation) return false;
        if (publicIp && d.ip && d.ip === publicIp) return true;
        return true;
      });

      if (dupDocs.length > 0) {
        const confirmed = window.confirm(
          "이전에 로그인된 접속 기록이 있습니다. 이전 기기를 로그아웃하고 현재 기기로 접속하시겠습니까? (작성 중이던 배합 데이터는 자동 저장됩니다.)"
        );
        if (!confirmed) {
          setIsApproving(false);
          setApprovalMessage("");
          return;
        }
        await Promise.all(
          dupDocs.map((dupDoc) =>
            setDoc(
              doc(db, "active_users", dupDoc.id),
              {
                forceLogout: true,
                forceLogoutAt: Date.now(),
                replacedByDeviceId: deviceId
              },
              { merge: true }
            )
          )
        );
      }

      localStorage.removeItem('glasurit_is_admin');
      setIsAdminMode(false);
      localStorage.setItem('glasurit_agreed_terms', 'true');
      localStorage.setItem('glasurit_saved_auth_profile', JSON.stringify({ ...authForm, mainPaint: resolvedMainPaint }));
      await setDoc(doc(db, "active_users", deviceId), {
        company: authForm.company.trim(),
        location: targetLocation,
        brand: authForm.company.trim(),
        branch: targetLocation,
        name: targetName,
        age: String(authForm.age).trim() || '미입력',
        role: authForm.role,
        mainPaint: resolvedMainPaint || '글라슈리트',
        photo: authForm.photo || '',
        date: nowKor,
        device: deviceType,
        ip: publicIp || '',
        isAdmin: false,
        isActive: true,
        lastActiveAt: Date.now(),
        lastLoginAt: Date.now(),
        forceLogout: false,
        connectedAt: Date.now()
      });
    } catch (err) {
      console.error("전송 오류:", err);
    }
    await new Promise(r => setTimeout(r, 1000));
    setApprovalMessage("관리자가 입력된 소속 및 직책 정보를 확인하고 있습니다...");
    await new Promise(r => setTimeout(r, 2000));
    setApprovalMessage("보안 접근 권한 부여 및 시스템 개방 중...");
    await new Promise(r => setTimeout(r, 800));
    setIsApproving(false);
    setShowApprovalSuccess(true); 
  };
// 💬 실시간 채팅 메시지 동기화 및 안 읽은 뱃지(내 마지막 확인 시간 기준) 정확 계산
  useEffect(() => {
    const q = collection(db, "chat_messages");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const myBranch = (authForm?.location || '').trim();
      const adminFlag = localStorage.getItem('glasurit_is_admin') === 'true';
      const msgs = snapshot.docs
        .map((docItem) => ({ id: docItem.id, ...docItem.data() }))
        .filter((m: any) => adminFlag || !myBranch || !m.branch || m.branch === myBranch)
        .sort((a: any, b: any) => Number(a.createdAt || a.timestamp || 0) - Number(b.createdAt || b.timestamp || 0));

      setChatMessages(msgs);

      if (isChatOpen) {
        localStorage.setItem("glasurit_last_read_chat_time", String(Date.now()));
        setUnreadChatCount(0);
      } else {
        let lastRead = Number(localStorage.getItem("glasurit_last_read_chat_time") || 0);
        if (!lastRead) {
          lastRead = Date.now();
          localStorage.setItem("glasurit_last_read_chat_time", String(lastRead));
        }

        const myDeviceId = localStorage.getItem("glasurit_device_id");
        const unreadMsgs = msgs.filter((m: any) => {
          const msgTime = Number(m.createdAt || m.timestamp || 0);
          const isMyMsg = m.senderDeviceId
            ? m.senderDeviceId === myDeviceId
            : (authForm?.name && m.sender?.includes(authForm.name));
          return msgTime > lastRead && !isMyMsg;
        });

setUnreadChatCount((prevCount: number) => {
          if (unreadMsgs.length > prevCount) {
            playChatNotificationSound();
          }
          return unreadMsgs.length;
        });

        if ("setAppBadge" in navigator) {
          if (unreadMsgs.length > 0) {
            (navigator as any).setAppBadge(unreadMsgs.length).catch(() => {});
          } else {
            (navigator as any).clearAppBadge().catch(() => {});
          }
        }
      }
    });
    return () => unsubscribe();
  }, [isChatOpen, authForm?.name]);
// 🚀 [자동 로그인 체크] 로컬 저장소에 프로필이 있으면 자동 승인 및 서버 등록
  useEffect(() => {
    const savedAuth = localStorage.getItem('glasurit_saved_auth_profile');
    const savedDeviceId = localStorage.getItem('glasurit_device_id');
    
    if (savedAuth && savedDeviceId && !isAuthorized) {
      try {
        const parsed = JSON.parse(savedAuth);
        setAuthForm(parsed);
        setIsAuthorized(true);
      } catch (e) {
        console.error("자동 로그인 파싱 에러:", e);
      }
    }
  }, []);
// 🛡️ [1번 항목 완벽 패치] 새로고침(업데이트) 시 튕김 방지 및 강퇴 시에만 작동하는 세션 킬러
  useEffect(() => {
    if (!isAuthorized) return;

    let deviceId = localStorage.getItem('glasurit_device_id');
    if (!deviceId) {
      deviceId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
      localStorage.setItem('glasurit_device_id', deviceId);
    }

    let isKicked = false;
    let hasConfirmedOnServer = false; // 서버에 내 문서가 정상 등록된 것을 먼저 확인한 뒤에만 강퇴 감시
    let unsubscribeKick: (() => void) | null = null;

    const timer = setTimeout(() => {
      const myDocRef = doc(db, "active_users", deviceId!);

unsubscribeKick = onSnapshot(myDocRef, (docSnapshot: any) => {
        if (docSnapshot.exists()) {
          const snapData: any = docSnapshot.data();
          if (snapData?.forceLogout === true && !isKicked) {
            isKicked = true;
            clearOnlyAuthStorage('glasurit');
            deleteDoc(myDocRef).catch(() => {});
            alert("⚠️ 다른 기기에서 동일 작업자 정보로 로그인하여 현재 기기가 로그아웃되었습니다.\n(작성 중이던 배합 데이터는 자동 저장되어 보존됩니다.)");
            setIsAuthorized(false);
            return;
          }
          hasConfirmedOnServer = true;
          return;
        }

        // 서버에 등록된 적이 있는데 이후 관리자에 의해 삭제된 경우에만 튕김 처리 (새로고침 시 오작동 차단)
        if (hasConfirmedOnServer && !docSnapshot.exists() && !isKicked) {
          isKicked = true;

          const savedProfileStr = localStorage.getItem('glasurit_saved_auth_profile');
          let profileData = authForm;
          if (savedProfileStr) {
            try { profileData = JSON.parse(savedProfileStr); } catch (e) {}
          }

          const isBadInput =
            !profileData.company?.trim() || profileData.company.trim() === '미입력' ||
            !profileData.location?.trim() || profileData.location.trim() === '미입력' ||
            !profileData.name?.trim() || profileData.name.trim() === '현장작업자';

          const newDeviceId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();

          if (isBadInput) {
            clearOnlyAuthStorage('glasurit');
            localStorage.setItem('glasurit_device_id', newDeviceId);
            alert("⚠️ 소속 및 작업자 정보 입력이 올바르지 않아 초기화되었습니다. 처음부터 다시 입력해 주세요.");
            setIsAuthorized(false);
            window.location.reload();
          } else {
            // 정상 입력자는 프로필(glasurit_saved_auth_profile)을 보존하여 재접속 시 입력칸 유지
            localStorage.removeItem('glasurit_auth_data');
            localStorage.setItem('glasurit_device_id', newDeviceId);
            alert("⚠️ 관리자에 의해 세션이 종료되었습니다. 다시 접속해 주세요.");
            setIsAuthorized(false);
          }
        }
      });
    }, 2000);

    return () => {
      clearTimeout(timer);
      if (unsubscribeKick) unsubscribeKick();
    };
  }, [isAuthorized]);

  // ⚡ [관리자 보호 및 지능형 중복 제거 통합 로직]
  useEffect(() => {
    if (!isAuthorized) return;

    let deviceId = localStorage.getItem('glasurit_device_id');
    if (!deviceId) {
      deviceId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
      localStorage.setItem('glasurit_device_id', deviceId);
    }

    let myDocRef: any = null;
    let isRegistered = false;

    let idleTimer: any = null;
    let isCurrentlyActive = true;
    const IDLE_LIMIT_MS = 150000; // 2분 30초 무조작 시 모바일/패드 활성 제외

    const markActiveStatus = async (active: boolean) => {
      if (!myDocRef) return;
      isCurrentlyActive = active;
      try {
        await setDoc(myDocRef, {
          isActive: active,
          ...(active ? { lastActiveAt: Date.now() } : { lastInactiveAt: Date.now() })
        }, { merge: true });
      } catch (e) {}
    };

    const resetIdleTimer = () => {
      const devCat = detectDeviceCategory();
      if (devCat === 'PC') return;
      if (!isCurrentlyActive && document.visibilityState === 'visible') {
        markActiveStatus(true);
      }
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        markActiveStatus(false);
      }, IDLE_LIMIT_MS);
    };

    const registerAndListen = async () => {
      const deviceType = detectDeviceCategory();
      const nowKor = new Date().toLocaleString('ko-KR');

      let currentProfile = authForm;
      const savedProfileStr = localStorage.getItem('glasurit_saved_auth_profile');
      if ((!currentProfile.name || !currentProfile.company) && savedProfileStr) {
        try { currentProfile = JSON.parse(savedProfileStr); } catch (e) {}
      }

      myDocRef = doc(db, "active_users", deviceId!);
      const existingSnap = await getDoc(myDocRef).catch(() => null);
      if (existingSnap && existingSnap.exists() && existingSnap.data()?.forceLogout === true) {
        return;
      }

      const nowMs = Date.now();
      const lastCountAt = Number(localStorage.getItem('glasurit_last_login_count_at') || 0);
      const prevCount = Number(existingSnap?.data()?.loginCount || 0);
      let nextLoginCount = prevCount || 1;
      let updateLastLogin = false;
      if (!lastCountAt || (nowMs - lastCountAt > 30000)) {
        nextLoginCount = prevCount + 1;
        localStorage.setItem('glasurit_last_login_count_at', String(nowMs));
        updateLastLogin = true;
      }

      const adminFlag = localStorage.getItem('glasurit_is_admin') === 'true' || currentProfile.role === '관리자';
      const paintVal = (currentProfile.mainPaint === '직접 입력' ? currentProfile.customMainPaint : currentProfile.mainPaint) || '글라슈리트';
      const publicIp = await fetchPublicIp();

      await setDoc(myDocRef, {
        company: currentProfile.company?.trim() || '미입력',
        location: currentProfile.location?.trim() || '미입력',
        brand: currentProfile.company?.trim() || '미입력',
        branch: currentProfile.location?.trim() || '미입력',
        name: currentProfile.name?.trim() || '현장작업자',
        age: currentProfile.age || '미입력',
        role: currentProfile.role || '사원',
        mainPaint: paintVal,
        photo: currentProfile.photo || '',
        date: existingSnap?.data()?.date || nowKor,
        device: deviceType,
        ...(publicIp ? { ip: publicIp } : {}),
        isAdmin: adminFlag,
        isActive: document.visibilityState !== 'hidden' || deviceType === 'PC',
        lastActiveAt: nowMs,
        loginCount: nextLoginCount,
        ...(updateLastLogin || !existingSnap?.data()?.lastLoginKor ? { lastLoginAt: nowMs, lastLoginKor: nowKor } : {}),
        forceLogout: false,
        connectedAt: nowMs
      }, { merge: true });
      isRegistered = true;
      resetIdleTimer();
    };

    registerAndListen();

    const handleBeforeUnload = () => {};
    window.addEventListener('beforeunload', handleBeforeUnload);

    const handleVisibilityChange = () => {
      const devCat = detectDeviceCategory();
      if (document.visibilityState === 'hidden') {
        if (devCat === '모바일' || devCat === '패드') {
          markActiveStatus(false);
        }
      } else if (document.visibilityState === 'visible') {
        markActiveStatus(true);
        resetIdleTimer();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const activityEvents = ['touchstart', 'click', 'keydown', 'scroll'];
    activityEvents.forEach(ev => window.addEventListener(ev, resetIdleTimer, { passive: true }));

    const unsubscribe = onSnapshot(collection(db, "active_users"), (snapshot) => {
      const allDocs = snapshot.docs.filter((docItem) => docItem.data()?.forceLogout !== true).map((docItem) => {
        const d = docItem.data();
        const dev = d.device || 'PC';
        const isMobOrPad = dev === '모바일' || dev === '패드' || dev === 'Mobile';
        const activeNow = d.isActive !== false && (!isMobOrPad || (Date.now() - Number(d.lastActiveAt || d.connectedAt || 0) < 180000));
        return {
          id: docItem.id,
          brand: d.brand || d.company || '미입력',
          branch: d.branch || d.location || '미입력',
          name: d.name || '이름없음',
          age: d.age || '미입력',
          role: d.role || '사원',
          mainPaint: d.mainPaint || '글라슈리트',
          photo: d.photo || '',
          date: d.date || '기록없음',
          lastLoginKor: d.lastLoginKor || d.date || '기록없음',
          lastLoginAt: Number(d.lastLoginAt || d.connectedAt || 0),
          loginCount: Number(d.loginCount || 1),
          device: dev,
          isAdmin: Boolean(d.isAdmin || d.role === '관리자'),
          isActive: activeNow,
          connectedAt: Number(d.connectedAt || 0)
        };
      });

      setAllRawUsers(allDocs.sort((a, b) => b.lastLoginAt - a.lastLoginAt));

      const myBranch = (authForm?.location || '').trim();
      const visibleUsers = allDocs.filter(u => {
        if (u.isAdmin) return false;
        if (!u.isActive) return false;
        if (myBranch && u.branch !== myBranch) return false;
        return true;
      });

      const userMap = new Map();
      visibleUsers.forEach(u => {
        const key = `${u.branch}_${u.name}`;
        if (!userMap.has(key) || userMap.get(key).connectedAt < u.connectedAt) {
          userMap.set(key, u);
        }
      });
      const liveUsers = Array.from(userMap.values());
      liveUsers.sort((a, b) => b.connectedAt - a.connectedAt);
      setAuthorizedUsers(liveUsers);
    });

    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      activityEvents.forEach(ev => window.removeEventListener(ev, resetIdleTimer));
      unsubscribe();
    };
  }, [isAuthorized, authForm.role, authForm.name, authForm.location]);
// 📋 현장 공유 게시판 실시간 동기화 (타입 에러 방어 코드 적용)
  useEffect(() => {
    const q = collection(db, "community_posts");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const myBranch = (authForm?.location || '').trim();
      const adminFlag = localStorage.getItem('glasurit_is_admin') === 'true';
      const posts = snapshot.docs
        .map(docItem => ({ id: docItem.id, ...docItem.data() }))
        .filter((p: any) => adminFlag || !myBranch || !p.branch || p.branch === myBranch)
        .sort((a: any, b: any) => Number(b.createdAt || b.timestamp || 0) - Number(a.createdAt || a.timestamp || 0));
      setBoardPosts(posts as any);
  });
  return () => unsubscribe();
}, []);
// 🔔 새 톡방 메시지 수신 알림음 (기기 미디어 볼륨 연동)
const playChatNotificationSound = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const playTone = (freq: number, startTime: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    const now = ctx.currentTime;
    playTone(880, now, 0.15);        // 첫 번째 음 (라)
    playTone(1174.66, now + 0.12, 0.25); // 두 번째 음 (레)
  } catch (e) {
    console.log("알림음 재생 대기(사용자 터치 필요):", e);
  }
};
  // 💬 메시지 전송 함수 (안전장치 적용)
const handleSendChatMessage = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!chatInput || !chatInput.trim()) return;

  try {
    const senderName = (typeof authForm !== 'undefined' && authForm?.name) ? authForm.name : '현장 작업자';
    const senderRole = (typeof authForm !== 'undefined' && authForm?.role) ? authForm.role : '작업자';
    const senderLocation = (typeof authForm !== 'undefined' && authForm?.location) ? authForm.location : '지점';

await addDoc(collection(db, "chat_messages"), {
        sender: `${senderLocation} ${senderName}`,
        senderDeviceId: localStorage.getItem('glasurit_device_id') || '',
        role: senderRole,
        text: chatInput.trim(),
        createdAt: Date.now()
      });
    setChatInput("");
  } catch (err) {
    console.error("톡 전송 에러:", err);
  }
};

// 📋 게시글 등록 함수 (안전장치 적용)
const handleCreatePost = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!newPostTitle || !newPostTitle.trim() || !newPostContent || !newPostContent.trim()) {
    alert("제목과 내용을 모두 입력해주세요.");
    return;
  }

  try {
    const authorName = (typeof authForm !== 'undefined' && authForm?.name) ? authForm.name : '현장 작업자';
    const authorLocation = (typeof authForm !== 'undefined' && authForm?.location) ? authForm.location : '지점';
    const colorCodeVal = '일반';

    await addDoc(collection(db, "community_posts"), {
      author: `${authorLocation} ${authorName}`,
      title: newPostTitle.trim(),
      content: newPostContent.trim(),
      colorCode: colorCodeVal,
      createdAt: Date.now()
    });
    
    setNewPostTitle("");
    setNewPostContent("");
    alert("✅ 현장 노하우 및 시편 데이터가 공유 게시판에 등록되었습니다!");
  } catch (err) {
    console.error("게시판 등록 에러:", err);
  }
};
  const handleApprovalConfirm = () => {
    localStorage.setItem('glasurit_saved_auth_profile', JSON.stringify(authForm));
    setShowApprovalSuccess(false);
    setIsAuthorized(true);
    localStorage.setItem('glasurit_auth_data', JSON.stringify({ passed: true, timestamp: Date.now() }));
  };

  const [isLoaded, setIsLoaded] = useState(false);
  const [toners, setToners] = useState<any[]>([{ id: `b_init`, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }]);
  const [pearlToners, setPearlToners] = useState<any[]>([{ id: `p_init`, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }]);
  const [isThreeCoatMode, setIsThreeCoatMode] = useState(false);
  const [isCandyCoatMode, setIsCandyCoatMode] = useState(false);
  
  const [candyClear, setCandyClear] = useState("100.0");
  const [candyHardener, setCandyHardener] = useState("36.0");
  const [candyThinner, setCandyThinner] = useState("6.0");
  const [candyCode, setCandyCode] = useState("");
  const [candyAdditive, setCandyAdditive] = useState("2.0");
  const candyAdditiveRef = useRef<HTMLInputElement | null>(null);

  // 🌟 투명(Clear) 스마트 배합기 & 수동/자동 하이브리드 상태 변수
  const [isClearCoatMode, setIsClearCoatMode] = useState(false);
  const [isClearAutoCalc, setIsClearAutoCalc] = useState(true);
  const [clearCode, setClearCode] = useState("8055");
  const [clearWeight, setClearWeight] = useState("100.0");
  const [hardenerCode, setHardenerCode] = useState("3225");
  const [hardenerWeight, setHardenerWeight] = useState("33.3");
  const [thinnerCode, setThinnerCode] = useState("9034");
  const [thinnerWeight, setThinnerWeight] = useState("13.3");
  const [clearRatioPreset, setClearRatioPreset] = useState("3:1+10%");

  const [targetColorCode, setTargetColorCode] = useState(''); 
  const [vehicleNumber, setVehicleNumber] = useState(''); 
  const [carModel, setCarModel] = useState(''); 
  const [jobDescription, setJobDescription] = useState(''); 
  const [specialNotes, setSpecialNotes] = useState('');
  const [registrationDate, setRegistrationDate] = useState(new Date().toISOString().split('T')[0]);
  const [totalBaseWeight, setTotalBaseWeight] = useState("0"); 
  const [totalPearlWeight, setTotalPearlWeight] = useState("0"); 
  const [totalFinalWeight, setTotalFinalWeight] = useState("0");
  const [selectedTonerForView, setSelectedTonerForView] = useState<string | null>(null);
  
  const [memoModal, setMemoModal] = useState<{isOpen: boolean, id: string, code: string, isPearl: boolean, text: string, history: string[]}>({isOpen: false, id: '', code: '', isPearl: false, text: '', history: []});

  const [activeTab, setActiveTab] = useState<'90LINE'|'100LINE'|'22LINE'|'68LINE'|'EFFECT'|'ADDITIVE'>('90LINE');
  
  const [isGlossaryModalOpen, setIsGlossaryModalOpen] = useState(false);
  const [isProcessOpen, setIsProcessOpen] = useState(false);
  const [hasUnreadUpdate, setHasUnreadUpdate] = useState(() => {
    try {
      return localStorage.getItem('josek_seen_patch_version') !== PATCH_HISTORY[0].version;
    } catch {
      return true;
    }
  });
  
  const [isBoardOpen, setIsBoardOpen] = useState(false); 
  const [isShareModalOpen, setIsShareModalOpen] = useState(false); 
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false); 
  const [viewingPost, setViewingPost] = useState<any>(null); 
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [editPostForm, setEditPostForm] = useState({ brand: '', code: '', spec: '' });

  const [isCloudModalOpen, setIsCloudModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [attachedImages, setAttachedImages] = useState<string[]>([]);
  const [previewModalImage, setPreviewModalImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false); 

  const [boardSearch, setBoardSearch] = useState(''); 
  const [boardBrandFilter, setBoardBrandFilter] = useState('전체');
  
  const [snapshots, setSnapshots] = useState<any[]>([]);
  const [isSnapshotModalOpen, setIsSnapshotModalOpen] = useState(false);
  const [selectedSnapshot, setSelectedSnapshot] = useState<any>(null);
// 투명 수동 배합 바 토글 상태
  const [isClearManualOpen, setIsClearManualOpen] = useState(false);
  // 클리어 가이드 브랜드 및 제품 선택 상태
  const [activeGuideTab, setActiveGuideTab] = useState<'theory'|'spectrum'|'effect'|'special'|'clear'>('spectrum');
  
  const [zoomedImage, setZoomedImage] = useState<any>(null);
  const [imgScale, setImgScale] = useState(1);
  const [pinchDist, setPinchDist] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scrollStart, setScrollStart] = useState({ x: 0, y: 0 });
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [isPearlGuideOpen, setIsPearlGuideOpen] = useState(false);
  const [activePearlLevel, setActivePearlLevel] = useState(6);
  
  const [boardPosts, setBoardPosts] = useState<BoardPost[]>([
      { id: 1, brand: '현대', code: 'UG4', date: '2026-09-11 14:30', likes: 12, views: 45, author: '윤프로', spec: '이색 심함, 보카시 블렌딩 필수', baseFormula: [{code: 'WT 321', adjustedWeight: '15.5'}], pearlFormula: [], isThreeCoat: false, images: [], deletedImages: [] }
  ]);

  const codeRefs = useRef<{ [key: string]: HTMLInputElement | null }>({}); 
  const weightRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const [focusTarget, setFocusTarget] = useState<{id: string, type: 'code'|'weight', tempInput?: HTMLInputElement} | null>(null); 
  const [catalogSearch, setCatalogSearch] = useState(''); 
  const [oemSearch, setOemSearch] = useState('');         
  
  const [isBaseMetallic, setIsBaseMetallic] = useState(false); 
  const [isPearlMetallic, setIsPearlMetallic] = useState(false);
  const [scaleFactor, setScaleFactor] = useState("2");

  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false);
  const [selectedWheelIndex, setSelectedWheelIndex] = useState<number | null>(null);
  
  const [paletteDrops, setPaletteDrops] = useState({ red: 0, blue: 0, yellow: 0, green: 0, white: 0, black: 0 });

  const isAnyModalOpen = isUsersModalOpen || isGlossaryModalOpen || isBoardOpen || isShareModalOpen || isExcelModalOpen || !!viewingPost || isCloudModalOpen || !!previewModalImage || !!zoomedImage || memoModal.isOpen || isSnapshotModalOpen || isProcessOpen || isConfiguratorOpen || isPearlGuideOpen;

  const handleWheelClick = (index: number) => { setSelectedWheelIndex(index); };

  const activeCodes = [...toners, ...pearlToners, ...(isCandyCoatMode && candyCode ? [{code: candyCode}] : [])].map(t => t.code).filter(c => c !== '');
  
  const sortedCatalog = [...catalogData].filter(item => {
    const code = item.code;
    if (activeTab === '90LINE') return code.startsWith('90-');
    if (activeTab === '100LINE') return code.startsWith('100-');
    if (activeTab === '22LINE') return code.startsWith('22-');
    if (activeTab === '68LINE') return code.startsWith('68-');
    if (activeTab === 'EFFECT') return code.startsWith('93-') || code.startsWith('98-') || ['90-A34', '90-A35'].includes(code) || code.startsWith('11-');
    if (activeTab === 'ADDITIVE') return code.startsWith('H-') || code.startsWith('R-') || code.startsWith('285-') || code.startsWith('923-') || code === '522-111' || code === '352-91' || code.includes('E3') || code.includes('8.500');
    return true;
  }).sort((a, b) => { 
      const aActive = activeCodes.includes(a.code); const bActive = activeCodes.includes(b.code); 
      if (aActive && !bActive) return -1; if (!aActive && bActive) return 1; return 0; 
  }).filter(item => {
      const searchTxt = catalogSearch.toUpperCase();
      if (!searchTxt.trim()) return true;
      const searchTerms = searchTxt.split(/\s+/).filter(Boolean);
      const fullString = `${String(item.code || '')} ${String(item.role || '')} ${String(item.desc || '')}`.toUpperCase();
      return searchTerms.every(term => fullString.includes(term));
  });

  const filteredOemColors = OEM_COLORS.filter(c => {
      const searchTxt = oemSearch.toUpperCase();
      if (!searchTxt.trim()) return false;
      const searchTerms = searchTxt.split(/\s+/).filter(Boolean);
      const fullString = `${String(c.code || '')} ${String(c.name || '')}`.toUpperCase();
      return searchTerms.every(term => fullString.includes(term));
  });

  useEffect(() => { document.title = "조색 Pro"; }, []);

  useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768);
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
      const handleFocusIn = (e: FocusEvent) => { if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) setIsKeyboardOpen(true); };
      const handleFocusOut = () => { setTimeout(() => { if (!['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')) setIsKeyboardOpen(false); }, 150); };
      window.addEventListener('focusin', handleFocusIn); window.addEventListener('focusout', handleFocusOut);
      return () => { window.removeEventListener('focusin', handleFocusIn); window.removeEventListener('focusout', handleFocusOut); };
  }, []);

  useEffect(() => {
      if (boardPosts.length > 0) {
          const now = Date.now(); const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000; let changed = false;
          const cleanedPosts = boardPosts.map(post => {
              if (post.deletedImages && post.deletedImages.length > 0) {
                  const validTrash = post.deletedImages.filter(img => now - img.deletedAt < THREE_DAYS_MS);
                  if (validTrash.length !== post.deletedImages.length) { changed = true; return { ...post, deletedImages: validTrash }; }
              }
              return post;
          });
          if (changed) setBoardPosts(cleanedPosts);
      }
  }, [boardPosts]);

  useEffect(() => {
    let meta = document.querySelector('meta[name="viewport"]');
    if (zoomedImage) {
        if (meta) meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0'); 
    } else {
        if (meta) meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'); 
    }
    return () => { if (meta) meta.setAttribute('content', 'width=device-width, initial-scale=1'); };
  }, [zoomedImage]);

  useEffect(() => {
      const el = scrollContainerRef.current; if (!el || !zoomedImage || zoomedImage.id === 12) return; 
      const handleNativeWheel = (e: WheelEvent) => { e.preventDefault(); const delta = e.deltaY < 0 ? 0.01 : -0.01; setImgScale(s => Number(Math.max(1, Math.min(s + delta, 5)).toFixed(2))); };
      el.addEventListener('wheel', handleNativeWheel, { passive: false });
      return () => el.removeEventListener('wheel', handleNativeWheel);
  }, [zoomedImage]);

  const handleMouseDown = (e: React.MouseEvent) => { if (imgScale > 1 && scrollContainerRef.current) { setIsDragging(true); setDragStart({ x: e.clientX, y: e.clientY }); setScrollStart({ x: scrollContainerRef.current.scrollLeft, y: scrollContainerRef.current.scrollTop }); } };
  const handleMouseMove = (e: React.MouseEvent) => { if (isDragging && scrollContainerRef.current) { const dx = e.clientX - dragStart.x; const dy = e.clientY - dragStart.y; scrollContainerRef.current.scrollLeft = scrollStart.x - dx; scrollContainerRef.current.scrollTop = scrollStart.y - dy; } };
  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => { if (e.touches.length === 2) { setPinchDist(Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)); } };
  const handleTouchMove = (e: React.TouchEvent) => { if (e.touches.length === 2) { const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinchDist > 0) setImgScale(s => Math.min(Math.max(1, s + (dist - pinchDist) / 150), 5)); setPinchDist(dist); } };
  const handleTouchEnd = () => { setPinchDist(0); };

  const openImageModal = (img: any) => { setZoomedImage(img); setImgScale(1); };
  
  const currentImgIndex = zoomedImage ? ALL_GUIDE_IMAGES.findIndex(img => img.id === zoomedImage.id) : -1;
  const handleNextImage = (e: React.MouseEvent) => {
      e.stopPropagation();
      const jumpAmount = isMobile ? 1 : 2;
      if(currentImgIndex >= 0 && currentImgIndex < ALL_GUIDE_IMAGES.length - jumpAmount) {
          setZoomedImage(ALL_GUIDE_IMAGES[currentImgIndex + jumpAmount]);
          setImgScale(1);
      } else if (currentImgIndex >= 0 && currentImgIndex < ALL_GUIDE_IMAGES.length - 1) {
          setZoomedImage(ALL_GUIDE_IMAGES[currentImgIndex + 1]);
          setImgScale(1);
      }
  };
  const handlePrevImage = (e: React.MouseEvent) => {
      e.stopPropagation();
      const jumpAmount = isMobile ? 1 : 2;
      if(currentImgIndex >= jumpAmount) {
          setZoomedImage(ALL_GUIDE_IMAGES[currentImgIndex - jumpAmount]);
          setImgScale(1);
      } else if (currentImgIndex > 0) {
          setZoomedImage(ALL_GUIDE_IMAGES[currentImgIndex - 1]);
          setImgScale(1);
      }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search); const d = urlParams.get('d'); 
        const ori = window.location.origin;
        if (!ori.includes('google') && !ori.includes('gemini') && !ori.includes('null')) localStorage.setItem('hitec_clean_domain', ori);
        let loadedFromUrl = false;
        if (d) {
            const safeD = d.replace(/ /g, '+'); 
            try {
                let decodedStr = '';
                if (safeD.includes('%7B') || safeD.includes('{')) { decodedStr = decodeURIComponent(safeD); } 
                else if (!safeD.includes('|') && !safeD.includes('%')) { try { decodedStr = decodeURIComponent(escape(atob(safeD))); } catch(e) { decodedStr = atob(safeD); } } 
                else { decodedStr = decodeURIComponent(safeD.replace(/%7C/g, '|')); }
                let parsedData = null;
                if (decodedStr.startsWith('{')) { parsedData = JSON.parse(decodedStr); } 
                else {
                    const parts = decodedStr.split('|');
                    if(parts.length >= 6) parsedData = { v: parts[0] || '', m: parts[1] || '', c: parts[2] || '', j: parts[3] || '', n: parts[4] || '', b: unpackToners(parts[5]), p: unpackToners(parts[6]), t: parts[7] === '1', date: parts[8] || '' };
                }
                if (parsedData) { 
                    setVehicleNumber(parsedData.v || ''); setCarModel(parsedData.m || ''); setTargetColorCode(parsedData.c || ''); setJobDescription(parsedData.j || ''); setSpecialNotes(parsedData.n || '');
                    if(parsedData.b && parsedData.b.length > 0) setToners(parsedData.b); if(parsedData.p && parsedData.p.length > 0) setPearlToners(parsedData.p);
                    setIsThreeCoatMode(parsedData.t || false); if(parsedData.date) setRegistrationDate(parsedData.date);
                    window.history.replaceState({}, document.title, window.location.pathname); loadedFromUrl = true; 
                }
            } catch (e) {}
        }
        if (!loadedFromUrl) {
            const savedBase = localStorage.getItem('hitec_base'); const savedPearl = localStorage.getItem('hitec_pearl'); const savedCode = localStorage.getItem('hitec_code'); const savedMode = localStorage.getItem('hitec_mode'); const savedVehicle = localStorage.getItem('hitec_vehicle'); const savedCarModel = localStorage.getItem('hitec_carmodel'); const savedJob = localStorage.getItem('hitec_job'); const savedNotes = localStorage.getItem('hitec_notes'); const savedBoard = localStorage.getItem('hitec_board_mock'); const savedSnapshots = localStorage.getItem('hitec_snapshots');
            const savedClear = localStorage.getItem('hitec_clear'); const savedCandy = localStorage.getItem('hitec_candy');
            if (savedBase) setToners(JSON.parse(savedBase)); if (savedPearl) setPearlToners(JSON.parse(savedPearl)); if (savedCode) setTargetColorCode(savedCode); if (savedMode) setIsThreeCoatMode(JSON.parse(savedMode)); if (savedVehicle) setVehicleNumber(savedVehicle); if (savedCarModel) setCarModel(savedCarModel); if (savedJob) setJobDescription(savedJob); if (savedNotes) setSpecialNotes(savedNotes); if (savedBoard) setBoardPosts(JSON.parse(savedBoard)); if (savedSnapshots) setSnapshots(JSON.parse(savedSnapshots));
            if (savedClear) {
                const c = JSON.parse(savedClear);
                setIsClearCoatMode(c.isClearCoatMode ?? false);
                setIsClearAutoCalc(c.isClearAutoCalc ?? true);
                setClearCode(c.clearCode || "8055");
                setClearWeight(c.clearWeight || "100.0");
                setHardenerCode(c.hardenerCode || "3225");
                setHardenerWeight(c.hardenerWeight || "33.3");
                setThinnerCode(c.thinnerCode || "9034");
                setThinnerWeight(c.thinnerWeight || "13.3");
                setClearRatioPreset(c.clearRatioPreset || "3:1+10%");
            }
            if (savedCandy) {
                const c = JSON.parse(savedCandy);
                setIsCandyCoatMode(c.isCandyCoatMode ?? false);
                setCandyCode(c.candyCode || "");
                setCandyAdditive(c.candyAdditive || "2.0");
                setCandyClear(c.candyClear || "100.0");
                setCandyHardener(c.candyHardener || "36.0");
                setCandyThinner(c.candyThinner || "6.0");
            }
        }
        setIsLoaded(true); 
    }
  }, []);

  useEffect(() => {
      const urlParams = new URLSearchParams(window.location.search); if (urlParams.get('d')) return;
      if (isLoaded && typeof window !== 'undefined') {
          try {
              localStorage.setItem('hitec_base', JSON.stringify(toners)); localStorage.setItem('hitec_pearl', JSON.stringify(pearlToners)); localStorage.setItem('hitec_code', targetColorCode); localStorage.setItem('hitec_mode', JSON.stringify(isThreeCoatMode)); localStorage.setItem('hitec_vehicle', vehicleNumber); localStorage.setItem('hitec_carmodel', carModel); localStorage.setItem('hitec_job', jobDescription); localStorage.setItem('hitec_notes', specialNotes); localStorage.setItem('hitec_board_mock', JSON.stringify(boardPosts)); localStorage.setItem('hitec_snapshots', JSON.stringify(snapshots));
              localStorage.setItem('hitec_clear', JSON.stringify({ isClearCoatMode, isClearAutoCalc, clearCode, clearWeight, hardenerCode, hardenerWeight, thinnerCode, thinnerWeight, clearRatioPreset }));
              localStorage.setItem('hitec_candy', JSON.stringify({ isCandyCoatMode, candyCode, candyAdditive, candyClear, candyHardener, candyThinner }));
          } catch (e: any) {
              if (e.name === 'QuotaExceededError' || e.message?.includes('Quota')) alert("⚠️ [경고] 기기의 저장 용량이 꽉 찼습니다!\n기존 데이터가 날아가는 것을 방지하기 위해 불필요한 데이터를 삭제해주세요.");
          }
      }
  }, [toners, pearlToners, targetColorCode, isThreeCoatMode, vehicleNumber, carModel, jobDescription, specialNotes, boardPosts, snapshots, isClearCoatMode, isClearAutoCalc, clearCode, clearWeight, hardenerCode, hardenerWeight, thinnerCode, thinnerWeight, clearRatioPreset, isCandyCoatMode, candyCode, candyAdditive, candyClear, candyHardener, candyThinner, isLoaded]);

  useEffect(() => {
    const baseTotal = toners.reduce((sum, t) => sum + safeNum(parseFloat(t.adjustedWeight)), 0); 
    const pearlTotal = pearlToners.reduce((sum, t) => sum + safeNum(parseFloat(t.adjustedWeight)), 0);
    setTotalBaseWeight(formatWeight(baseTotal)); setTotalPearlWeight(formatWeight(pearlTotal));
    
    const baseRate = isBaseMetallic ? 0.5 : 0.1; const pearlRate = isPearlMetallic ? 0.5 : 0.1; const finalTotal = (baseTotal * (1 + baseRate)) + (isThreeCoatMode ? (pearlTotal * (1 + pearlRate)) : 0);
    setTotalFinalWeight(formatWeight(finalTotal));
    
    const checkMetallic = (list: any[]) => list.some(t => { const type = (TONER_DB[t.code] || TONER_DB[resolveCode(t.code)])?.type || ''; return type !== 'solid' && type !== 'binder' && type !== '' && type !== 'candy'; });
    setIsBaseMetallic(checkMetallic(toners)); setIsPearlMetallic(checkMetallic(pearlToners));
  }, [toners, pearlToners, isThreeCoatMode]);

  useEffect(() => {
      if (focusTarget) {
          let attempts = 0; 
          const interval = setInterval(() => {
              const el = focusTarget.type === 'code' ? codeRefs.current[focusTarget.id] : weightRefs.current[focusTarget.id];
              if (el) { el.focus(); if (focusTarget.tempInput) focusTarget.tempInput.remove(); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); clearInterval(interval); setFocusTarget(null); }
              attempts++; if (attempts > 20) { clearInterval(interval); if (focusTarget.tempInput) focusTarget.tempInput.remove(); setFocusTarget(null); }
          }, 50); 
          return () => clearInterval(interval);
      }
  }, [focusTarget, toners, pearlToners]);

  const handleScaleAll = (isMultiply: boolean) => {
    const factor = parseFloat(scaleFactor); if (isNaN(factor) || factor <= 0) { alert("올바른 배율 상수를 입력하세요."); return; }
    const scale = (valStr: string) => { const val = parseFloat(valStr); if (isNaN(val) || val === 0) return valStr; const calcVal = isMultiply ? (val * 100000 * factor) / 100000 : (val * 100000) / (factor * 100000); return String(Number(Math.round(calcVal * 100000) / 100000)); };
    const applyScale = (list: any[]) => list.map(t => { if (!t.adjustedWeight) return t; const newVal = scale(t.adjustedWeight); const currentHistory = t.history || []; const nextHistory = (currentHistory.length === 0 || currentHistory[currentHistory.length - 1] !== newVal) ? [...currentHistory, newVal] : currentHistory; return { ...t, adjustedWeight: newVal, history: nextHistory }; });
    setToners(applyScale(toners)); setPearlToners(applyScale(pearlToners));
  };

  const getSimulatedColor = (drops: any) => {
      const total = drops.red + drops.blue + drops.yellow + drops.green + drops.white + drops.black;
      if (total === 0) return { name: '비어있음 (색상을 추가하세요)', hex: '#1e293b', r: 30, g: 41, b: 59 };

      let c = (drops.blue * 1 + drops.green * 1) / total;
      let m = (drops.red * 1 + drops.blue * 0.5) / total;
      let y = (drops.yellow * 1 + drops.red * 1 + drops.green * 1) / total;
      let k = (drops.black * 1) / total;

      const concentration = 1 - (drops.white / total);
      c *= concentration; m *= concentration; y *= concentration;

      const r = Math.round(255 * (1 - c) * (1 - k));
      const g = Math.round(255 * (1 - m) * (1 - k));
      const b = Math.round(255 * (1 - y) * (1 - k));
      const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;

      let name = '';
      const active = Object.keys(drops).filter(k => drops[k] > 0 && k !== 'white' && k !== 'black');
      if (active.length === 1) {
          const names: any = { red: '빨강 (Red)', blue: '파랑 (Blue)', yellow: '노랑 (Yellow)', green: '초록 (Green)' };
          name = names[active[0]];
      } else if (active.includes('red') && active.includes('blue') && active.includes('yellow')) { name = '탁한 회갈색 (Muddy Brown)';
      } else if (active.includes('red') && active.includes('blue')) { name = '보라 (Purple)';
      } else if (active.includes('red') && active.includes('yellow')) { name = '주황 (Orange)';
      } else if (active.includes('blue') && active.includes('yellow')) { name = '청록/녹색 (Teal/Green)';
      } else if (active.includes('red') && active.includes('green')) { name = '갈색 (Brown)';
      } else if (active.includes('blue') && active.includes('green')) { name = '바다색 (Deep Cyan)';
      } else if (active.includes('yellow') && active.includes('green')) { name = '연두 (Yellow-Green)';
      } else if (active.length === 0) { name = '무채색';
      } else { name = '혼합색 (Mixed)'; }

      if (drops.white > 0 && drops.black === 0 && active.length > 0) name = `파스텔 ${name}`;
      if (drops.black > 0 && active.length > 0) name = `어두운 ${name}`;
      if (drops.white > 0 && drops.black > 0 && active.length === 0) name = '회색 (Gray)';
      if (drops.white > 0 && drops.black === 0 && active.length === 0) name = '흰색 (White)';
      if (drops.black > 0 && drops.white === 0 && active.length === 0) name = '검정 (Black)';

      return { name, hex, r, g, b };
  };

  const handleClearAllInfo = () => { 
      if(!window.confirm("모든 입력 데이터를 초기화하시겠습니까?")) return;
      setToners([{ id: `b_${Date.now()}`, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }]); setPearlToners([{ id: `p_${Date.now()}`, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }]); 
      setTargetColorCode(''); setVehicleNumber(''); setCarModel(''); setJobDescription(''); setSpecialNotes(''); setRegistrationDate(new Date().toISOString().split('T')[0]); setSelectedTonerForView(null); 
      setSnapshots([]); setCatalogSearch(''); setOemSearch(''); setAttachedImages([]);
  };
  const handleResetFormula = () => { 
      if(!window.confirm("현재 배합과 수정 내역을 모두 리셋하시겠습니까?")) return;
      setToners([{ id: `b_${Date.now()}`, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }]); setPearlToners([{ id: `p_${Date.now()}`, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }]); setSelectedTonerForView(null); 
      setSnapshots([]); setCatalogSearch(''); setOemSearch(''); setAttachedImages([]);
  };

  const resolveCode = (rawVal: string): string => {
    const val = rawVal.toUpperCase().trim();
    if (!val) return val;
    if (shortcuts[val]) return shortcuts[val];
    if (TONER_DB[val]) return val;
    const keys = Object.keys(TONER_DB);
    const exact    = keys.find(k => k === val);
    const stripped = keys.find(k => k.replace(/[-\/]/g,'') === val.replace(/[-\/]/g,''));
    const starts   = keys.find(k => k.startsWith(val));
    const includes = keys.find(k => k.includes(val));
    return exact || stripped || starts || includes || val;
  };

  const handleCodeChange = (id: string, newCode: string, isPearl = false) => {
    const val = newCode.toUpperCase().replace(/[^A-Z0-9/.\- ]/g, '');
    const setter = isPearl ? setPearlToners : setToners;
    let finalCode = val;
    const isLongEnough = val.length >= 3;
    if (isLongEnough && (TONER_DB[val] || shortcuts[val])) {
      finalCode = shortcuts[val] || val;
      setFocusTarget({ id, type: 'weight' });
    }
    setter(prev => prev.map(t => t.id === id ? { ...t, code: finalCode } : t));
  };

  const handleCodeBlur = (id: string, isPearl = false) => {
    const setter = isPearl ? setPearlToners : setToners;
    setter(prev => prev.map(t => {
      if (t.id !== id || !t.code.trim()) return t;
      return { ...t, code: resolveCode(t.code) };
    }));
  };

  const handleWeightInputChange = (id: string, rawValue: string, isPearl = false) => {
    let val = rawValue.replace(/[^0-9.]/g, ''); const parts = val.split('.'); if (parts.length > 2) val = parts[0] + '.' + parts.slice(1).join(''); 
    if (val === '') val = ''; else if (val.length > 1 && val.startsWith('0') && val[1] !== '.') val = val.replace(/^0+/, ''); else if (val.startsWith('.')) val = '0' + val; 
    if (isPearl) setPearlToners(pearlToners.map(t => t.id === id ? { ...t, adjustedWeight: val } : t)); else setToners(toners.map(t => t.id === id ? { ...t, adjustedWeight: val } : t));
  };
  const handleWeightBlur = (id: string, value: string, isPearl = false) => {
    if (!value) return; const setter = isPearl ? setPearlToners : setToners;
    setter(prev => prev.map(t => { if (t.id === id) { const currentHistory = t.history || []; if (currentHistory.length === 0 || currentHistory[currentHistory.length - 1] !== value) return { ...t, history: [...currentHistory, value] }; } return t; }));
  };
  const handleWeightKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: string, isPearl = false) => { if (e.key === 'Enter') { e.preventDefault(); const newId = `new_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`; const newToner = { id: newId, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }; if (isPearl) setPearlToners([...pearlToners, newToner]); else setToners([...toners, newToner]); setFocusTarget({ id: newId, type: 'code' }); } };
  const removeToner = (id: string, isPearl = false) => { if (isPearl) setPearlToners(pearlToners.filter(t => t.id !== id)); else setToners(toners.filter(t => t.id !== id)); };

  const addToner = (isPearl = false) => { 
      let tempInput: HTMLInputElement | undefined;
      if (typeof window !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
          tempInput = document.createElement('input'); tempInput.type = 'number'; tempInput.style.position = 'fixed'; tempInput.style.top = '50%'; tempInput.style.left = '50%'; tempInput.style.opacity = '0'; tempInput.style.width = '1px'; tempInput.style.height = '1px'; document.body.appendChild(tempInput); tempInput.focus(); 
      }
      const newId = `new_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`; const newToner = { id: newId, code: '', adjustedWeight: "", history: [], memo: "", isExpanded: false }; 
      if (isPearl) setPearlToners([...pearlToners, newToner]); else setToners([...toners, newToner]); 
      setFocusTarget({ id: newId, type: 'code', tempInput }); 
  };

  const quickEditWeight = (id: string, delta: number, isPearl: boolean) => {
    const setter = isPearl ? setPearlToners : setToners;
    setter(prev => prev.map(t => { if(t.id === id) { let newVal = Math.max(0, (parseFloat(t.adjustedWeight) || 0) + delta); let strVal = String(Number(Math.round(newVal * 100000) / 100000)); const currentHistory = t.history || []; const nextHistory = (currentHistory.length === 0 || currentHistory[currentHistory.length - 1] !== strVal) ? [...currentHistory, strVal] : currentHistory; return { ...t, adjustedWeight: strVal, history: nextHistory }; } return t; }));
  };
  const toggleExpand = (id: string, isPearl: boolean) => { const setter = isPearl ? setPearlToners : setToners; setter(prev => prev.map(t => t.id === id ? { ...t, isExpanded: !t.isExpanded } : t)); };

  const generateShareText = () => {
    let baseListText = toners.filter(t => t.code).map(t => "  - " + t.code + " (" + ((TONER_DB[t.code] || TONER_DB[resolveCode(t.code)])?.role || '미지정') + "): " + formatWeight(t.adjustedWeight) + "g").join('\n'); 
    let resultText = "[조색 배합 지시서]\n================================\n📅 등록날짜: " + registrationDate + "\n🚗 차량번호: " + (vehicleNumber || '미지정') + "\n🚙 브랜드: " + (carModel || '미지정') + "\n🎨 컬러코드: " + (targetColorCode || '미지정') + "\n🛠️ 작업내용: " + (jobDescription || '미지정') + "\n📌 특이사항: " + (specialNotes || '없음') + "\n================================\n\n[▼ 베이스 코트]\n" + (baseListText || '  (데이터 없음)') + "\n--------------------------------\n▶ 베이스 총 중량(93-E3 포함): " + formatWeight(parseFloat(totalBaseWeight) * (isBaseMetallic ? 1.5 : 1.1)) + "g\n\n";
    if (isThreeCoatMode) {
        let pearlListText = pearlToners.filter(t => t.code).map(t => "  - " + t.code + " (" + ((TONER_DB[t.code] || TONER_DB[resolveCode(t.code)])?.role || '미지정') + "): " + formatWeight(t.adjustedWeight) + "g").join('\n'); 
        resultText += "[▼ 펄 코트]\n" + (pearlListText || '  (데이터 없음)') + "\n--------------------------------\n▶ 펄 코트 총 중량(93-E3 포함): " + formatWeight(parseFloat(totalPearlWeight) * (isPearlMetallic ? 1.5 : 1.1)) + "g\n\n";
    }
    if (isCandyCoatMode) { resultText += `[▼ 캔디 코트]\n  - ${candyCode || '첨가제'}: ${candyAdditive}g\n  - 클리어(7500): ${candyClear}g\n  - 경화제(7205): ${candyHardener}g\n  - 신너: ${candyThinner}g\n\n`; }
    if (isClearCoatMode) {
        const totClear = (parseFloat(clearWeight) || 0) + (parseFloat(hardenerWeight) || 0) + (parseFloat(thinnerWeight) || 0);
        resultText += `[▼ 투명(Clear) 코트 (${clearRatioPreset})]\n  - 주제(${clearCode}): ${clearWeight}g\n  - 경화제(${hardenerCode}): ${hardenerWeight}g\n  - 신너(${thinnerCode}): ${thinnerWeight}g\n  - 클리어 총 혼합량: ${totClear.toFixed(1)}g\n\n`;
    }
    resultText += "================================\n✨ 베이스+펄 최종 혼합량: " + totalFinalWeight + "g\n\n👉 링크:\n" + generateSyncUrl();
    return resultText;
  };

 const handleShareKakao = async () => {
    const text = generateShareText();
    // 1. 무조건 클립보드에 먼저 자동 복사
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {}
    }
    setIsShareModalOpen(false);
    // 2. 앱 선택 창 없이 바로 카카오톡 실행하여 친구/채팅방 선택 화면으로 직행
    window.location.href = `kakaotalk://send?text=${encodeURIComponent(text)}`;
  };

  const handleShareSMS = async () => {
    const text = generateShareText();
    // 1. 무조건 클립보드에 먼저 자동 복사
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {}
    }
    setIsShareModalOpen(false);
    // 2. 앱 선택 창 없이 바로 문자 메시지 작성 창으로 내용 채워서 직행
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    window.location.href = isIOS ? `sms:&body=${encodeURIComponent(text)}` : `sms:?body=${encodeURIComponent(text)}`;
  };
  const handleCopyAllText = () => { navigator.clipboard.writeText(generateShareText()).then(() => { alert("✅ 전체 텍스트가 복사되었습니다!\n원하시는 곳에 붙여넣기 하세요."); setIsShareModalOpen(false); }); };
  const handleShareNaverMail = () => { window.open(`https://mail.naver.com/v2/new?body=${encodeURIComponent(generateShareText())}`, '_blank'); setIsShareModalOpen(false); };
  const handleShareGoogleMail = () => { window.open(`https://mail.google.com/mail/?view=cm&fs=1&body=${encodeURIComponent(generateShareText())}`, '_blank'); setIsShareModalOpen(false); };
  
  const generateSyncUrl = () => { 
      let currentOrigin = localStorage.getItem('hitec_clean_domain') || window.location.origin; 
      const payloadStr = [vehicleNumber, carModel, targetColorCode, jobDescription, specialNotes, packToners(toners), isThreeCoatMode ? packToners(pearlToners) : '', isThreeCoatMode ? '1' : '0', registrationDate].join('|'); 
      return `${currentOrigin}${window.location.pathname}?d=${btoa(unescape(encodeURIComponent(payloadStr)))}`; 
  };

  const handleSendToPcKakao = () => {
      const shareUrl = generateSyncUrl();
      const shareText = `[조색 Pro] PC로 작업 보내기\n차량: ${vehicleNumber} / ${carModel}\n컬러: ${targetColorCode}\n👉 PC 카톡에서 아래 링크 클릭:\n${shareUrl}`;
      window.location.href = `kakaotalk://send?text=${encodeURIComponent(shareText)}`;
  };

  const handleCopyLinkForPc = () => {
      const url = generateSyncUrl();
      if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
          });
      }
  };

  const copyRichExcelToClipboard = async (htmlText: string, plainText: string, successMsg: string) => {
      if (typeof navigator !== 'undefined' && navigator.clipboard && (window as any).ClipboardItem) {
          try {
              const htmlBlob = new Blob([htmlText], { type: 'text/html' });
              const textBlob = new Blob([plainText], { type: 'text/plain' });
              const ClipboardItemConstructor = (window as any).ClipboardItem;
              const item = new ClipboardItemConstructor({ 'text/html': htmlBlob, 'text/plain': textBlob });
              await navigator.clipboard.write([item]);
              alert(successMsg);
              return;
          } catch (e) {}
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
          try {
              await navigator.clipboard.writeText(plainText);
              alert(successMsg + "\n(일반 텍스트 모드로 복사되었습니다.)");
              return;
          } catch (e) {}
      }
      try {
          const ta = document.createElement('textarea');
          ta.value = plainText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          alert(successMsg + "\n(폴백 텍스트 모드로 복사되었습니다.)");
      } catch (e) {
          alert("클립보드 복사에 실패했습니다.");
      }
  };

  const formatKoreanDateWithDay = (dateInput: string) => {
      const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      let d: Date;
      if (dateInput && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
          const [y, m, day] = dateInput.split('-').map(Number);
          d = new Date(y, m - 1, day);
      } else if (dateInput) {
          const parsed = new Date(dateInput);
          d = isNaN(parsed.getTime()) ? new Date() : parsed;
      } else {
          d = new Date();
      }
      return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${days[d.getDay()]}`;
  };

  const handleCopyExcelTemplate = () => {
      const headers = ['등록 날짜', '차량 번호', '브랜드/차종', '컬러코드', '작업내용', '특이사항', '도료 브랜드', '총 사용량', '배합 보기'];
      const thStyle = 'background-color:#fce7f3;color:#831843;font-weight:bold;text-align:center;border:1px solid #94a3b8;padding:6px 10px;';
      const tdStyle = 'border:1px solid #cbd5e1;padding:4px 8px;';
      const numTdStyle = 'border:1px solid #cbd5e1;padding:4px 8px;text-align:right;mso-number-format:"#,##0.##";';
      const spacerStyle = 'border:none;width:18px;';
      const searchHeaderStyle = 'background-color:#fce7f3;color:#831843;font-weight:bold;text-align:center;border:1px solid #94a3b8;padding:6px 10px;';
      const summaryHeaderStyle = 'background-color:#fdf2f8;color:#831843;font-weight:bold;text-align:center;border:1px solid #94a3b8;padding:6px 10px;';
      const labelStyle = 'background-color:#fff1f2;color:#831843;font-weight:bold;border:1px solid #94a3b8;padding:4px 8px;text-align:left;';
      const searchInputStyle = 'background-color:#fef08a;color:#713f12;font-weight:bold;border:2px solid #eab308;padding:4px 8px;text-align:center;';
      const valStyle = 'background-color:#ffffff;color:#1e293b;font-weight:bold;border:1px solid #94a3b8;padding:4px 8px;text-align:left;';
      const sumNumStyle = 'background-color:#fff1f2;color:#1e293b;font-weight:bold;border:1px solid #94a3b8;padding:4px 8px;text-align:right;mso-number-format:"#,##0.##";';
      const totalLabelStyle = 'background-color:#fce7f3;color:#831843;font-weight:bold;border:1px solid #94a3b8;padding:4px 8px;text-align:left;';
      const totalValStyle = 'background-color:#fbcfe8;color:#831843;font-weight:bold;border:1px solid #94a3b8;padding:4px 8px;text-align:right;mso-number-format:"#,##0.##";';

      const rightRows: Record<number, { type: 'header' | 'searchInput' | 'searchVal' | 'summary' | 'total'; label: string; formula: string }> = {
          1: { type: 'header', label: '🔍 차량번호 검색기', formula: '' },
          2: { type: 'searchInput', label: '검색어 (뒤 4자리)', formula: '' },
          3: { type: 'searchVal', label: '입고일', formula: '=IF(L2="","",IFERROR(INDEX(A2:A500,MATCH("*"&L2&"*",B2:B500,0)),"미등록"))' },
          4: { type: 'searchVal', label: '차종/코드', formula: '=IF(L2="","",IFERROR(INDEX(C2:C500,MATCH("*"&L2&"*",B2:B500,0))&" / "&INDEX(D2:D500,MATCH("*"&L2&"*",B2:B500,0)),"-"))' },
          5: { type: 'searchVal', label: '도료/사용량', formula: '=IF(L2="","",IFERROR(INDEX(G2:G500,MATCH("*"&L2&"*",B2:B500,0))&" / "&INDEX(H2:H500,MATCH("*"&L2&"*",B2:B500,0))&"g","-"))' },
          6: { type: 'searchVal', label: '배합 보기', formula: '=IF(L2="","",IFERROR(INDEX(I2:I500,MATCH("*"&L2&"*",B2:B500,0)),"-"))' },
          8: { type: 'header', label: '📊 월별 요약 현황', formula: '' },
          9: { type: 'summary', label: '총 입고 대수', formula: '=COUNTA(B2:B500)' },
          10: { type: 'summary', label: '워터큐 건수', formula: '=COUNTIF(G2:G500,"워터큐")' },
          11: { type: 'summary', label: '워터큐 사용량(g)', formula: '=SUMIF(G2:G500,"워터큐",H2:H500)' },
          12: { type: 'summary', label: '스피스헥커 건수', formula: '=COUNTIF(G2:G500,"스피스헥커")' },
          13: { type: 'summary', label: '스피스헥커 사용량(g)', formula: '=SUMIF(G2:G500,"스피스헥커",H2:H500)' },
          14: { type: 'summary', label: '글라슈리트 건수', formula: '=COUNTIF(G2:G500,"글라슈리트")' },
          15: { type: 'summary', label: '글라슈리트 사용량(g)', formula: '=SUMIF(G2:G500,"글라슈리트",H2:H500)' },
          16: { type: 'total', label: '전체 총 사용량(g)', formula: '=SUM(H2:H500)' }
      };

      const htmlRows: string[] = [];
      const plainRows: string[] = [];

      // Row 1: A1:I1 헤더 + J1 공백 + K1:L1 검색기 제목
      htmlRows.push(
          '<tr>' +
          headers.map(h => `<th style="${thStyle}">${h}</th>`).join('') +
          `<td style="${spacerStyle}"></td>` +
          `<th colspan="2" style="${searchHeaderStyle}">${rightRows[1].label}</th>` +
          '</tr>'
      );
      plainRows.push([...headers, '', rightRows[1].label, ''].join('\t'));

      // Rows 2..30
      for (let r = 2; r <= 30; r++) {
          const leftHtml =
              `<td style="${tdStyle}text-align:center;"></td>` +
              `<td style="${tdStyle}text-align:center;"></td>` +
              `<td style="${tdStyle}"></td>` +
              `<td style="${tdStyle}text-align:center;"></td>` +
              `<td style="${tdStyle}"></td>` +
              `<td style="${tdStyle}"></td>` +
              `<td style="${tdStyle}text-align:center;"></td>` +
              `<td style="${numTdStyle}"></td>` +
              `<td style="${tdStyle}text-align:center;"></td>` +
              `<td style="${spacerStyle}"></td>`;
          const leftPlain = ['', '', '', '', '', '', '', '', '', ''];

          const rr = rightRows[r];
          let rightHtml = '<td></td><td></td>';
          let rightPlain = ['', ''];
          if (rr) {
              if (rr.type === 'header') {
                  rightHtml = `<th colspan="2" style="${summaryHeaderStyle}">${rr.label}</th>`;
                  rightPlain = [rr.label, ''];
              } else if (rr.type === 'searchInput') {
                  rightHtml = `<td style="${labelStyle}">${rr.label}</td><td style="${searchInputStyle}"></td>`;
                  rightPlain = [rr.label, ''];
              } else if (rr.type === 'searchVal') {
                  rightHtml = `<td style="${labelStyle}">${rr.label}</td><td style="${valStyle}">${rr.formula}</td>`;
                  rightPlain = [rr.label, rr.formula];
              } else if (rr.type === 'total') {
                  rightHtml = `<td style="${totalLabelStyle}">${rr.label}</td><td style="${totalValStyle}">${rr.formula}</td>`;
                  rightPlain = [rr.label, rr.formula];
              } else {
                  rightHtml = `<td style="${labelStyle}">${rr.label}</td><td style="${sumNumStyle}">${rr.formula}</td>`;
                  rightPlain = [rr.label, rr.formula];
              }
          }

          htmlRows.push(`<tr>${leftHtml}${rightHtml}</tr>`);
          plainRows.push([...leftPlain, ...rightPlain].join('\t'));
      }

      const htmlText = `<meta charset="utf-8"><table style="border-collapse:collapse;font-family:'맑은 고딕',sans-serif;font-size:10pt;">${htmlRows.join('')}</table>`;
      const plainText = plainRows.join('\n');
      copyRichExcelToClipboard(htmlText, plainText, "✅ 월별 차량 입고 현황 + 차량번호 검색기 기본 양식(A1~L30 수식·서식 포함)이 복사되었습니다!\n엑셀 A1 셀에 바로 붙여넣기(Ctrl+V) 하세요.");
  };

  const handleDirectExcelCopy = () => {
      const brandName = '글라슈리트';
      const shareUrl = generateSyncUrl();
      const dateStr = formatKoreanDateWithDay(registrationDate);
      const vehStr = vehicleNumber.trim() || '미입력';
      const carStr = carModel.trim() || '미입력';
      const codeStr = targetColorCode.trim() || '미지정';
      const jobStr = jobDescription.trim() || '미입력';
      const noteStr = specialNotes.trim() || '-';
      const rawTotal = parseFloat(totalFinalWeight) || 0;
      const totalNumStr = Number.isInteger(rawTotal) ? String(rawTotal) : String(Number(rawTotal.toFixed(1)));

      const tdStyle = 'border:1px solid #cbd5e1;padding:4px 8px;';
      const numTdStyle = 'border:1px solid #cbd5e1;padding:4px 8px;text-align:right;mso-number-format:"#,##0.##";';
      const linkTdStyle = 'border:1px solid #cbd5e1;padding:4px 8px;text-align:center;';

      const htmlText = `<meta charset="utf-8"><table style="border-collapse:collapse;font-family:'맑은 고딕',sans-serif;font-size:10pt;"><tr>` +
          `<td style="${tdStyle}text-align:center;">${dateStr}</td>` +
          `<td style="${tdStyle}text-align:center;">${vehStr}</td>` +
          `<td style="${tdStyle}">${carStr}</td>` +
          `<td style="${tdStyle}text-align:center;">${codeStr}</td>` +
          `<td style="${tdStyle}">${jobStr}</td>` +
          `<td style="${tdStyle}">${noteStr}</td>` +
          `<td style="${tdStyle}text-align:center;font-weight:bold;">${brandName}</td>` +
          `<td style="${numTdStyle}">${totalNumStr}</td>` +
          `<td style="${linkTdStyle}"><a href="${shareUrl}" style="color:#2563eb;font-weight:bold;text-decoration:underline;">[${brandName} 배합 보기]</a></td>` +
          `</tr></table>`;

      const plainText = [
          dateStr,
          vehStr,
          carStr,
          codeStr,
          jobStr,
          noteStr,
          brandName,
          totalNumStr,
          `=HYPERLINK("${shareUrl}", "${brandName} 배합 보기")`
      ].join('\t');

      copyRichExcelToClipboard(htmlText, plainText, `✅ [${brandName}] 차량 입고 현황 1행 + 배합 보기 링크가 복사되었습니다!\n엑셀 A2 셀(또는 빈 줄 A열)에 붙여넣기(Ctrl+V) 하세요.`);
      setIsExcelModalOpen(false);
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
              const img = new Image();
              img.onload = () => {
                  const canvas = document.createElement('canvas'); let width = img.width; let height = img.height; const MAX_WIDTH = 600; const MAX_HEIGHT = 600;
                  if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } }
                  canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); ctx?.drawImage(img, 0, 0, width, height);
                  const compressedBase64 = canvas.toDataURL('image/jpeg', 0.5); 
                  setAttachedImages(prev => [...prev, compressedBase64]);
                  alert("📷 시편 사진이 안전하게 최적화되어 추가되었습니다!");
              };
              img.src = event.target?.result as string;
          };
          reader.readAsDataURL(file);
      }
  };

  const removeAttachedImage = (index: number) => { setAttachedImages(prev => prev.filter((_, i) => i !== index)); };

  const handleDeletePostImage = (postId: number, imgIdx: number) => {
      if (window.confirm("이 사진을 삭제하시겠습니까?\n\n(삭제된 사진은 휴지통에서 3일간 보관된 후 영구 삭제됩니다.)")) {
          setBoardPosts(prev => prev.map(p => {
              if (p.id === postId) { const newImages = [...p.images]; const removed = newImages.splice(imgIdx, 1)[0]; const deletedImages = p.deletedImages ? [...p.deletedImages] : []; deletedImages.push({ url: removed, deletedAt: Date.now() }); return { ...p, images: newImages, deletedImages }; } return p;
          }));
          if (viewingPost && viewingPost.id === postId) { const newImages = [...viewingPost.images]; const removed = newImages.splice(imgIdx, 1)[0]; const deletedImages = viewingPost.deletedImages ? [...viewingPost.deletedImages] : []; deletedImages.push({ url: removed, deletedAt: Date.now() }); setViewingPost({ ...viewingPost, images: newImages, deletedImages }); }
      }
  };

  const handleRestorePostImage = (postId: number, delIdx: number) => {
      setBoardPosts(prev => prev.map(p => {
          if (p.id === postId && p.deletedImages) { const newDeleted = [...p.deletedImages]; const restored = newDeleted.splice(delIdx, 1)[0]; return { ...p, images: [...p.images, restored.url], deletedImages: newDeleted }; } return p;
      }));
      if (viewingPost && viewingPost.id === postId) { const newDeleted = [...viewingPost.deletedImages]; const restored = newDeleted.splice(delIdx, 1)[0]; setViewingPost({ ...viewingPost, images: [...viewingPost.images, restored.url], deletedImages: newDeleted }); }
  };

  const handlePermanentDeletePostImage = (postId: number, delIdx: number) => {
      if (!window.confirm("이 사진을 영구적으로 삭제하시겠습니까?\n(이 작업은 취소할 수 없습니다.)")) return;
      setBoardPosts(prev => prev.map(p => { if (p.id === postId && p.deletedImages) { const newDeleted = [...p.deletedImages]; newDeleted.splice(delIdx, 1); return { ...p, deletedImages: newDeleted }; } return p; }));
      if (viewingPost && viewingPost.id === postId) { const newDeleted = [...viewingPost.deletedImages]; newDeleted.splice(delIdx, 1); setViewingPost({ ...viewingPost, deletedImages: newDeleted }); }
  };

// 🚀 파이어베이스 서버에 시편 등록 (작성자 고유 기기 ID 및 이름 박제)
  const saveToBoard = async () => {
      if(!targetColorCode) { 
          alert("⚠️ 컬러코드를 입력해야 합니다!"); 
          return; 
      }
      try {
          const now = new Date(); 
          const timeFormatted = `${registrationDate} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
          
          const authorName = (typeof authForm !== 'undefined' && authForm?.name?.trim()) ? authForm.name.trim() : '현장 작업자';
          const authorLocation = (typeof authForm !== 'undefined' && authForm?.location?.trim()) ? authForm.location.trim() : '지점';
          const authorCompany = (typeof authForm !== 'undefined' && authForm?.company?.trim()) ? authForm.company.trim() : '소속';
          
          let myDeviceId = localStorage.getItem('glasurit_device_id');
          if (!myDeviceId) {
              myDeviceId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
              localStorage.setItem('glasurit_device_id', myDeviceId);
          }

          const newPost = { 
              paintBrand: '글라슈리트',
              brand: carModel || '미지정', 
              code: targetColorCode, 
              date: timeFormatted, 
              likes: 0, 
              views: 0, 
              author: `${authorLocation} ${authorName}`, 
              authorName: authorName,
              authorLocation: authorLocation,
          branch: authorLocation,
              authorCompany: authorCompany,
              authorDeviceId: myDeviceId,
              spec: specialNotes || '특이사항 없음', 
              baseFormula: JSON.parse(JSON.stringify(toners)), 
              pearlFormula: JSON.parse(JSON.stringify(pearlToners)), 
              isThreeCoat: isThreeCoatMode, 
              images: [...attachedImages], 
              deletedImages: [], 
              isCandyCoat: isCandyCoatMode, 
              candyCode, 
              candyAdditive, 
              candyClear, 
              candyHardener, 
              candyThinner, 
              isClearCoat: isClearCoatMode, 
              clearCode, 
              clearWeight, 
              hardenerCode, 
              hardenerWeight, 
              thinnerCode, 
              thinnerWeight,
              createdAt: Date.now()
          };

          await addDoc(collection(db, "community_posts"), newPost);
          setAttachedImages([]); 
          alert("🎉 시편 데이터가 등록되었습니다! (본인 및 관리자만 삭제 가능)");
      } catch (err) {
          console.error("시편 등록 에러:", err);
          alert("시편 등록 중 오류가 발생했습니다.");
      }
  };

// 🔒 [보안 잠금] 본인 또는 마스터 관리자 외 시편 삭제 원천 차단
  const deleteBoardPost = async (id: any, e: React.MouseEvent) => { 
      e.stopPropagation(); 
      
      const targetPost: any = boardPosts.find((post: any) => String(post.id) === String(id));
      const myDeviceId = localStorage.getItem('glasurit_device_id');
      const myName = authForm?.name?.trim() || '';
      const myLocation = authForm?.location?.trim() || '';
      const myFullAuthor = `${myLocation} ${myName}`.trim();

      const isMyPost = targetPost && (
          (targetPost.authorDeviceId && targetPost.authorDeviceId === myDeviceId) ||
          (!targetPost.authorDeviceId && myName && myName !== '현장작업자' && targetPost.author === myFullAuthor)
      );

      if (!isMyPost) {
          const adminPw = prompt(
              `⛔ [삭제 권한 제한]\n본 시편은 [${targetPost?.author || '다른 작업자'}] 님이 등록한 데이터입니다.\n\n본인이 등록한 게시물이 아니므로 삭제할 수 없습니다.\n(※ 최고 관리자일 경우 마스터 코드 입력)`
          );
          if (adminPw !== "7777") {
              if (adminPw !== null) {
                  alert("🚫 권한이 없거나 마스터 코드가 일치하지 않아 삭제가 차단되었습니다.");
              }
              return;
          }
      } else {
          if (!window.confirm("내가 등록한 시편 데이터를 완전히 삭제하시겠습니까?")) {
              return;
          }
      }

      try {
          await deleteDoc(doc(db, "community_posts", String(id)));
          setBoardPosts(prev => prev.filter((post: any) => String(post.id) !== String(id)));
          if (viewingPost && String(viewingPost.id) === String(id)) {
              setViewingPost(null);
          }
          alert("✅ 시편 데이터가 정상적으로 삭제되었습니다.");
      } catch (err) {
          console.error("시편 삭제 에러:", err);
          alert("삭제 중 오류가 발생했습니다.");
      }
  };
  const handleSaveSnapshot = () => { const newSnapshot = { id: Date.now(), timestamp: new Date().toLocaleTimeString('ko-KR', { hour12: false }), dateStr: new Date().toLocaleDateString('ko-KR'), base: JSON.parse(JSON.stringify(toners)), pearl: JSON.parse(JSON.stringify(pearlToners)), isThreeCoat: isThreeCoatMode, totalFinal: totalFinalWeight, isCandyCoat: isCandyCoatMode, candyCode, candyAdditive, candyClear, candyHardener, candyThinner, isClearCoat: isClearCoatMode, clearCode, clearWeight, hardenerCode, hardenerWeight, thinnerCode, thinnerWeight, isClearAutoCalc, clearRatioPreset }; setSnapshots(prev => [newSnapshot, ...prev]); alert(`[${newSnapshot.timestamp}] 데이터가 확정 저장되었습니다.`); };
  const restoreSnapshot = (snapshot: any) => { if (window.confirm("복원하시겠습니까?")) { setToners(JSON.parse(JSON.stringify(snapshot.base))); setPearlToners(JSON.parse(JSON.stringify(snapshot.pearl))); setIsThreeCoatMode(snapshot.isThreeCoat || false); setIsCandyCoatMode(snapshot.isCandyCoat || false); setCandyCode(snapshot.candyCode || ""); setCandyAdditive(snapshot.candyAdditive || "2.0"); setCandyClear(snapshot.candyClear || "100.0"); setCandyHardener(snapshot.candyHardener || "36.0"); setCandyThinner(snapshot.candyThinner || "6.0"); setIsClearCoatMode(snapshot.isClearCoat || false); setClearCode(snapshot.clearCode || "8055"); setClearWeight(snapshot.clearWeight || "100.0"); setHardenerCode(snapshot.hardenerCode || "3225"); setHardenerWeight(snapshot.hardenerWeight || "33.3"); setThinnerCode(snapshot.thinnerCode || "9034"); setThinnerWeight(snapshot.thinnerWeight || "13.3"); setIsClearAutoCalc(snapshot.isClearAutoCalc !== undefined ? snapshot.isClearAutoCalc : true); setClearRatioPreset(snapshot.clearRatioPreset || "3:1+10%"); setSelectedSnapshot(null); setIsSnapshotModalOpen(false); } };
  
  const handleSavePostEdit = () => { setBoardPosts(prev => prev.map(p => p.id === viewingPost.id ? { ...p, brand: editPostForm.brand, code: editPostForm.code, spec: editPostForm.spec } : p)); setViewingPost({ ...viewingPost, brand: editPostForm.brand, code: editPostForm.code, spec: editPostForm.spec }); setIsEditingPost(false); };
  const handleOpenPost = (post: any) => { setViewingPost(post); setEditPostForm({ brand: post.brand, code: post.code, spec: post.spec }); setIsEditingPost(false); };

  const handleGoogleGlossarySearch = () => { const inputEl = document.getElementById('glossarySearchInput') as HTMLInputElement; const val = inputEl?.value?.trim(); if(!val) { alert("사전 검색창에 뜻이 궁금한 용어를 직접 입력하세요!"); return; } window.open(`https://www.google.com/search?q=글라슈리트+${val}+뜻`, '_blank'); };

  const showBottomBar = !(isMobile && isKeyboardOpen);
    
    if (!isAuthorized) {
        return (
          <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 notranslate" translate="no">
              <div className="bg-white rounded-2xl w-[500px] max-w-full shadow-2xl flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 relative">
                  <button
                    type="button"
                    onClick={() => { setAdminPwInput(''); setAdminPwError(''); setIsAdminPwModalOpen(true); }}
                    title="관리자 진입"
                    className="absolute top-3 right-3 z-20 p-1.5 rounded-lg text-slate-300 hover:text-slate-600 hover:bg-slate-100 opacity-40 hover:opacity-100 transition-all"
                  >
                    <Lock size={14} />
                  </button>
                  {!showApprovalSuccess ? (
                      <div className="p-4 flex flex-col items-center justify-center mt-6 relative">
                          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
                              <Lock size={32} className="text-white"/>
                          </div>
                          <h2 className="text-2xl font-black text-slate-800 mb-2">조색 Pro 접근 승인</h2>
                          <p className="text-sm text-slate-500 text-center break-keep px-4">이 시스템은 승인된 작업자만 사용할 수 있습니다. 관리자 확인을 위해 정확한 정보를 입력해주세요.</p>
                      </div>
                  ) : null}
                  <form onSubmit={handleFakeApproval} className="p-6 bg-white flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-3">
                          <div>
                              <label className="text-xs font-bold text-slate-600 mb-1 flex items-center gap-1"><Briefcase size={12}/> 소속 그룹 (상호명)</label>
                              <input type="text" value={authForm.company} onChange={e => setAuthForm({...authForm, company: e.target.value})} placeholder="예: Maserati" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:outline-none focus:border-blue-500"/>
                          </div>
                          <div>
                              <label className="text-xs font-bold text-slate-600 mb-1 flex items-center gap-1"><MapPin size={12}/> 지점 위치</label>
                              <input type="text" value={authForm.location} onChange={e => setAuthForm({...authForm, location: e.target.value})} placeholder="예: 서울 강남점" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:outline-none focus:border-blue-500"/>
                          </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                          <div>
                              <label className="text-xs font-bold text-slate-600 mb-1 flex items-center gap-1"><UserCheck size={12}/> 작업자 이름 (닉네임 사용 가능)</label>
                              <input type="text" value={authForm.name} onChange={e => setAuthForm({...authForm, name: e.target.value})} placeholder="예: 홍길동 (닉네임 사용 가능)" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:outline-none focus:border-blue-500"/>
                          </div>
                          <div>
                              <label className="text-xs font-bold text-slate-600 mb-1 flex items-center gap-1"><Users size={12}/> 연령(나이)</label>
                              <input type="text" inputMode="numeric" pattern="[0-9]*" value={authForm.age} onChange={e => setAuthForm({...authForm, age: e.target.value.replace(/[^0-9]/g, '')})} placeholder="예: 35" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-bold focus:outline-none focus:border-blue-500"/>
                          </div>
                      </div>
                      <div>
                          <label className="text-xs font-bold text-slate-600 mb-1 flex items-center gap-1"><Palette size={12}/> 주 사용 페인트(안료)</label>
                          <select
                            value={authForm.mainPaint || '글라슈리트'}
                            onChange={e => setAuthForm({...authForm, mainPaint: e.target.value})}
                            className="w-full border border-slate-300 p-2.5 rounded-lg text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-bold"
                          >
                            {PAINT_BRAND_OPTIONS.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          {authForm.mainPaint === '직접 입력' && (
                            <input
                              type="text"
                              value={authForm.customMainPaint || ''}
                              onChange={e => setAuthForm({...authForm, customMainPaint: e.target.value})}
                              placeholder="사용 중인 페인트 브랜드명을 직접 입력하세요"
                              className="mt-2 w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:border-teal-500"
                            />
                          )}
                      </div>
                      <div>
                          <label className="text-xs font-bold text-slate-600 mb-1 block">현 직책</label>
                          <select value={authForm.role} onChange={e => setAuthForm({...authForm, role: e.target.value})} className="w-full border border-slate-300 p-2.5 rounded-lg text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold">
    <option value="사원/주임">사원 / 주임</option>
    <option value="대리">대리</option>
    <option value="과장">과장</option>
    <option value="차장">차장</option>
    <option value="부장">부장</option>
    <option value="팀장">팀장</option>
</select>
                      </div>
                    <div className="mt-3">
  <label className="text-xs font-bold text-slate-600 mb-1 block">프로필/현장 사진 첨부 (선택)</label>
  <input 
    type="file" 
    accept="image/*" 
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setAuthForm(prev => ({ ...prev, photo: reader.result as string }));
        };
        reader.readAsDataURL(file);
      }
    }}
    className="w-full border border-slate-300 p-2 rounded-lg text-xs text-slate-700 bg-white file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
  />
</div>
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
                        <p className="text-[11px] font-bold text-slate-600 leading-snug">
                          ℹ️ 본 서비스는 각 도료 제조사와 무관한 독립 현장 참고·관리 도구입니다.
                        </p>
                        <label className="flex items-start gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={agreedTerms}
                            onChange={e => setAgreedTerms(e.target.checked)}
                            className="mt-0.5 w-4 h-4 accent-teal-600 rounded cursor-pointer shrink-0"
                          />
                          <span className="text-[11px] font-bold text-slate-700 leading-snug">
                            서비스 운영 및 접속 관리를 위해 입력 정보와 이용 기록이 저장됩니다. <span className="text-red-500">(필수 동의)</span>
                          </span>
                        </label>
                      </div>
                      {isApproving && (
                          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col items-center justify-center gap-2">
                              <Loader2 className="animate-spin text-blue-600" size={24}/>
                              <span className="text-xs font-bold text-blue-700">{approvalMessage}</span>
                          </div>
                      )}
                      {showApprovalSuccess && (
                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col items-center justify-center gap-3">
                              <ShieldCheck className="text-emerald-600" size={32}/>
                              <span className="text-xs font-bold text-emerald-800 text-center">마스터 윤성만 님 승인이 완료되었습니다!<br/>시스템에 접속합니다.</span>
                              <button type="button" onClick={handleApprovalConfirm} className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm shadow-md transition-all">조색 Pro 시작하기</button>
                          </div>
                      )}
                      {!isApproving && !showApprovalSuccess && (
                          <button type="submit" disabled={!isAuthFormValid} className={`w-full py-3.5 rounded-xl font-black text-sm shadow-lg transition-all ${isAuthFormValid ? 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>
                              시스템 검증 중...
                          </button>
                      )}
                  </form>
              </div>
              {isAdminPwModalOpen && (
                <div className="fixed inset-0 bg-slate-950/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                  <form onSubmit={handleAdminLoginSubmit} className="bg-white rounded-2xl w-[360px] max-w-full p-6 shadow-2xl border border-slate-200 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-black text-slate-800 flex items-center gap-2"><Shield size={18} className="text-slate-700"/> 관리자 인증</h3>
                      <button type="button" onClick={() => setIsAdminPwModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={18}/></button>
                    </div>
                    <p className="text-xs text-slate-500">관리자 전용 페이지에 접속하려면 관리자 비밀번호를 입력하세요.</p>
                    <input
                      type="password"
                      autoFocus
                      value={adminPwInput}
                      onChange={e => setAdminPwInput(e.target.value)}
                      placeholder="관리자 비밀번호"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-bold focus:outline-none focus:border-slate-700"
                    />
                    {adminPwError && <p className="text-xs font-bold text-red-600">{adminPwError}</p>}
                    <button type="submit" className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-black text-sm">관리자 모드로 입장</button>
                  </form>
                </div>
              )}
          </div>
        );
    }
 return (
<div className={`min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col relative overflow-x-hidden pb-[240px] md:pb-[140px] notranslate transition-colors duration-300 ${!isLightOn ? 'night-eye-care-mode' : ''}`} translate="no">
      {!isLightOn && (
        <style>{`
          .night-eye-care-mode {
            filter: invert(1) hue-rotate(180deg);
            background-color: #0f172a !important;
          }
          .night-eye-care-mode img,
          .night-eye-care-mode video,
          .night-eye-care-mode canvas,
          .night-eye-care-mode .keep-original-color {
            filter: invert(1) hue-rotate(180deg) !important;
          }
        `}</style>
      )}

      <header className="bg-blue-900 border-b border-blue-800 px-4 py-3 shadow-md">
        {/* 🌟 [1단 영역] 바스프 글라슈리트(Glasurit) 타이틀 및 브랜드 전환 게이트 */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">

          {/* 좌측 로고 및 브랜드 타이틀 */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-white font-black text-base tracking-tight flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse"></span>
                Glasurit Pro
              </span>
            </div>
            {/* 브랜드 간 전환 게이트 및 나이트 모드 버튼 (모바일/PC 공용) */}
            <div className="flex items-center gap-1.5 bg-blue-950/70 p-1 rounded-xl border border-blue-700 flex-wrap">
              <button type="button" onClick={() => (() => { const u = localStorage.getItem('glasurit_device_id') || ''; window.location.href = 'https://waterq-pro.vercel.app' + (u ? '?uid=' + encodeURIComponent(u) : ''); })()} className="bg-teal-600 hover:bg-teal-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-black shadow transition-colors whitespace-nowrap shrink-0">💧 Water-Q</button>
              <button type="button" onClick={() => (() => { const u = localStorage.getItem('glasurit_device_id') || ''; window.location.href = 'https://hitec-app.vercel.app' + (u ? '?uid=' + encodeURIComponent(u) : ''); })()} className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-black shadow transition-colors whitespace-nowrap shrink-0">🦅 Spies Hecker</button>
              <button
                onClick={toggleLightMode}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black shadow transition-colors whitespace-nowrap shrink-0 ${
                  isLightOn
                    ? 'bg-amber-500 hover:bg-amber-600 text-white'
                    : 'bg-indigo-950 hover:bg-indigo-900 text-yellow-300 border border-yellow-400/50'
                }`}
              >
                {isLightOn ? '☀️ 화면 ON' : '🌙 나이트 OFF'}
              </button>
            </div>
          </div>

          {/* 우측 유틸리티 버튼 그룹 (크기 및 배열 완벽 정렬) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex items-center gap-2 w-full md:w-auto">
           <button
                onClick={() => {
                  setIsChatOpen(true);
                  setUnreadChatCount(0);
                  localStorage.setItem("glasurit_last_read_chat_time", String(Date.now()));
                  if ("clearAppBadge" in navigator) { (navigator as any).clearAppBadge().catch(() => {}); }
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow transition-colors"
              >
                💬 톡방 {unreadChatCount > 0 && (
                  <span className="bg-red-500 text-white px-1.5 py-0.5 rounded-full text-[10px] font-black">
                    {unreadChatCount}
                  </span>
                )}
              </button>
            <button onClick={() => setIsUsersModalOpen(true)} className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 shadow transition-colors">
              👥 작업자 <span className="bg-indigo-500 px-1.5 py-0.5 rounded-full text-[10px]">{authorizedUsers.length}</span>
            </button>
            <button onClick={() => setIsCloudModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow transition-colors">
              ⚡ 기기연동
            </button>
            <button onClick={() => setIsBoardOpen(true)} className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 shadow transition-colors">
              🗂️ 시편게시판
            </button>
            <button onClick={() => setIsGlossaryModalOpen(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow transition-colors">
              📖 용어사전
            </button>
            <button
              onClick={() => {
                if (hasUnreadUpdate) {
                  try { localStorage.setItem('josek_seen_patch_version', PATCH_HISTORY[0].version); } catch {}
                  setHasUnreadUpdate(false);
                  setIsProcessOpen(true);
                } else {
                  window.location.reload();
                }
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 shadow transition-colors"
            >
              🔄 업데이트 {hasUnreadUpdate && (
                <span className="bg-red-500 text-white px-1.5 py-0.5 rounded-full text-[10px] font-black">
                  1
                </span>
              )}
            </button>
          </div>
        </div>

{/* 💡 [2단 영역] 패치 히스토리 클릭 시 전체 내역 확인 영역 */}
<div className="mt-3 pt-3 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
 <div className="text-slate-400 font-medium flex items-center gap-2">
            <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono text-[10px]">Last Patch</span>
            <span className="font-bold text-slate-300 text-xs">
              {LAST_PATCH_DATE}
            </span>
          </div>

    {/* 접속 유지 상태 표시바 */}
    <div className="bg-emerald-950/80 border border-emerald-800/60 text-emerald-300 px-3 py-1.5 rounded-lg font-bold flex items-center gap-2 shadow-inner">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
      <span>[{authForm.location || '지점'}] {authForm.name || '사용자'}님 접속 유지</span>
      <span className="text-emerald-400 font-mono">⏱️ {formatTimer(sessionSeconds)}</span>
    </div>
  </div>
</header>

      <div className="flex-1 p-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 flex flex-col bg-white border border-slate-300 rounded-xl shadow-xl overflow-hidden">
          <div className="p-3 border-b border-slate-200 bg-slate-50 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-800 flex items-center shrink-0"><Sliders className="text-blue-600 mr-2" size={16} />공식 배합 워크 시트</h2>
              <button onClick={handleClearAllInfo} className="text-[11px] font-bold text-slate-500 hover:text-red-600 flex items-center transition-colors bg-white hover:bg-red-50 px-2.5 py-1.5 rounded-md border border-slate-200 shadow-sm shrink-0"><Trash2 size={14} className="mr-1"/> 전체 초기화</button>
            </div>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="flex flex-col"><label className="block text-[11px] font-black text-slate-600 mb-1 ml-0.5">📅 등록 날짜</label><input type="date" value={registrationDate} onChange={(e) => setRegistrationDate(e.target.value)} className="bg-white border border-slate-300 p-2.5 rounded text-sm font-bold w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm cursor-pointer" /></div>
                <div className="flex flex-col"><label className="block text-[11px] font-black text-slate-600 mb-1 ml-0.5">🚗 차량 번호</label><input type="text" value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} placeholder="예: 12가3456" className="bg-white border border-slate-300 p-2.5 rounded text-sm font-bold w-full focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm" /></div>
                <div className="flex flex-col"><label className="block text-[11px] font-black text-slate-600 mb-1 ml-0.5">🚙 브랜드 등록</label><input type="text" value={carModel} onChange={(e) => setCarModel(e.target.value.toUpperCase())} placeholder="예: 현대, BMW..." className="bg-white border border-slate-300 p-2.5 rounded text-sm font-bold w-full focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm" /></div>
                <div className="flex flex-col"><label className="block text-[11px] font-black text-slate-600 mb-1 ml-0.5">🎨 컬러코드</label><input type="text" value={targetColorCode} onChange={(e) => setTargetColorCode(e.target.value.toUpperCase())} placeholder="예: UX" className="bg-white border border-slate-300 p-2.5 rounded text-sm font-bold w-full uppercase focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm notranslate" translate="no" /></div>
              </div>
              <div><label className="block text-[11px] font-black text-slate-600 mb-1 ml-0.5">🛠️ 작업 내용</label><input type="text" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="예: 조수석 앞휀다 교환 등" className="bg-white border border-slate-300 p-2.5 rounded text-sm font-bold w-full focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm" /></div>
              <div><label className="block text-[11px] font-black text-slate-600 mb-1 ml-0.5">📌 특이사항 및 스펙 메모</label><input type="text" value={specialNotes} onChange={(e) => setSpecialNotes(e.target.value)} placeholder="직접 입력 (예: 이색 심함)" className="bg-yellow-50 border-yellow-400 border p-2.5 rounded text-sm font-bold w-full shadow-inner focus:outline-none focus:ring-2 focus:ring-yellow-400" /></div>
              
              <div className="flex w-full gap-2 mt-2">
                <button onClick={() => setIsExcelModalOpen(true)} className="flex-[1.2] bg-green-600 text-white p-3 rounded text-xs font-black flex items-center justify-center hover:bg-green-700 shadow-sm"><FileSpreadsheet size={16} className="mr-1 hidden sm:block"/> 엑셀 복사</button>
                
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                <button onClick={() => fileInputRef.current?.click()} className={`flex-[1.2] ${attachedImages.length > 0 ? 'bg-amber-600 hover:bg-amber-700' : 'bg-slate-700 hover:bg-slate-600'} text-white p-3 rounded text-xs font-black flex items-center justify-center shadow-sm`}>
                    <Camera size={16} className="mr-1 hidden sm:block"/> {attachedImages.length > 0 ? `사진(${attachedImages.length})` : '사진첨부'}
                </button>

                <button onClick={() => { saveToBoard(); setIsBoardOpen(true); }} className="flex-[1.3] bg-blue-600 text-white p-3 rounded text-xs font-black flex items-center justify-center hover:bg-blue-700 shadow-sm"><Layers size={16} className="mr-1 hidden sm:block"/> 시편 등록</button>
                
                <button onClick={() => setIsShareModalOpen(true)} className="flex-[1.8] bg-[#FEE500] text-slate-900 p-3 rounded text-sm font-black flex items-center justify-center hover:bg-[#E5C100] shadow-sm"><Share2 size={18} className="mr-1.5"/> 공유 전송</button>
                <button onClick={handleResetFormula} className="bg-white border border-red-200 text-red-500 px-3 rounded flex flex-col items-center justify-center hover:bg-red-50 shadow-sm whitespace-nowrap"><Trash2 size={18} className="mb-0.5" /><span className="text-[9px] font-black">리셋</span></button>
              </div>

              {attachedImages.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto py-2 px-2 bg-amber-50/50 rounded-xl border border-amber-200">
                      {attachedImages.map((imgSrc, idx) => (
                          <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-amber-300 shrink-0 shadow-sm group bg-white">
                              <img src={imgSrc} alt={`시편 ${idx+1}`} className="w-full h-full object-cover cursor-pointer" onClick={() => setPreviewModalImage(imgSrc)} />
                              <button onClick={() => removeAttachedImage(idx)} className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700 shadow-md">
                                  <X size={10} />
                              </button>
                          </div>
                      ))}
                  </div>
              )}
            </div>
          </div>
          
          <div className="p-3 bg-white">
            <div className="mb-4 bg-indigo-50 border border-indigo-100 p-2.5 rounded-lg flex flex-col sm:flex-row items-center justify-between shadow-sm gap-2">
                <div className="flex items-center gap-2"><Beaker size={14} className="text-indigo-600" /><span className="text-xs font-bold text-indigo-800">현장 실시간 용량 배율 변환기</span></div>
                <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
                    <input type="text" inputMode="decimal" value={scaleFactor} onChange={(e) => setScaleFactor(e.target.value.replace(/[^0-9.]/g, ''))} className="w-12 text-center text-sm font-black text-indigo-700 border rounded py-1" />
                    <span className="text-[11px] font-bold text-indigo-400 mr-1">배</span>
                    <button onClick={() => handleScaleAll(true)} className="bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded shadow-sm hover:bg-indigo-700 transition-colors">× 곱하기</button>
                    <button onClick={() => handleScaleAll(false)} className="bg-white border border-indigo-300 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded shadow-sm hover:bg-indigo-50 transition-colors">÷ 나누기</button>
                </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-black text-slate-400 flex justify-between border-b pb-1"><span>▼ 베이스 원색 리스트 (Ground Coat)</span></div>
              {toners.map((toner) => {
                const resolvedTonerCode = TONER_DB[toner.code] ? toner.code : resolveCode(toner.code); const info = TONER_DB[resolvedTonerCode] || { role: '', type: 'solid', face: '#e2e8f0', flop: '#e2e8f0', desc: '' };
                const isEffect = info.type !== 'solid' && info.type !== 'binder' && info.type !== 'candy';
                return (
                  <div key={toner.id} className="flex flex-col bg-slate-50 hover:bg-blue-50/50 p-2.5 rounded-xl border border-slate-200 shadow-sm transition-colors">
                    
                    <div className="flex items-center w-full gap-2">
                      <button 
                           type="button"
                           className="flex w-[50px] h-[36px] rounded shadow-sm border border-slate-300 overflow-hidden shrink-0 cursor-pointer relative focus:outline-none focus:ring-2 focus:ring-blue-400" 
                           onClick={() => setMemoModal({isOpen: true, id: toner.id, code: toner.code, isPearl: false, text: toner.memo || '', history: toner.history || []})}
                           title="메모 및 히스토리 보기"
                      >
                           <div className="flex-1" style={getCachedTexture(info.type, info.face, info.flop, isEffect)}></div>
                           <div className="flex-1 border-l border-slate-300" style={{ background: `linear-gradient(135deg, ${info.face} 0%, ${isEffect ? info.flop : 'rgba(0,0,0,0.2)'} 100%)` }}></div>
                           {toner.memo && <div className="absolute -top-1.5 -right-1.5 bg-yellow-400 w-4 h-4 rounded-full border-2 border-white shadow-md z-20"></div>}
                      </button>
                      
                      <input 
                          ref={el => { codeRefs.current[toner.id] = el; }} 
                          value={toner.code.replace('WT ', '').replace('PP ', '')} 
                          onChange={e => handleCodeChange(toner.id, e.target.value, false)} 
                          onBlur={() => handleCodeBlur(toner.id, false)}
                          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleCodeBlur(toner.id, false); setFocusTarget({ id: toner.id, type: 'weight' }); } }}
                          type="text"
                          inputMode="decimal" 
                          pattern="[0-9]*" 
                          className="w-16 h-[36px] text-center text-sm font-black border border-slate-300 rounded focus:border-blue-500 focus:outline-none shadow-inner shrink-0 uppercase" 
                          placeholder="번호" 
                      />

                      <div className="flex-1"></div>

                      <div className="flex items-center bg-white border rounded-md px-1 h-[36px] shrink-0 shadow-sm">
                         <button onClick={() => quickEditWeight(toner.id, -0.1, false)} className="px-2 py-1 text-red-500 font-bold hover:bg-red-50 rounded">-</button>
                         <input 
                             ref={el => { weightRefs.current[toner.id] = el; }} inputMode="decimal" pattern="[0-9]*" value={toner.adjustedWeight} 
                             onChange={e => handleWeightInputChange(toner.id, e.target.value, false)} onBlur={e => handleWeightBlur(toner.id, e.target.value, false)} onKeyDown={e => handleWeightKeyDown(e, toner.id, false)} 
                             className="w-14 text-right text-[15px] font-black text-blue-600 focus:outline-none clean-number-input" placeholder="0.0" 
                         />
                         <button onClick={() => quickEditWeight(toner.id, 0.1, false)} className="px-2 py-1 text-blue-500 font-bold hover:bg-blue-50 rounded">+</button>
                         <span className="text-[10px] font-bold text-slate-400 ml-1">g</span>
                         <button onClick={() => removeToner(toner.id, false)} className="ml-1 px-1"><Trash2 size={16} className="text-slate-300 hover:text-red-500 transition-colors"/></button>
                      </div>
                    </div>

                    {/* 🔽 화살표를 우측 끝으로 밀어서 직관적으로 만든 모바일 최적화 UI (베이스) */}
                <div className="flex items-center gap-1 cursor-pointer hover:bg-blue-100/50 py-1.5 px-2 mt-1 rounded transition-colors w-full border border-transparent hover:border-blue-200" onClick={() => toggleExpand(toner.id, false)}>
                    <span className="font-bold text-blue-800 text-[13px] leading-tight flex-1 text-left break-keep flex items-center justify-between w-full">
                        <span className="flex items-center">
                            {toner.code ? (info.role || '등록된 안료 정보 없음') : '안료 번호를 입력하세요'}
                            {toner.code && info.type && <span className="ml-2 bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px] font-bold border border-slate-600 shadow-sm whitespace-nowrap">{info.type}</span>}
                        </span>
                        {toner.code && (
                            <span className="ml-2 text-[10px] text-blue-600 bg-white border border-blue-200 px-2 py-1 rounded-full flex items-center shadow-sm shrink-0">
                                {toner.isExpanded ? <>접기 <ChevronUp size={14} className="ml-0.5"/></> : <>상세보기 <ChevronDown size={14} className="ml-0.5"/></>}
                            </span>
                        )}
                    </span>
                </div>

                    {toner.isExpanded && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-200 mt-1 pt-2 border-t border-slate-200">
                            {info.details && info.details.length > 0 ? (
                                <div className="flex flex-col gap-1.5 w-full">
                                    {info.details.map((d: any, idx: number) => {
                                        const splitIndex = d[0].indexOf('('); let mainTitle = d[0]; let subTitle = '';
                                        if(splitIndex !== -1) { mainTitle = d[0].substring(0, splitIndex).trim(); subTitle = d[0].substring(splitIndex).trim().replace(/\s*&\s*/g, '&'); }
                                        return (
                                        <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-2.5 mb-2">
                                            <div className={`shrink-0 flex flex-col items-center justify-center w-[120px] sm:w-[130px] px-1 py-1.5 rounded-md border text-center shadow-sm ${getBadgeClass(d[0])}`}>
                                                <span className="text-[11px] font-black leading-tight break-keep">{mainTitle}</span>
                                                {subTitle && <span className="text-[9px] font-bold mt-0.5 opacity-80 leading-tight">{subTitle}</span>}
                                            </div>
                                            <span className="text-[11px] text-slate-700 leading-relaxed break-keep pt-0.5 whitespace-pre-line">{d[1]}</span>
                                        </div>
                                    )})}
                                </div>
                            ) : <p className="text-[11px] text-slate-500 leading-tight break-keep pl-1">{info.desc}</p>}
                        </div>
                    )}
                  </div>
                )
              })}

              <div className="flex w-full gap-2 mt-3">
                  <button onClick={() => addToner(false)} className="flex-1 py-3 border border-dashed border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-400 rounded-lg text-slate-500 hover:text-blue-600 font-bold text-sm flex justify-center items-center transition-all shadow-sm">
                      <Plus size={18} className="mr-1"/>베이스 안료 추가
                  </button>
                  <button onClick={handleSaveSnapshot} className="w-[100px] sm:w-[130px] bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-bold text-[11px] sm:text-sm flex flex-col sm:flex-row justify-center items-center transition-all shadow-sm">
                      <Save size={16} className="mb-1 sm:mb-0 sm:mr-1.5"/>데이터 확정
                  </button>
                  <button onClick={() => setIsSnapshotModalOpen(true)} className="w-[100px] sm:w-[130px] bg-slate-800 text-white rounded-lg hover:bg-slate-700 font-bold text-[11px] sm:text-sm flex flex-col sm:flex-row justify-center items-center transition-all shadow-sm relative">
                      <History size={16} className="mb-1 sm:mb-0 sm:mr-1.5"/>수정 내역
                      {snapshots.length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-white">{snapshots.length}</span>}
                  </button>
              </div>
            </div>
            
            {/* 3대 코트 스위치 (3Coat / Candy / Clear) */}
            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <label className="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 shadow-sm hover:bg-purple-50 transition-colors">
                    <span className="text-xs font-black text-purple-700">3Coat (펄 추가) 켜기</span>
                    <div className="relative">
                        <input type="checkbox" className="sr-only" checked={isThreeCoatMode} onChange={() => setIsThreeCoatMode(!isThreeCoatMode)} />
                        <div className={`w-10 h-5 rounded-full shadow-inner transition-colors ${isThreeCoatMode ? 'bg-purple-500' : 'bg-slate-300'}`}></div>
                        <div className={`absolute left-1 top-1 bg-white w-3 h-3 rounded-full shadow transition-transform ${isThreeCoatMode ? 'transform translate-x-5' : ''}`}></div>
                    </div>
                </label>
                <label className="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 shadow-sm hover:bg-rose-50 transition-colors">
                    <span className="text-xs font-black text-rose-700">Candy (캔디 추가) 켜기</span>
                    <div className="relative">
                        <input type="checkbox" className="sr-only" checked={isCandyCoatMode} onChange={() => setIsCandyCoatMode(!isCandyCoatMode)} />
                        <div className={`w-10 h-5 rounded-full shadow-inner transition-colors ${isCandyCoatMode ? 'bg-rose-600' : 'bg-slate-300'}`}></div>
                        <div className={`absolute left-1 top-1 bg-white w-3 h-3 rounded-full shadow transition-transform ${isCandyCoatMode ? 'transform translate-x-5' : ''}`}></div>
                    </div>
                </label>
                <label className="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 shadow-sm hover:bg-cyan-50 transition-colors">
                    <span className="text-xs font-black text-cyan-700">Clear (투명 추가) 켜기</span>
                    <div className="relative">
                        <input type="checkbox" className="sr-only" checked={isClearCoatMode} onChange={() => setIsClearCoatMode(!isClearCoatMode)} />
                        <div className={`w-10 h-5 rounded-full shadow-inner transition-colors ${isClearCoatMode ? 'bg-cyan-500' : 'bg-slate-300'}`}></div>
                        <div className={`absolute left-1 top-1 bg-white w-3 h-3 rounded-full shadow transition-transform ${isClearCoatMode ? 'transform translate-x-5' : ''}`}></div>
                    </div>
                </label>
            </div>

           {/* 캔디 코트 (Candy Coat 100:36:6 슬림 배합기 + 다이내믹 헤더 색상) */}
        {isCandyCoatMode && (() => {
          // 캔디 코드가 입력되면 해당 캔디의 face/flop 색상을 가져오고, 없으면 기본 로즈색 사용
          const candyInfo = TONER_DB[candyCode] || { face: '#5a1827', flop: '#8b253f', role: '캔디 코드 입력 후 엔터(Enter)' };
          
          return (
          <div className="pt-4 mt-4 border-t border-rose-200 space-y-2 pb-2">
             <div className="text-xs font-black text-rose-700 flex justify-between border-b pb-1">
                 <span>▼ 캔디 코트 (Candy Coat 100:36:6 슬림 배합기)</span>
             </div>
             <div className="bg-white rounded-xl overflow-hidden border border-rose-200 shadow-sm flex flex-col">
                 {/* 캔디 안료의 실제 색상(face/flop)으로 배경색 실시간 변환 */}
                 <div className="px-3 py-2 text-white flex items-center gap-2 transition-colors duration-500" style={{ background: `linear-gradient(to right, ${candyInfo.face}, ${candyInfo.flop})` }}>
                     <input 
                         type="text" 
                         inputMode="decimal" 
                         pattern="[0-9]*" 
                         value={candyCode} 
                         onChange={e => setCandyCode(e.target.value.toUpperCase())} 
                         onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); candyAdditiveRef.current?.focus(); } }}
                         className="bg-white/20 text-white border border-white/30 rounded px-2 py-1 w-20 text-center text-sm font-black focus:outline-none placeholder-white/50" 
                         placeholder="번호" 
                     />
                     <span className="font-bold text-xs sm:text-sm tracking-wide truncate drop-shadow-md">
                         {candyCode && TONER_DB[candyCode] ? candyInfo.role : '캔디 코드 입력 후 엔터(Enter)'}
                     </span>
                 </div>
                 <div className="bg-rose-50 p-2 grid grid-cols-4 gap-1.5 items-center">
                     <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-inner">
                         <span className="text-[9px] font-bold text-slate-500 block truncate">7500클리어(100)</span>
                         <div className="flex items-end gap-0.5"><input type="text" inputMode="decimal" pattern="[0-9]*" value={candyClear} onChange={e => { let val = e.target.value.replace(/[^0-9.]/g, ''); setCandyClear(val); if(val) { setCandyHardener((parseFloat(val) * 0.36).toFixed(1)); setCandyThinner((parseFloat(val) * 0.06).toFixed(1)); } else { setCandyHardener(""); setCandyThinner(""); } }} className="w-full text-sm sm:text-base font-black text-slate-800 bg-transparent focus:outline-none" /><span className="font-bold text-slate-400 text-[10px]">g</span></div>
                     </div>
                     <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-inner">
                         <span className="text-[9px] font-bold text-slate-500 block truncate">경화제(36)</span>
                         <div className="flex items-end gap-0.5"><input type="text" inputMode="decimal" pattern="[0-9]*" value={candyHardener} onChange={e => setCandyHardener(e.target.value.replace(/[^0-9.]/g, ''))} className="w-full text-sm sm:text-base font-black text-slate-800 bg-transparent focus:outline-none" /><span className="font-bold text-slate-400 text-[10px]">g</span></div>
                     </div>
                     <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-inner">
                         <span className="text-[9px] font-bold text-slate-500 block truncate">신너(6)</span>
                         <div className="flex items-end gap-0.5"><input type="text" inputMode="decimal" pattern="[0-9]*" value={candyThinner} onChange={e => setCandyThinner(e.target.value.replace(/[^0-9.]/g, ''))} className="w-full text-sm sm:text-base font-black text-slate-800 bg-transparent focus:outline-none" /><span className="font-bold text-slate-400 text-[10px]">g</span></div>
                     </div>
                     <div className="bg-rose-100 p-1.5 rounded-lg border border-rose-300 shadow-inner">
                         <span className="text-[9px] font-black text-rose-700 block truncate">첨가제 용량</span>
                         <div className="flex items-end gap-0.5"><input ref={candyAdditiveRef} type="text" inputMode="decimal" pattern="[0-9]*" value={candyAdditive} onChange={e => setCandyAdditive(e.target.value.replace(/[^0-9.]/g, ''))} className="w-full text-sm sm:text-base font-black text-rose-700 bg-transparent focus:outline-none" /><span className="font-bold text-rose-500 text-[10px]">g</span></div>
                     </div>
                 </div>
             </div>
          </div>
          );
        })()}
{/* 투명(Clear) 스마트 배합기 다이어트 압축 버전 */}
            {isClearCoatMode && (() => {
              const ratioMatch = (clearRatioPreset || '3:1').match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)(?:\+(\d+(?:\.\d+)?)%)?$/);
              const rClear = ratioMatch ? parseFloat(ratioMatch[1]) : 3;
              const rHard = ratioMatch ? parseFloat(ratioMatch[2]) : 1;
              const rThin = ratioMatch && ratioMatch[3] ? parseFloat(ratioMatch[3]) : 0;

              const updateClearMix = (nextC: number, nextH: number, nextT: number, weightVal = clearWeight, autoMode = isClearAutoCalc) => {
                const safeC = Math.max(1, Math.min(20, nextC));
                const safeH = Math.max(1, Math.min(20, nextH));
                const safeT = Math.max(0, Math.min(50, nextT));
                const nextPreset = safeT > 0 ? `${safeC}:${safeH}+${safeT}%` : `${safeC}:${safeH}`;
                setClearRatioPreset(nextPreset);

                if (autoMode) {
                  const cw = parseFloat(weightVal) || 0;
                  const hw = cw * (safeH / safeC);
                  const tw = (cw + hw) * (safeT / 100);
                  setHardenerWeight(hw.toFixed(1));
                  setThinnerWeight(tw.toFixed(1));
                }
              };

              return (
                <div className="pt-4 mt-4 border-t border-cyan-200 space-y-2 pb-2">
                   <div className="text-xs font-black text-cyan-700 flex justify-between items-center border-b pb-1">
                       <span>▼ 투명 코트 (Clear Coat) 배합기</span>
                       <label className="flex items-center gap-1.5 cursor-pointer">
                           <span className="text-[10px] font-bold text-slate-500">{isClearAutoCalc ? '자동 계산' : '수동 모드'}</span>
                           <div className="relative">
                               <input type="checkbox" className="sr-only" checked={isClearAutoCalc} onChange={() => { const next = !isClearAutoCalc; setIsClearAutoCalc(next); if (next) updateClearMix(rClear, rHard, rThin, clearWeight, true); }} />
                               <div className={`w-8 h-4 rounded-full transition-colors ${isClearAutoCalc ? 'bg-cyan-500' : 'bg-slate-300'}`}></div>
                               <div className={`absolute left-0.5 top-0.5 bg-white w-3 h-3 rounded-full transition-transform ${isClearAutoCalc ? 'transform translate-x-4' : ''}`}></div>
                           </div>
                       </label>
                   </div>
                   
                   <div className="bg-cyan-50 rounded-xl overflow-hidden border border-cyan-200 shadow-sm flex flex-col p-2.5 gap-2">
                       <div className="flex flex-wrap gap-1 items-center">
                           <button type="button" onClick={() => { setClearCode('355S'); setHardenerCode('7205'); setThinnerCode('-'); updateClearMix(3, 1, 0, clearWeight, true); setIsClearAutoCalc(true); }} className={`px-2 py-1 text-[10px] font-black rounded border transition-all ${clearCode === '355S' ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-blue-700 border-blue-200'}`}>크로맥스 (355S)</button>
                           <button type="button" onClick={() => { setClearCode('8055'); setHardenerCode('3225'); setThinnerCode('9034'); updateClearMix(3, 1, 5, clearWeight, true); setIsClearAutoCalc(true); }} className={`px-2 py-1 text-[10px] font-black rounded border transition-all ${clearCode === '8055' ? 'bg-cyan-600 text-white border-cyan-700' : 'bg-white text-cyan-700 border-cyan-200'}`}>헥커 8055</button>
                           <button type="button" onClick={() => { setClearCode('8700'); setHardenerCode('3470'); setThinnerCode('9070'); updateClearMix(2, 1, 10, clearWeight, true); setIsClearAutoCalc(true); }} className={`px-2 py-1 text-[10px] font-black rounded border transition-all ${clearCode === '8700' ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-white text-indigo-700 border-indigo-200'}`}>헥커 8700</button>
                       </div>

                       {/* 🔽 수동 배합 패널 열기/닫기 토글 버튼 */}
                       <button onClick={() => setIsClearManualOpen(!isClearManualOpen)} className="w-full bg-white border border-cyan-300 text-cyan-700 py-1.5 rounded-lg text-[11px] font-black flex items-center justify-center hover:bg-cyan-100 transition-colors shadow-sm">
                           {isClearManualOpen ? <><ChevronUp size={14} className="mr-1"/> 비율 수동 조정 패널 닫기</> : <><ChevronDown size={14} className="mr-1"/> 상세 비율 수동 조정 (주제/경화제/신너) 열기</>}
                       </button>

                       {/* 🔽 숨겨진 수동 조정 바 영역 */}
                       {isClearManualOpen && (
                           <div className="bg-white p-2 rounded border border-cyan-200 flex flex-col gap-2 animate-in fade-in slide-in-from-top-2">
                               <div className="flex justify-between items-center text-[10px] font-black text-slate-600">
                                   <span className="flex items-center gap-1"><Sliders size={11} className="text-cyan-600" /> 수동 비율 ( {rClear} : {rHard} : {rThin}% )</span>
                               </div>
                               <div className="grid grid-cols-[1fr_auto_1fr_auto_2fr] gap-1 items-center bg-slate-50 p-1.5 rounded border border-slate-100">
                                   <div className="flex flex-col items-center">
                                       <span className="text-[9px] font-bold text-slate-400 mb-0.5">주제 비율</span>
                                       <select value={rClear} onChange={e => updateClearMix(parseFloat(e.target.value), rHard, rThin)} className="bg-white border border-slate-200 rounded text-sm font-black text-cyan-700 text-center w-full focus:outline-none h-6">
                                           {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
                                       </select>
                                   </div>
                                   <span className="font-bold text-slate-300 mt-3">:</span>
                                   <div className="flex flex-col items-center">
                                       <span className="text-[9px] font-bold text-slate-400 mb-0.5">경화제 비율</span>
                                       <select value={rHard} onChange={e => updateClearMix(rClear, parseFloat(e.target.value), rThin)} className="bg-white border border-slate-200 rounded text-sm font-black text-slate-700 text-center w-full focus:outline-none h-6">
                                           {[1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                                       </select>
                                   </div>
                                   <span className="font-bold text-slate-300 mt-3">:</span>
                                   <div className="flex flex-col">
                                       <div className="flex justify-between items-center mb-0.5"><span className="text-[9px] font-bold text-slate-400">신너(%)</span><span className="text-[10px] font-black text-emerald-600">{rThin}%</span></div>
                                       <input type="range" min="0" max="50" step="1" value={rThin} onChange={e => updateClearMix(rClear, rHard, parseInt(e.target.value, 10) || 0)} className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600 my-1.5" />
                                   </div>
                               </div>
                           </div>
                       )}
                       
                       <div className="grid grid-cols-3 gap-1.5 items-center">
                           <div className="bg-white p-1.5 rounded border border-slate-200 shadow-inner">
                               <div className="flex items-center justify-between gap-1 mb-1"><span className="text-[9px] font-bold text-slate-400">주제</span><input type="text" value={clearCode} onChange={e => setClearCode(e.target.value.toUpperCase())} className="text-[10px] font-black text-cyan-700 bg-cyan-50 px-1 rounded w-11 text-center focus:outline-none" placeholder="품번" /></div>
                               <div className="flex items-end gap-0.5 border-b border-slate-100 pb-0.5"><input type="text" inputMode="decimal" pattern="[0-9]*" value={clearWeight} onChange={e => { const val = e.target.value.replace(/[^0-9.]/g, ''); setClearWeight(val); updateClearMix(rClear, rHard, rThin, val, isClearAutoCalc); }} className="w-full text-sm sm:text-base font-black text-slate-800 bg-transparent focus:outline-none" /><span className="font-bold text-slate-400 text-[9px]">g</span></div>
                           </div>
                           <div className="bg-white p-1.5 rounded border border-slate-200 shadow-inner">
                               <div className="flex items-center justify-between gap-1 mb-1"><span className="text-[9px] font-bold text-slate-400">경화제</span><input type="text" value={hardenerCode} onChange={e => setHardenerCode(e.target.value.toUpperCase())} className="text-[10px] font-black text-slate-600 bg-slate-100 px-1 rounded w-11 text-center focus:outline-none" placeholder="품번" /></div>
                               <div className="flex items-end gap-0.5 border-b border-slate-100 pb-0.5"><input type="text" inputMode="decimal" pattern="[0-9]*" value={hardenerWeight} onChange={e => setHardenerWeight(e.target.value.replace(/[^0-9.]/g, ''))} readOnly={isClearAutoCalc} className={`w-full text-sm sm:text-base font-black ${isClearAutoCalc ? 'text-slate-500' : 'text-slate-800'} bg-transparent focus:outline-none`} /><span className="font-bold text-slate-400 text-[9px]">g</span></div>
                           </div>
                           <div className="bg-white p-1.5 rounded border border-slate-200 shadow-inner">
                               <div className="flex items-center justify-between gap-1 mb-1"><span className="text-[9px] font-bold text-slate-400">신너</span><input type="text" value={thinnerCode} onChange={e => setThinnerCode(e.target.value.toUpperCase())} className="text-[10px] font-black text-slate-600 bg-slate-100 px-1 rounded w-11 text-center focus:outline-none" placeholder="품번" /></div>
                               <div className="flex items-end gap-0.5 border-b border-slate-100 pb-0.5"><input type="text" inputMode="decimal" pattern="[0-9]*" value={thinnerWeight} onChange={e => thinnerWeight && setThinnerWeight(e.target.value.replace(/[^0-9.]/g, ''))} readOnly={isClearAutoCalc} className={`w-full text-sm sm:text-base font-black ${isClearAutoCalc ? 'text-slate-500' : 'text-slate-800'} bg-transparent focus:outline-none`} /><span className="font-bold text-slate-400 text-[9px]">g</span></div>
                           </div>
                       </div>

                       <div className="bg-slate-900 px-2 py-2 rounded flex justify-between items-center text-white mt-0.5">
                           <span className="text-[10px] font-bold text-slate-300 truncate">
                               합계 ({rClear}:{rHard}{rThin > 0 ? `:${rThin}%` : ''})
                           </span>
                           <span className="text-sm font-black text-emerald-400 ml-2">
                               {((parseFloat(clearWeight) || 0) + (parseFloat(hardenerWeight) || 0) + (parseFloat(thinnerWeight) || 0)).toFixed(1)}g
                           </span>
                       </div>
                   </div>
                </div>
              );
            })()}
            {isThreeCoatMode && (
              <div className="pt-4 mt-4 border-t border-purple-200 space-y-2 pb-8">
                <div className="text-xs font-black text-purple-700 flex justify-between border-b pb-1"><span>▼ 펄 코트 (Mid Coat)</span></div>
                {pearlToners.map((toner) => {
                  const resolvedTonerCode = TONER_DB[toner.code] ? toner.code : resolveCode(toner.code); const info = TONER_DB[resolvedTonerCode] || { role: '', type: 'solid', face: '#e2e8f0', flop: '#e2e8f0', desc: '' };
                  const isEffect = info.type !== 'solid' && info.type !== 'binder' && info.type !== 'candy';
                  return (
                    <div key={toner.id} className="flex flex-col bg-purple-50 p-2.5 rounded-xl border border-purple-200 shadow-sm transition-colors hover:bg-purple-100/50">
                        <div className="flex items-center w-full gap-2">
                        <button 
                             type="button"
                             className="flex w-[50px] h-[36px] rounded shadow-sm border border-slate-300 overflow-hidden shrink-0 cursor-pointer relative focus:outline-none focus:ring-2 focus:ring-purple-400" 
                             onClick={() => setMemoModal({isOpen: true, id: toner.id, code: toner.code, isPearl: true, text: toner.memo || '', history: toner.history || []})}
                             title="메모 및 히스토리 보기"
                        >
                             <div className="flex-1" style={getCachedTexture(info.type, info.face, info.flop, isEffect)}></div>
                             <div className="flex-1 border-l border-slate-300" style={{ background: `linear-gradient(135deg, ${info.face} 0%, ${isEffect ? info.flop : 'rgba(0,0,0,0.2)'} 100%)` }}></div>
                             {toner.memo && <div className="absolute -top-1.5 -right-1.5 bg-yellow-400 w-4 h-4 rounded-full border-2 border-white shadow-md z-20"></div>}
                        </button>
                        
                        <input 
                            ref={el => { codeRefs.current[toner.id] = el; }} 
                            value={toner.code.replace('WT ', '').replace('PP ', '')} 
                            onChange={e => handleCodeChange(toner.id, e.target.value, true)} 
                            onBlur={() => handleCodeBlur(toner.id, true)}
                            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleCodeBlur(toner.id, true); setFocusTarget({ id: toner.id, type: 'weight' }); } }}
                            type="text" 
                            inputMode="decimal"
                            pattern="[0-9]*"
                            className="w-16 h-[36px] text-center text-sm font-black border border-purple-200 rounded text-purple-800 shadow-inner focus:outline-none focus:border-purple-500 shrink-0 uppercase" 
                            placeholder="번호" 
                        />

                        <div className="flex-1"></div>

                        <div className="flex items-center bg-white border border-purple-100 rounded-md px-1 h-[36px] shrink-0 shadow-sm">
                           <button onClick={() => quickEditWeight(toner.id, -0.1, true)} className="px-2 py-1 text-red-500 font-bold hover:bg-red-50 rounded">-</button>
                           <input 
                               ref={el => { weightRefs.current[toner.id] = el; }} inputMode="decimal" pattern="[0-9]*" value={toner.adjustedWeight} 
                               onChange={e => handleWeightInputChange(toner.id, e.target.value, true)} onBlur={e => handleWeightBlur(toner.id, e.target.value, true)} onKeyDown={e => handleWeightKeyDown(e, toner.id, true)} 
                               className="w-14 text-right text-[15px] font-black text-purple-600 focus:outline-none clean-number-input" placeholder="0.0" 
                           />
                           <button onClick={() => quickEditWeight(toner.id, 0.1, true)} className="px-2 py-1 text-blue-500 font-bold hover:bg-blue-50 rounded">+</button>
                           <span className="text-[10px] font-bold text-slate-400 ml-1">g</span>
                           <button onClick={() => removeToner(toner.id, true)} className="ml-1 px-1"><Trash2 size={16} className="text-purple-300 hover:text-red-500 transition-colors"/></button>
                        </div>
                      </div>

                      {/* 🔽 화살표를 우측 끝으로 밀어서 직관적으로 만든 모바일 최적화 UI (펄) */}
                <div className="flex items-center gap-1 cursor-pointer hover:bg-purple-100/50 py-1.5 px-2 mt-1 rounded transition-colors w-full border border-transparent hover:border-purple-200" onClick={() => toggleExpand(toner.id, true)}>
                    <span className="font-bold text-purple-800 text-[13px] leading-tight flex-1 text-left break-keep flex items-center justify-between w-full">
                        <span className="flex items-center">
                            {toner.code ? (info.role || '등록된 안료 정보 없음') : '안료 번호를 입력하세요'}
                            {toner.code && info.type && <span className="ml-2 bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px] font-bold border border-slate-600 shadow-sm whitespace-nowrap">{info.type}</span>}
                        </span>
                        {toner.code && (
                            <span className="ml-2 text-[10px] text-purple-600 bg-white border border-purple-200 px-2 py-1 rounded-full flex items-center shadow-sm shrink-0">
                                {toner.isExpanded ? <>접기 <ChevronUp size={14} className="ml-0.5"/></> : <>상세보기 <ChevronDown size={14} className="ml-0.5"/></>}
                            </span>
                        )}
                    </span>
                </div>

                      {toner.isExpanded && (
                          <div className="animate-in fade-in slide-in-from-top-2 duration-200 mt-1 pt-2 border-t border-purple-200">
                              {info.details && info.details.length > 0 ? (
                                  <div className="flex flex-col gap-1.5 w-full">
                                      {info.details.map((d: any, idx: number) => {
                                          const splitIndex = d[0].indexOf('('); let mainTitle = d[0]; let subTitle = '';
                                          if(splitIndex !== -1) { mainTitle = d[0].substring(0, splitIndex).trim(); subTitle = d[0].substring(splitIndex).trim().replace(/\s*&\s*/g, '&'); }
                                          return (
                                          <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-2.5 mb-2">
                                              <div className={`shrink-0 flex flex-col items-center justify-center w-[120px] sm:w-[130px] px-2 py-1.5 text-[10px] font-bold rounded-md border text-center shadow-sm ${getBadgeClass(d[0])}`}>
                                                  <span className="text-[10px] font-black leading-tight">{mainTitle}</span>
                                                  {subTitle && <span className="text-[9px] font-bold mt-0.5 opacity-80 leading-tight">{subTitle}</span>}
                                              </div>
                                              <span className={`text-[11.5px] leading-relaxed break-keep pt-0.5 whitespace-pre-line ${getBadgeClass(d[0]).includes('yellow') ? 'text-yellow-800 font-black' : 'text-slate-700'}`}>{d[1]}</span>
                                          </div>
                                      )})}
                                  </div>
                              ) : <p className="text-[11px] text-slate-500 leading-tight break-keep pl-1">{info.desc}</p>}
                          </div>
                      )}
                    </div>
                  )
                })}

                <button onClick={() => addToner(true)} className="w-full py-3 border border-dashed border-purple-300 hover:border-purple-500 bg-purple-50/50 hover:bg-purple-100/50 rounded-lg text-purple-600 font-bold transition-all flex items-center justify-center space-x-2 text-sm mt-3 shadow-sm">
                    <Plus size={18} /><span>펄 조색제 추가</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        {/* 우측 마스터 기술자료실 및 카탈로그 영역 */}
        <div className="lg:col-span-5 flex flex-col space-y-4 h-full">
          <div className="flex-1 bg-white border border-slate-300 rounded-xl shadow-xl overflow-hidden flex flex-col min-h-[500px]">
            <div className="p-3 shrink-0 bg-slate-50 border-b border-slate-200">
              <h3 className="text-xs font-black mb-2 flex justify-between items-center text-slate-800">
                <span className="flex items-center"><Target size={14} className="mr-1 text-blue-600"/> 📘 마스터 기술자료실 (Visual Guide)</span>
                <button onClick={() => setIsConfiguratorOpen(true)} className="text-[10px] px-2.5 py-1.5 rounded-lg bg-blue-600 text-white font-bold flex items-center hover:bg-blue-700 transition-colors shadow-sm"><Maximize size={10} className="mr-1"/>먼셀 믹싱 랩</button>
              </h3>
              
              <div className="flex border-b border-blue-200 bg-slate-50">
                  {['theory', 'spectrum', 'effect', 'special', 'clear'].map(tab => (
                      <button key={tab} onClick={() => setActiveGuideTab(tab as any)} className={`flex-1 py-3 text-[11px] sm:text-[12px] font-black transition-all ${activeGuideTab === tab ? 'bg-blue-600 text-white shadow-md transform scale-[1.02] rounded-t-xl z-10' : 'text-slate-500 hover:text-blue-700 hover:bg-blue-50'}`}>
                          {tab === 'theory' ? '이론/기초' : tab === 'spectrum' ? '컬러 맵' : tab === 'effect' ? '이펙트/펄' : tab === 'special' ? '특수/3코트' : 'Clear 가이드'}
                      </button>
                  ))}
              </div>
{/* 우측 마스터 기술자료실 및 카탈로그 영역 (높이 고정 원흉 h-52 제거, flex-1 적용) */}
          {/* 우측 마스터 기술자료실 및 카탈로그 영역 (높이 고정 원흉 h-52 제거, flex-1 적용) */}
          <div className="p-3 flex-1 overflow-y-auto custom-scrollbar bg-slate-50/50 flex flex-col">
            {activeGuideTab === 'clear' ? (
              
              <div className="flex flex-col flex-1 animate-in fade-in overflow-hidden h-full">
                {/* 우리가 방금 만든 무삭제 5만자 데이터 컴포넌트가 여기서 시원하게 스크롤 됩니다 */}
                <ClearGuide />
              </div>

            ) : (
              <div className="grid grid-cols-2 gap-2 flex-1 overflow-y-auto custom-scrollbar">
                {(GUIDE_IMAGES[activeGuideTab] || []).map((item: any) => (
                  <div key={item.id} onClick={() => setZoomedImage(item)} className="bg-white p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">PAGE {item.id}</span>
                      <Maximize size={12} className="text-slate-400 group-hover:text-blue-600" />
                    </div>
                    <div className="font-black text-xs text-slate-800 group-hover:text-blue-700 break-keep">{item.title}</div>
                    <div className="text-[10px] text-slate-500 font-bold mt-0.5 break-keep">{item.desc}</div>
                  </div>
                ))}
              </div>
            )}
            
            {/* 하단 여백 및 스크롤 영역 완벽 확보 */}
            <div className="flex flex-col sm:flex-row gap-2 mt-auto pt-4 mb-8 pb-4 relative z-50 px-1 shrink-0 border-t border-slate-200">
              <button onClick={() => setIsPearlGuideOpen(true)} className="flex-1 bg-purple-100 border border-purple-300 text-purple-900 py-3 rounded-xl text-sm font-black flex items-center justify-center hover:bg-purple-200 transition-colors shadow-md cursor-pointer">
                <BookOpen size={16} className="mr-1.5" /> <span className="pointer-events-none">PP(분말) 가이드 열기</span>
              </button>
              <button onClick={() => setIsProcessOpen(true)} className="flex-1 bg-slate-800 border border-slate-700 text-slate-300 py-3 rounded-xl text-sm font-black flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors shadow-md cursor-pointer">
                <Code size={16} className="mr-1.5 text-slate-400 pointer-events-none" /> <span className="pointer-events-none">Pro 제작 과정 보기</span>
              </button>
            </div>
          </div>
        </div>
      </div>
          <div className="flex flex-col h-full bg-slate-100">
            <div className="flex flex-wrap sm:flex-nowrap bg-slate-900 shrink-0 border-b border-slate-700">
                    <button onClick={()=>{setActiveTab('90LINE'); setCatalogSearch('');}} className={`flex-1 py-3 px-2 min-w-[70px] text-[11px] sm:text-[12px] font-black transition-colors whitespace-nowrap ${activeTab === '90LINE' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>💧 90라인</button>
                    <button onClick={()=>{setActiveTab('100LINE'); setCatalogSearch('');}} className={`flex-1 py-3 px-2 min-w-[70px] text-[11px] sm:text-[12px] font-black transition-colors whitespace-nowrap ${activeTab === '100LINE' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>🌱 100라인</button>
                    <button onClick={()=>{setActiveTab('22LINE'); setCatalogSearch('');}} className={`flex-1 py-3 px-2 min-w-[70px] text-[11px] sm:text-[12px] font-black transition-colors whitespace-nowrap ${activeTab === '22LINE' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>🚚 22라인</button>
                    <button onClick={()=>{setActiveTab('68LINE'); setCatalogSearch('');}} className={`flex-1 py-3 px-2 min-w-[70px] text-[11px] sm:text-[12px] font-black transition-colors whitespace-nowrap ${activeTab === '68LINE' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>🚌 68라인</button>
                    <button onClick={()=>{setActiveTab('EFFECT'); setCatalogSearch('');}} className={`flex-1 py-3 px-2 min-w-[80px] text-[11px] sm:text-[12px] font-black transition-colors whitespace-nowrap ${activeTab === 'EFFECT' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}>✨ 특수/이펙트</button>
                    <button onClick={()=>{setActiveTab('ADDITIVE'); setCatalogSearch('');}} className={`flex-1 py-3 px-2 min-w-[90px] text-[11px] sm:text-[12px] font-black transition-colors whitespace-nowrap ${activeTab === 'ADDITIVE' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}>🧪 첨가제/경화제</button>
                </div>
                
                <div className="p-3 bg-slate-800 border-b border-slate-700 flex shrink-0 gap-2">
                    <div className="relative flex-1">
                        <input type="text" value={catalogSearch} onChange={e=>setCatalogSearch(e.target.value.toUpperCase())} placeholder="안료명 / 색상코드 (예: 919, M4) 검색" className="w-full bg-slate-900 border border-slate-600 text-white text-xs px-2.5 py-2 rounded-lg pl-8 focus:outline-none focus:border-blue-500 transition-colors" />
                        <Search size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3">
                    {activeTab === 'EFFECT' && (
                        <div className="mb-4 bg-yellow-50 border border-yellow-300 p-4 rounded-xl shadow-sm">
                           <h4 className="text-sm font-black text-yellow-800 mb-2">⚠️ 퍼마솔리드 캔디 6단계 시공 및 3대 철칙</h4>
                           <ul className="text-xs text-yellow-700 space-y-1.5 font-bold">
                             <li>1. 이소시아네이트 포함. 방독 마스크 및 환기 필수</li>
                             <li>2. 반사층 도장 후 완벽한 플래시 오프 필수</li>
                             <li>3. 블렌딩 불가(전체 도장), 건조 타임 준수</li>
                             <li>4. 2액형 클리어 조색비 엄수 및 Clear over Clear 필수</li>
                           </ul>
                        </div>
                    )}
                    
                    {oemSearch.replace(/\s/g, '') !== '' && filteredOemColors.length > 0 && (
                        <div className="mb-2 p-3 bg-blue-50 rounded-xl border border-blue-200 shadow-sm animate-in fade-in">
                            <h4 className="text-xs font-black text-blue-800 mb-2">🔍 자동차 제조사(OEM) 색상 검색 결과</h4>
                            <div className="flex flex-col gap-2">
                                {filteredOemColors.slice(0, 20).map((oem, idx) => (
                                    <div 
                                        key={idx} 
                                        className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white px-3 py-2.5 rounded shadow-sm border border-slate-200 cursor-pointer hover:border-blue-500 transition-colors group" 
                                        onClick={() => {
                                            setTargetColorCode(String(oem.code));
                                            window.open("https://phoenix.spieshecker.com", "_blank");
                                        }}
                                    >
                                        <span className="font-black text-blue-600 text-sm whitespace-nowrap mr-3 mb-1 sm:mb-0 shrink-0 group-hover:text-blue-800">{oem.code}</span>
                                        <span className="text-[11.5px] text-slate-700 font-bold whitespace-normal break-words text-left sm:text-right leading-tight flex-1 ml-0 sm:ml-2">{oem.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {sortedCatalog.map((item) => {
                        const isCurrentlyUsed = activeCodes.includes(item.code);
                        return (
                            <div key={item.code} className={`flex flex-col bg-white rounded-xl shadow-sm border overflow-hidden transition-all duration-300 ${isCurrentlyUsed ? 'border-2 border-blue-500 shadow-md transform scale-[1.01]' : 'border-slate-200 hover:border-blue-300 cursor-pointer'}`} onClick={() => setSelectedTonerForView(item.code)}>
                                <div className="h-12 w-full relative transition-all border-b border-slate-200" style={{background: getTonerDetailBackground(item.code, item.role, 'face')}}>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                    <div className="absolute bottom-1.5 left-3 text-white text-sm font-black drop-shadow-md">{item.code} <span className="text-[10px] font-normal opacity-90 ml-1">{item.role}</span></div>
                                    {isCurrentlyUsed && <div className="absolute top-1.5 right-2 bg-blue-600 text-white text-[9px] px-2 py-0.5 rounded-full font-bold shadow">배합 중</div>}
                                </div>
                                <div className="p-3 flex flex-col gap-1.5">
                                    <p className="text-[11px] text-slate-500 font-bold mb-1 break-keep leading-tight bg-slate-50 p-1.5 rounded">{item.desc}</p>
                                    {item.details?.map((d: any, idx: number) => {
                                        const splitIndex = d[0].indexOf('('); let mainTitle = d[0]; let subTitle = '';
                                        if(splitIndex !== -1) { mainTitle = d[0].substring(0, splitIndex).trim(); subTitle = d[0].substring(splitIndex).trim().replace(/\s*&\s*/g, '&'); }
                                        return (
                                        <div key={idx} className="flex items-start gap-2.5 mb-2">
                                            <div className={`shrink-0 flex flex-col items-center justify-center w-[120px] sm:w-[130px] px-2 py-1.5 text-[10px] font-bold rounded-md border text-center shadow-sm ${getBadgeClass(d[0])}`}>
                                                <span className="text-[10px] font-black leading-tight">{mainTitle}</span>
                                                {subTitle && <span className="text-[9px] font-bold mt-0.5 opacity-80 leading-tight">{subTitle}</span>}
                                            </div>
                                            <span className={`text-[11.5px] leading-relaxed break-keep pt-0.5 whitespace-pre-line ${getBadgeClass(d[0]).includes('yellow') ? 'text-yellow-800 font-black' : 'text-slate-700'}`}>{d[1]}</span>
                                        </div>
                                    )})}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
          </div>
        </div>
 
      {showBottomBar && (
          <div className="fixed bottom-0 left-0 w-full z-[500] bg-slate-900/98 backdrop-blur-xl border-t border-slate-800 shadow-[0_-8px_30px_rgba(0,0,0,0.6)] text-slate-100 pb-[env(safe-area-inset-bottom)]">
              <div className="flex flex-col md:flex-row w-full gap-3 md:gap-4 max-w-4xl mx-auto p-3 md:p-4 h-full items-stretch justify-center">
                  <div className="flex-1 flex flex-col justify-center bg-slate-900 border border-slate-700 rounded-xl p-3 md:p-4 shadow-inner">
                     <span className="text-[10px] text-slate-400 font-black tracking-widest flex items-center uppercase mb-2"><Layers size={11} className="mr-1 text-blue-400"/> A. 베이스 코트 요약</span>
                     <div className="flex items-center justify-between text-xs md:text-sm">
                         <div className="flex flex-col items-start"><span className="text-[9px] text-slate-500 font-bold mb-0.5">순수 안료</span><span className="font-black text-white">{totalBaseWeight}g</span></div>
                         <span className="text-slate-600 font-black">+</span>
                         <div className="flex flex-col items-center"><span className="text-[9px] text-blue-400 font-bold mb-0.5">93-E3 수지({isBaseMetallic ? '50%' : '10%'})</span><span className="font-black text-blue-400">{formatWeight(parseFloat(totalBaseWeight) * (isBaseMetallic ? 0.5 : 0.1))}g</span></div>
                         <span className="text-slate-600 font-black">=</span>
                         <div className="flex flex-col items-end"><span className="text-[9px] text-emerald-500 font-bold mb-0.5">총 중량</span><span className="font-black text-emerald-400 text-sm md:text-base">{formatWeight(parseFloat(totalBaseWeight) * (isBaseMetallic ? 1.5 : 1.1))}g</span></div>
                     </div>
                  </div>
                  {isThreeCoatMode && (
                  <div className="flex-1 flex flex-col justify-center bg-slate-900 border border-slate-700 rounded-xl p-3 md:p-4 shadow-inner">
                     <span className="text-[10px] text-slate-400 font-black tracking-widest flex items-center uppercase mb-2"><Zap size={11} className="mr-1 text-purple-400"/> B. 펄 코트 요약</span>
                     <div className="flex items-center justify-between text-xs md:text-sm">
                         <div className="flex flex-col items-start"><span className="text-[9px] text-slate-500 font-bold mb-0.5">순수 펄</span><span className="font-black text-white">{totalPearlWeight}g</span></div>
                         <span className="text-slate-600 font-black">+</span>
                         <div className="flex flex-col items-center"><span className="text-[9px] text-blue-400 font-bold mb-0.5">93-E3 수지({isPearlMetallic ? '50%' : '10%'})</span><span className="font-black text-blue-400">{formatWeight(parseFloat(totalPearlWeight) * (isPearlMetallic ? 0.5 : 0.1))}g</span></div>
                         <span className="text-slate-600 font-black">=</span>
                         <div className="flex flex-col items-end"><span className="text-[9px] text-emerald-500 font-bold mb-0.5">총 중량</span><span className="font-black text-emerald-400 text-sm md:text-base">{formatWeight(parseFloat(totalPearlWeight) * (isPearlMetallic ? 1.5 : 1.1))}g</span></div>
                     </div>
                  </div>
                  )}
              </div>
          </div>
      )}

                  {isUsersModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[3000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[500px] max-w-full shadow-2xl flex flex-col overflow-hidden border border-slate-200 max-h-[80vh]">
            <div className="p-4 bg-indigo-600 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold flex items-center gap-2"><Users size={18} /> 접속 승인된 작업자 현황</h3>
              <div className="flex items-center gap-1.5">
                {isAdminMode && (
                <button 
                      onClick={async () => {
                        const masterKey = prompt("마스터 관리자 비밀번호를 입력하세요:\n(※ 비밀번호를 잊으셨다면 'help'를 입력하세요)");
                        
if (masterKey === "7777") {
                  if (window.confirm("🚨 [주의] 정말 본인을 제외한 모든 작업자 명단을 초기화하시겠습니까?\n\n- 접속 중인 다른 모든 모바일/PC 기기에 리셋 안내가 전송됩니다.\n- 기존 조색 데이터는 안전하게 보존됩니다.")) {
                    try {
                      const myDeviceId = localStorage.getItem('glasurit_device_id');
                      const myName = authForm.name?.trim();
                      const myLocation = authForm.location?.trim();

                      // 1. 파이어베이스 서버(active_users)에서 '리셋을 실행한 나 자신'만 제외하고 삭제
                      const snapshot = await getDocs(collection(db, "active_users"));
                      const targetDocs = snapshot.docs.filter((docItem) => {
                        const data = docItem.data();
                        const isMeById = myDeviceId && docItem.id === myDeviceId;
                        const isMeByProfile = myName && data.name?.trim() === myName && (data.location?.trim() === myLocation || data.branch?.trim() === myLocation);
                        return !(isMeById || isMeByProfile);
                      });
                      const deletePromises = targetDocs.map((docItem) => deleteDoc(doc(db, "active_users", docItem.id)));
                      await Promise.all(deletePromises);

                      // 2. 로컬 명단 상태에서도 '나 자신'만 남기고 나머지 비우기
                      setAuthorizedUsers((prev) => {
                        const onlyMe = prev.filter((u) => {
                          const isMeById = myDeviceId && u.id === myDeviceId;
                          const isMeByProfile = myName && u.name?.trim() === myName && (u.branch?.trim() === myLocation || u.location?.trim() === myLocation);
                          return isMeById || isMeByProfile;
                        });
                        localStorage.setItem('hitec_auth_users', JSON.stringify(onlyMe));
                        return onlyMe;
                      });

                      alert("리셋을 실행한 본인을 제외한 모든 기기의 작업자 명단이 완벽하게 리셋되었습니다!");
                    } catch (error) {
                      console.error("서버 리셋 중 오류 발생:", error);
                      alert("리셋 중 오류가 발생했습니다. 다시 시도해 주세요.");
                    }
                  }
                }
                        else if (masterKey === "help") {
                          const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ysm0427@gmail.com&su=[조색Pro] 마스터 비밀번호 찾기 요청&body=마스터 비밀번호를 분실하여 임시 키 발송을 요청합니다. 접속 기기 및 관리자 확인을 부탁드립니다.`;
                          window.open(gmailUrl, '_blank');
                          alert("구글 지메일(Gmail) 복구 요청 창이 새 탭으로 열렸습니다. 메일을 전송해 주세요!");
                        } 
                        else if (masterKey !== null) {
                          alert("비밀번호가 틀렸습니다! 마스터만 리셋할 수 있습니다.\n(비밀번호가 기억 안 나시면 'help'를 입력해 보세요)");
                        }
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white text-[11px] font-black px-2.5 py-1 rounded-lg transition-colors shadow-sm cursor-pointer"
                    >
                      전체 명단 리셋
                    </button>
                )}
                <button onClick={() => setIsUsersModalOpen(false)} className="hover:text-red-200 transition-colors bg-indigo-700 px-2.5 py-1 rounded text-xs font-black text-white">[닫기]</button>
              </div>
            </div>
            <div className="p-6 bg-slate-50 overflow-y-auto flex-1 custom-scrollbar">
              {!selectedUserInfo ? (
                <>
                  <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-xl mb-6">
                    <p className="text-xs text-indigo-800 font-bold mb-1">🔐 실시간 접속 보안 패널 (Admin Only)</p>
                    <p className="text-[11px] text-indigo-600 leading-relaxed break-keep">이 시스템은 승인된 사용자의 기기 목록을 보여줍니다. 실제 배포 시 Firebase DB와 연동되어 원격 차단 등 실시간 통계가 제공될 예정입니다.</p>
                  </div>
{authorizedUsers.length === 0 ? (
    <div className="text-center py-8 text-slate-400 text-sm font-bold">승인된 사용자가 없습니다.</div>
) : (
    authorizedUsers.map((user, idx) => {
        // 🌟 [추가] 현재 로컬에 저장된 내 프로필 이름과 비교하여 '나 자신'인지 판별
        const savedProfile = localStorage.getItem('glasurit_saved_auth_profile');
        let isMe = false;
        if (savedProfile) {
            try {
                const p = JSON.parse(savedProfile);
                isMe = (p.name?.trim() === user.name?.trim() && p.location?.trim() === user.branch?.trim());
            } catch (e) {}
        }

        return (
            <button 
                key={idx} 
                onClick={() => setSelectedUserInfo(user)} 
                className={`w-full p-4 rounded-xl shadow-sm flex justify-between items-center transition-all text-left group ${
                    isMe 
                        ? 'bg-emerald-50/80 border-2 border-emerald-500 shadow-emerald-100' 
                        : 'bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md'
                }`}
            >
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                        isMe 
                            ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm' 
                            : 'bg-indigo-50 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white text-indigo-500'
                    }`}>
                        {user.device === 'Mobile' ? <Smartphone size={16}/> : <Monitor size={16}/>}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-black text-slate-800 text-sm flex items-center gap-2">
                            [{user.branch}] {user.name}
                            {isMe && <span className="bg-emerald-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold shadow-sm">나 (Me)</span>}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold mt-0.5">{user.brand}</span>
                    </div>
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded transition-colors ${
                    isMe ? 'bg-emerald-200 text-emerald-800' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-700'
                }`}>상세 보기</span>
            </button>
        );
    })
)}
                </>
              ) : (
                <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                  <button onClick={() => setSelectedUserInfo(null)} className="flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-slate-800 mb-2 w-max">
                    <ChevronDown className="rotate-90"/> 목록으로 돌아가기
                  </button>
                  <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex flex-col items-center text-center">
{/* 🌟 [추가/수정] 작업자 프로필 사진 표시 */}
  {selectedUserInfo.photo ? (
    <img src={selectedUserInfo.photo} alt="프로필" className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-indigo-500 shadow-md" />
  ) : (
    <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4 border-2 border-indigo-200 shadow-sm">
      <Users size={32}/>
    </div>
  )}
  <h4 className="text-xl font-black text-slate-800 mb-1">[{selectedUserInfo.branch}] {selectedUserInfo.name}</h4>
  <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 shadow-sm">{selectedUserInfo.role}</span>

 {isAdminMode && (
 <button
    onClick={async () => {
      const pw = prompt(`[${selectedUserInfo.name}] 작업자를 강제 퇴장시키려면 마스터 관리자 비밀번호를 입력하세요:`);
      if (pw === "7777") {
        try {
          if (selectedUserInfo.id) {
            await deleteDoc(doc(db, "active_users", selectedUserInfo.id));
          }
          
          // 🌟 [핵심 보안 추가] 만약 강퇴당한 사람이 '나 자신'이라면 로컬 인증 정보 전면 파기 후 로그인 화면으로 강제 퇴장
          const savedProfile = localStorage.getItem('glasurit_saved_auth_profile');
          if (savedProfile) {
            try {
              const p = JSON.parse(savedProfile);
              if (p.name?.trim() === selectedUserInfo.name?.trim() && p.location?.trim() === selectedUserInfo.branch?.trim()) {
                localStorage.removeItem('glasurit_auth_data');
                localStorage.removeItem('glasurit_saved_auth_profile');
                setIsAuthorized(false);
              }
            } catch (e) {}
          }

          setAuthorizedUsers(prev => prev.filter(u => u.id !== selectedUserInfo.id));
          setSelectedUserInfo(null);
          alert("해당 작업자를 강제 퇴장(재입력 요구) 처리했습니다.");
        } catch (err) {
          console.error("강퇴 오류:", err);
        }
      } else if (pw !== null) {
        alert("비밀번호가 일치하지 않습니다.");
      }
    }}
    className="mb-6 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow transition-colors flex items-center gap-1.5"
  >
    🚨 이 작업자 강제 퇴장 (재입력 요구)
  </button>
 )}
                    <div className="w-full flex flex-col gap-3 text-left">
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="text-xs font-bold text-slate-500">소속 브랜드</span>
                        <span className="text-sm font-black text-slate-800">{selectedUserInfo.brand}</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="text-xs font-bold text-slate-500">연령 (나이)</span>
                        <span className="text-sm font-black text-slate-800">{selectedUserInfo.age}세</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="text-xs font-bold text-slate-500">접속 기기</span>
                        <span className="text-sm font-black text-slate-800 flex items-center gap-1">
                          {selectedUserInfo.device === 'Mobile' ? <Smartphone size={14}/> : <Monitor size={14}/>} {selectedUserInfo.device}
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="text-xs font-bold text-slate-500">최초 등록일시</span>
                        <span className="text-xs font-black text-slate-800">{selectedUserInfo.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isCloudModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[3000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[450px] max-w-full shadow-2xl flex flex-col overflow-hidden border border-slate-200 h-auto max-h-[85vh]">
            <div className="p-4 bg-blue-600 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold flex items-center gap-2"><Cloud size={18} /> 기기 간 초고속 다이렉트 연동 (오류 0%)</h3>
              <button onClick={() => setIsCloudModalOpen(false)} className="hover:text-red-200 transition-colors bg-blue-700 p-1.5 rounded-full"><X size={16} /></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto flex-1 custom-scrollbar pb-12 sm:pb-6">
              <div className="bg-white p-5 rounded-xl border border-blue-200 shadow-sm flex flex-col items-center text-center shrink-0">
                  <span className="bg-blue-100 text-blue-800 text-[11px] font-black px-3 py-1 rounded-full mb-3 flex items-center gap-1.5"><Monitor size={14}/> PC ➔ 모바일 연결</span>
                  <h4 className="text-base font-black text-slate-800 mb-1 flex items-center gap-1.5"><QrCode size={18} className="text-blue-600"/> 스마트폰 카메라로 QR 스캔</h4>
                  <p className="text-xs text-slate-500 mb-4">현재 PC 화면의 배합을 모바일로 즉시 넘기려면<br/>스마트폰 기본 카메라로 아래 QR 코드를 비추세요.</p>
                  <div className="bg-white p-3 border-2 border-dashed border-blue-300 rounded-2xl">
                      <img src={`https://api.qrserver.com/v1/create-qr-code/?size={160}x160&data=${encodeURIComponent(generateSyncUrl())}`} alt="배합 동기화 QR코드" className="w-[140px] h-[140px]" />
                  </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-yellow-200 shadow-sm flex flex-col items-center text-center relative overflow-hidden shrink-0">
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#FEE500]"></div>
                  <span className="bg-yellow-100 text-yellow-800 text-[11px] font-black px-3 py-1 rounded-full mb-3 flex items-center gap-1.5 mt-2"><Smartphone size={14}/> 모바일 ➔ PC 연결</span>
                  <h4 className="text-base font-black text-slate-800 mb-1 flex items-center gap-1.5"><MessageSquare size={18} className="text-yellow-500"/> PC 카카오톡으로 전송하기</h4>
                  <p className="text-xs text-slate-500 mb-4 break-keep">모바일에서 작업한 내역을 PC로 보낼 때는<br/><b>카카오톡 PC버전</b>으로 보내는 것이 가장 빠르고 확실합니다.</p>
                  
                  <div className="flex flex-col gap-2.5 w-full">
                      <button 
                          onClick={handleSendToPcKakao} 
                          className="w-full bg-[#FEE500] hover:bg-[#E5C100] text-slate-900 py-3.5 rounded-xl font-black text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
                      >
                          <MessageSquare size={18} /> 카카오톡 (나에게 쓰기) 로 보내기
                      </button>
                      <button 
                          onClick={handleCopyLinkForPc} 
                          className={`w-full py-3.5 rounded-xl font-black text-sm shadow-sm transition-colors flex items-center justify-center gap-2 ${copied ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
                      >
                          {copied ? <><Check size={18}/> 링크가 복사되었습니다!</> : <><Link size={18}/> 다이렉트 링크 주소 복사하기</>}
                      </button>
                  </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {previewModalImage && (
        <div className="fixed inset-0 bg-black/95 z-[5000] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in" onClick={() => setPreviewModalImage(null)}>
            <button className="absolute top-6 right-6 text-slate-800 bg-white hover:bg-red-500 hover:text-white rounded-full p-2 transition-colors z-[5010] shadow-lg"><X size={24}/></button>
            <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-slate-700 shadow-2xl bg-slate-900 p-2" onClick={e => e.stopPropagation()}>
                <img src={previewModalImage} alt="시편 확대 사진" className="w-full h-full object-contain max-h-[80vh]" />
            </div>
        </div>
      )}
{zoomedImage && (
        <div className="fixed inset-0 bg-black/95 z-[4000] flex flex-col items-center justify-center p-4 backdrop-blur-md animate-in fade-in" onClick={() => setZoomedImage(null)}>
            <button className="absolute top-6 right-6 text-slate-800 bg-white hover:bg-red-500 hover:text-white rounded-full p-2 transition-colors z-[4010] shadow-lg"><X size={24}/></button>
            
            {currentImgIndex > 0 && (
                <button onClick={handlePrevImage} className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white bg-slate-900/60 hover:bg-blue-600 p-3 sm:p-4 rounded-full transition-colors z-[4020] shadow-lg border border-slate-600/50">
                    <ChevronLeft size={32}/>
                </button>
            )}
            {currentImgIndex >= 0 && currentImgIndex < ALL_GUIDE_IMAGES.length - 1 && (
                <button onClick={handleNextImage} className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white bg-slate-900/60 hover:bg-blue-600 p-3 sm:p-4 rounded-full transition-colors z-[4020] shadow-lg border border-slate-600/50">
                    <ChevronRight size={32}/>
                </button>
            )}

            <div className="w-full h-full max-w-[1400px] flex flex-col items-center relative py-8 px-12 sm:px-24" onClick={e => e.stopPropagation()}>
                
                {zoomedImage.id === 1 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-blue-100 mt-8">
                        <div className="border-b-4 border-blue-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Sun className="text-blue-600" size={32}/> 색의 인식과 3원색
                            </h2>
                            <div className="text-blue-600 font-black italic text-xl tracking-tighter shrink-0 ml-4 hidden sm:block">Permahyd<sup className="text-sm">®</sup> HI-TEC</div>
                        </div>
                        <div className="flex flex-col md:flex-row gap-6 mb-8">
                            <div className="flex-1 bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-700 flex flex-col items-center text-center">
                                <h3 className="text-white font-black text-lg mb-4 bg-slate-800 px-4 py-1.5 rounded-full border border-slate-600">빛의 혼합 (가산혼합 / RGB)</h3>
                                <div className="w-32 h-32 relative mb-4">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-red-500 mix-blend-screen opacity-90"></div>
                                    <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-green-500 mix-blend-screen opacity-90"></div>
                                    <div className="absolute bottom-0 right-0 w-20 h-20 rounded-full bg-blue-500 mix-blend-screen opacity-90"></div>
                                </div>
                                <p className="text-slate-300 text-sm font-bold break-keep">빛은 섞을수록 <span className="text-white font-black">점점 밝아지며 (명도 증가)</span>, 모든 빛을 합치면 순수한 백색(White) 광선이 됩니다.</p>
                            </div>
                            <div className="flex-1 bg-slate-50 p-6 rounded-xl shadow-inner border border-slate-300 flex flex-col items-center text-center">
                                <h3 className="text-slate-800 font-black text-lg mb-4 bg-white px-4 py-1.5 rounded-full border border-slate-300 shadow-sm">안료의 혼합 (감산혼합 / CMYK)</h3>
                                <div className="w-32 h-32 relative mb-4">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-cyan-400 mix-blend-multiply opacity-80"></div>
                                    <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-yellow-400 mix-blend-multiply opacity-80"></div>
                                    <div className="absolute bottom-0 right-0 w-20 h-20 rounded-full bg-fuchsia-500 mix-blend-multiply opacity-80"></div>
                                </div>
                                <p className="text-slate-600 text-sm font-bold break-keep">조색제(페인트)는 섞을수록 <span className="text-slate-900 font-black">점점 어두워지며 탁해지고 (명도/채도 감소)</span>, 모두 합치면 흑색(Black)에 가까워집니다.</p>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 2 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-emerald-100 mt-8">
                        <div className="border-b-4 border-emerald-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Beaker className="text-emerald-600" size={32}/> 단색 안료의 2대 특성
                            </h2>
                        </div>
                        <div className="space-y-6">
                            <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl shadow-sm">
                                <h3 className="text-lg font-black text-emerald-800 mb-3 flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div> 유기 안료 (Organic Pigments)</h3>
                                <p className="text-sm text-slate-700 font-bold mb-3">석유화학 합성으로 만들어진 안료로, 입자가 매우 미세하고 색상이 화려합니다.</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-black">
                                    <div className="bg-white p-2 rounded border border-emerald-100 text-emerald-700 shadow-sm">맑고 투명함</div>
                                    <div className="bg-white p-2 rounded border border-emerald-100 text-emerald-700 shadow-sm">채도가 매우 높음</div>
                                    <div className="bg-white p-2 rounded border border-emerald-100 text-red-500 shadow-sm">은폐력 부족 (투과)</div>
                                    <div className="bg-white p-2 rounded border border-emerald-100 text-emerald-700 shadow-sm">원색 (청/녹/적)</div>
                                </div>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl shadow-sm">
                                <h3 className="text-lg font-black text-amber-800 mb-3 flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div> 무기 안료 (Inorganic Pigments)</h3>
                                <p className="text-sm text-slate-700 font-bold mb-3">광물(흙, 돌, 철)에서 추출한 안료로, 입자가 굵고 무거우며 튼튼합니다.</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-black">
                                    <div className="bg-white p-2 rounded border border-amber-100 text-amber-700 shadow-sm">불투명하고 탁함</div>
                                    <div className="bg-white p-2 rounded border border-amber-100 text-red-500 shadow-sm">채도가 낮음</div>
                                    <div className="bg-white p-2 rounded border border-amber-100 text-amber-700 shadow-sm">은폐력 매우 우수</div>
                                    <div className="bg-white p-2 rounded border border-amber-100 text-amber-700 shadow-sm">산화철/황연/백/흑</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 3 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-purple-100 mt-8">
                        <div className="border-b-4 border-purple-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Layers className="text-purple-600" size={32}/> 빛과 안료 상호작용
                            </h2>
                        </div>
                        <p className="text-slate-600 font-bold mb-6">입자의 종류에 따라 빛이 도막에 닿았을 때 반사, 굴절, 투과되는 메커니즘이 완전히 달라집니다.</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col">
                                <h4 className="font-black text-slate-800 mb-2 border-b border-slate-200 pb-2">1. 솔리드 (Solid)</h4>
                                <div className="h-24 bg-red-600 rounded-lg mb-3 shadow-inner flex items-center justify-center text-white font-black text-xl">흡수 & 난반사</div>
                                <p className="text-xs text-slate-600 font-bold break-keep">빛이 표면에 닿으면 특정 파장은 흡수되고 나머지는 모든 방향으로 불규칙하게 흩어집니다(난반사). 각도에 따른 색상 변화가 없습니다.</p>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col">
                                <h4 className="font-black text-slate-800 mb-2 border-b border-slate-200 pb-2">2. 알루미늄 (Metallic)</h4>
                                <div className="h-24 bg-gradient-to-br from-slate-300 via-slate-400 to-slate-600 rounded-lg mb-3 shadow-inner flex items-center justify-center text-white font-black text-xl">거울 반사 (정반사)</div>
                                <p className="text-xs text-slate-600 font-bold break-keep">거울처럼 빛을 한 방향으로 강하게 튕겨냅니다. 정면(15도)에서는 눈부시게 밝고, 측면(45도)에서는 급격히 어두워집니다(플롭 효과).</p>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col">
                                <h4 className="font-black text-slate-800 mb-2 border-b border-slate-200 pb-2">3. 펄/마이카 (Pearl)</h4>
                                <div className="h-24 bg-gradient-to-tr from-purple-200 via-pink-100 to-blue-200 rounded-lg mb-3 shadow-inner flex items-center justify-center text-purple-700 font-black text-xl">투과 & 다중 간섭</div>
                                <p className="text-xs text-slate-600 font-bold break-keep">반투명한 입자 층을 빛이 통과하며 굴절과 반사를 반복합니다. 보는 각도에 따라 빛이 간섭을 일으켜 진주처럼 영롱한 이색 현상을 만듭니다.</p>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 4 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-slate-200 mt-8">
                        <div className="border-b-4 border-slate-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <BookOpen className="text-slate-600" size={32}/> 조색제 포스터의 이해
                            </h2>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl shadow-sm">
                                <h3 className="font-black text-slate-800 mb-2">포스터 기호 읽는 법</h3>
                                <p className="text-sm text-slate-600 font-bold">스피스헥커 조색제 포스터의 각 기호는 안료의 투명도, 색상 방향, 특성을 나타냅니다.</p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-center">
                                    <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex flex-col items-center justify-center">
                                        <div className="w-10 h-10 bg-black mb-3 rounded-full border-2 border-white shadow-md"></div>
                                        <span className="text-xs font-black text-slate-700">완전 불투명 (Opaque)</span>
                                    </div>
                                    <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex flex-col items-center justify-center">
                                        <div className="w-10 h-10 bg-black/40 mb-3 rounded-full border-2 border-white shadow-md"></div>
                                        <span className="text-xs font-black text-slate-700">반투명 (Translucent)</span>
                                    </div>
                                    <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex flex-col items-center justify-center">
                                        <div className="w-10 h-10 bg-transparent mb-3 rounded-full border-2 border-slate-300 shadow-md"></div>
                                        <span className="text-xs font-black text-slate-700">완전 투명 (Transparent)</span>
                                    </div>
                                    <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex flex-col items-center justify-center">
                                        <div className="w-10 h-10 bg-white mb-3 rounded-full border-2 border-blue-500 shadow-inner flex items-center justify-center">
                                            <span className="text-xl font-black text-blue-600">T</span>
                                        </div>
                                        <span className="text-xs font-black text-slate-700">착색 펄 (Tinted Pearl)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 5 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-orange-100 mt-8">
                        <div className="border-b-4 border-orange-500 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Target className="text-orange-500" size={32}/> 솔리드 포지셔닝 맵
                            </h2>
                        </div>
                        <div className="bg-slate-900 rounded-xl p-6 shadow-lg border border-slate-700 relative h-80 flex items-center justify-center overflow-hidden">
                            <div className="absolute w-[320px] h-[320px] rounded-full border-2 border-slate-600/50"></div>
                            <div className="absolute w-[200px] h-[200px] rounded-full border border-slate-500/50"></div>
                            <div className="absolute w-full h-px bg-slate-600/50"></div>
                            <div className="absolute h-full w-px bg-slate-600/50"></div>
                            <span className="absolute top-6 font-black text-yellow-400 bg-slate-900 px-2">Yellow (황)</span>
                            <span className="absolute bottom-6 font-black text-blue-400 bg-slate-900 px-2">Blue (청)</span>
                            <span className="absolute left-6 font-black text-emerald-400 bg-slate-900 py-1">Green (녹)</span>
                            <span className="absolute right-6 font-black text-red-400 bg-slate-900 py-1">Red (적)</span>
                            <div className="z-10 text-center flex flex-col items-center">
                                <div className="w-16 h-16 bg-white rounded-full mix-blend-screen shadow-[0_0_30px_rgba(255,255,255,0.5)] mb-4"></div>
                                <span className="bg-white/10 text-white px-4 py-2 rounded-lg font-black backdrop-blur-sm border border-white/20">단색 원색 좌표 매핑</span>
                                <p className="text-slate-400 text-xs mt-2 font-bold">각 안료의 명도와 채도 위치를 확인하는 스페이스입니다.</p>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 6 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-red-100 mt-8">
                        <div className="border-b-4 border-red-500 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Sun className="text-red-500" size={32}/> 황색 / 적색 계열도
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 shadow-sm">
                                <h3 className="text-lg font-black text-yellow-700 mb-4 border-b border-yellow-200 pb-2 flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-yellow-400 shadow-sm"></div> Yellow (황색) 방향성</h3>
                                <ul className="text-sm font-bold text-slate-700 space-y-3">
                                    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-yellow-100"><span className="text-yellow-500 font-black text-base">WT 326</span><span>그리니쉬 옐로우 (차가운 황색)</span></li>
                                    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-yellow-100"><span className="text-yellow-600 font-black text-base">WT 324</span><span>레디쉬 옐로우 (따뜻한 금빛)</span></li>
                                    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-yellow-100"><span className="text-yellow-800 font-black text-base">WT 328</span><span>오커 (황토색, 탁색 섀도우)</span></li>
                                </ul>
                            </div>
                            <div className="bg-red-50 p-6 rounded-xl border border-red-200 shadow-sm">
                                <h3 className="text-lg font-black text-red-700 mb-4 border-b border-red-200 pb-2 flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-red-500 shadow-sm"></div> Red (적색) 방향성</h3>
                                <ul className="text-sm font-bold text-slate-700 space-y-3">
                                    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-red-100"><span className="text-red-500 font-black text-base">WT 340</span><span>옐로우 마젠타 (따뜻한 주황빛)</span></li>
                                    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-red-100"><span className="text-pink-600 font-black text-base">WT 338</span><span>블루이쉬 마젠타 (차가운 자주빛)</span></li>
                                    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border border-red-100"><span className="text-red-800 font-black text-base">WT 330</span><span>마룬 (적갈색, 묵직한 섀도우)</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 7 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-indigo-100 mt-8">
                        <div className="border-b-4 border-indigo-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Layers className="text-indigo-600" size={32}/> 청색 / 녹색 / 흑색 계열도
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            <div className="bg-blue-50 p-5 rounded-xl border border-blue-200 shadow-sm">
                                <h3 className="font-black text-blue-800 mb-2 text-lg">Blue (청색)</h3>
                                <p className="text-xs text-slate-600 font-bold mb-4">정면/측면 이색 현상 제어가 핵심입니다.</p>
                                <div className="space-y-3 text-xs font-black">
                                    <div className="bg-white p-3 rounded-lg border border-blue-100 flex justify-between shadow-sm"><span className="text-blue-500 text-sm">WT 341</span><span>애저 (맑은 청록)</span></div>
                                    <div className="bg-white p-3 rounded-lg border border-blue-100 flex justify-between shadow-sm"><span className="text-blue-700 text-sm">WT 343</span><span>정직한 블루</span></div>
                                    <div className="bg-white p-3 rounded-lg border border-blue-100 flex justify-between shadow-sm"><span className="text-indigo-600 text-sm">WT 318</span><span>측면 붉은 블루</span></div>
                                </div>
                            </div>
                            <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200 shadow-sm">
                                <h3 className="font-black text-emerald-800 mb-2 text-lg">Green (녹색)</h3>
                                <p className="text-xs text-slate-600 font-bold mb-4">빛의 투과 및 캔디 효과에 주로 쓰입니다.</p>
                                <div className="space-y-3 text-xs font-black">
                                    <div className="bg-white p-3 rounded-lg border border-emerald-100 flex justify-between shadow-sm"><span className="text-emerald-500 text-sm">WT 347</span><span>투명 그린 (100% 투과)</span></div>
                                    <div className="bg-white p-3 rounded-lg border border-emerald-100 flex justify-between shadow-sm"><span className="text-emerald-700 text-sm">WT 349</span><span>반투명 그린 (저농)</span></div>
                                </div>
                            </div>
                            <div className="bg-slate-100 p-5 rounded-xl border border-slate-300 shadow-sm">
                                <h3 className="font-black text-slate-800 mb-2 text-lg">Black (흑색)</h3>
                                <p className="text-xs text-slate-600 font-bold mb-4">은분과 만났을 때 쿨톤/웜톤 결정.</p>
                                <div className="space-y-3 text-xs font-black">
                                    <div className="bg-white p-3 rounded-lg border border-slate-200 flex justify-between shadow-sm"><span className="text-slate-900 text-sm">WT 188</span><span>슈퍼 딥 블랙 (쿨톤)</span></div>
                                    <div className="bg-white p-3 rounded-lg border border-slate-200 flex justify-between shadow-sm"><span className="text-slate-600 text-sm">WT 323</span><span>스페셜 블랙 (웜톤)</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 8 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-slate-200 mt-8">
                        <div className="border-b-4 border-slate-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Target className="text-slate-600" size={32}/> 이펙트 포지셔닝 맵
                            </h2>
                        </div>
                        <div className="bg-slate-900 rounded-xl p-6 shadow-lg border border-slate-700 relative h-80 flex items-center justify-center overflow-hidden">
                            <div className="absolute w-full h-px bg-slate-600/50"></div>
                            <div className="absolute h-full w-px bg-slate-600/50"></div>
                            <span className="absolute top-6 font-black text-slate-300 bg-slate-900 px-2">입자 굵음 (Coarse)</span>
                            <span className="absolute bottom-6 font-black text-slate-300 bg-slate-900 px-2">입자 고움 (Fine)</span>
                            <span className="absolute left-6 font-black text-slate-300 bg-slate-900 py-1">정면 밝음 (Brilliant)</span>
                            <span className="absolute right-6 font-black text-slate-300 bg-slate-900 py-1">측면 밝음 (Flop)</span>
                            <div className="z-10 text-center flex flex-col items-center">
                                <div className="flex gap-2 mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-400 rounded-full border-2 border-white shadow-lg"></div>
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-300 to-blue-300 rounded-full border-2 border-white shadow-lg"></div>
                                </div>
                                <span className="bg-white/10 text-white px-4 py-2 rounded-lg font-black backdrop-blur-sm border border-white/20">은분 / 펄 입자 좌표 매핑</span>
                                <p className="text-slate-400 text-xs mt-2 font-bold">크기와 광채 특성에 따른 이펙트 안료 스페이스</p>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 9 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-slate-300 mt-8">
                        <div className="border-b-4 border-slate-500 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Eye className="text-slate-500" size={32}/> 알루미늄 입자 형상 비교
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-300 shadow-sm flex flex-col items-center text-center">
                                <h3 className="font-black text-slate-800 mb-4 bg-white px-5 py-2 rounded-full shadow-sm border border-slate-200">콘플레이크 (Cornflake)</h3>
                                <div className="w-32 h-20 bg-slate-300 rounded-lg mb-5 flex items-center justify-center border-2 border-dashed border-slate-500 text-xs font-black text-slate-600 shadow-inner">불규칙한 가장자리</div>
                                <p className="text-sm font-bold text-slate-700 break-keep">가장자리가 깨진 형태입니다. 서로 겹쳐지기 쉬워 은폐력이 우수하지만, 빛이 부서지며 난반사가 생겨 정면 광채가 부드럽고 측면이 비교적 밝습니다.</p>
                            </div>
                            <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex flex-col items-center text-center border border-slate-600">
                                <h3 className="font-black text-white mb-4 bg-slate-700 px-5 py-2 rounded-full shadow-sm border border-slate-500">실버달러 (Silver Dollar)</h3>
                                <div className="w-32 h-20 bg-gradient-to-br from-slate-200 to-slate-400 rounded-full mb-5 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] border-2 border-slate-400 text-xs font-black text-slate-800">매끄러운 동전 모양</div>
                                <p className="text-sm font-bold text-slate-300 break-keep">동전처럼 둥글고 납작한 형태입니다. 빛을 한 방향으로 거울처럼 튕겨내어 정면(15도)이 매우 눈부시고 측면(Flop)이 깊게 어두워집니다.</p>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 10 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-pink-100 mt-8">
                        <div className="border-b-4 border-pink-500 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Zap className="text-pink-500" size={32}/> 천연 마이카 vs 시라릭 펄
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200 shadow-sm flex flex-col items-center text-center">
                                <h3 className="font-black text-yellow-800 mb-3 bg-white px-4 py-1.5 rounded-full shadow-sm">천연 마이카 (Natural Mica)</h3>
                                <p className="text-sm font-bold text-slate-700 break-keep">자연 운모석을 쪼개어 만든 진주 펄입니다. 입자의 두께가 불규칙하여 부드럽고 은은한 진줏빛 광택을 냅니다.</p>
                            </div>
                            <div className="bg-pink-50 p-6 rounded-xl border border-pink-200 shadow-sm flex flex-col items-center text-center">
                                <h3 className="font-black text-pink-800 mb-3 bg-white px-4 py-1.5 rounded-full shadow-sm">시라릭 펄 (Xirallic Pearl)</h3>
                                <p className="text-sm font-bold text-slate-700 break-keep">인공 합성 알루미나를 베이스로 하여 두께가 완벽하게 일정합니다. 투명도가 극도로 높고, 다이아몬드처럼 날카로운 반짝임(Sparkle)을 뿜어냅니다.</p>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 11 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-purple-100 mt-8">
                        <div className="border-b-4 border-purple-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Layers className="text-purple-600" size={32}/> PP 분말 펄 (Powder Pearl) 특성
                            </h2>
                        </div>
                        <div className="bg-purple-50 border border-purple-200 p-6 rounded-xl shadow-sm">
                            <p className="text-sm font-bold text-purple-900 mb-4">액상 수지가 전혀 포함되지 않은 100% 가루 형태의 극미세 펄 안료입니다.</p>
                            <ul className="space-y-3 text-sm font-black text-slate-700">
                                <li className="bg-white p-3 rounded-lg border border-purple-100 shadow-sm">PP 201 ~ 205 : 파스텔 톤의 간섭 펄 (카멜레온 효과)</li>
                                <li className="bg-white p-3 rounded-lg border border-purple-100 shadow-sm">PP 304 : 수지가 없는 순수 글라스 플레이크 (다이아몬드 광채)</li>
                                <li className="bg-white p-3 rounded-lg border border-purple-100 shadow-sm">PP 401 ~ 406 : 컬러스트림 (다중 색상 변환 고급 펄)</li>
                            </ul>
                            <div className="mt-5 p-4 bg-red-50 rounded-lg border border-red-200 text-red-700 text-xs font-bold">
                                ⚠️ 주의: 가루 형태이므로 베이스에 직접 투하하면 덩어리집니다. 반드시 블렌딩 수지에 미리 개어서 액상화 한 후 투입해야 합니다.
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 13 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-emerald-100 mt-8">
                        <div className="border-b-4 border-emerald-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Layers className="text-emerald-600" size={32}/> 3코트 (3-Coat) 컬러 특성
                            </h2>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl shadow-sm">
                            <h3 className="font-black text-emerald-800 mb-4 text-lg">하도(Ground) ➔ 중도(Pearl) ➔ 상도(Clear)</h3>
                            <p className="text-sm font-bold text-slate-700 mb-4 break-keep">솔리드 베이스 위에 반투명한 펄 코트를 올려 입체감과 깊이감을 극대화하는 방식입니다. 펄 코트의 도장 횟수(두께)에 따라 최종 색상이 완전히 달라집니다.</p>
                            <div className="flex flex-col gap-2">
                                <div className="bg-white p-3 rounded-lg border border-emerald-100 text-sm font-black text-slate-800 shadow-sm">도장 횟수 증가 ➔ 펄 효과 강해짐 / 베이스 색상 은폐됨 / 명도 변화 발생</div>
                                <div className="bg-red-50 p-3 rounded-lg border border-red-100 text-sm font-black text-red-700 shadow-sm">얼룩(Mottling) 주의: 중도 펄 코트가 젖은 상태로 두껍게 올라가면 은분/펄이 뭉쳐 구름 같은 얼룩이 발생합니다.</div>
                            </div>
                        </div>
                    </div>
                ) : zoomedImage.id === 14 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-cyan-100 mt-8">
                        <div className="border-b-4 border-cyan-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                                <Beaker className="text-cyan-600" size={32}/> 틴티드 크리어 (Tinted Clear)
                            </h2>
                        </div>
                        <div className="bg-cyan-50 border border-cyan-200 p-6 rounded-xl shadow-sm">
                            <p className="text-sm font-bold text-slate-700 mb-4 break-keep">가장 위쪽에 뿌리는 투명한 클리어(투명 페인트)에 아주 적은 양의 '투명 안료(트랜스페어런트)'나 '캔디 안료'를 섞어 뿌리는 초고난도 시스템입니다.</p>
                            <ul className="space-y-3 text-sm font-black text-slate-800">
                                <li className="bg-white p-3 rounded-lg border border-cyan-100 shadow-sm">깊고 풍부한 색감: 돋보기나 셀로판지를 덧댄 것처럼 밑색을 화사하게 증폭시킵니다. (주로 마쓰다 소울레드 46V, 현대/기아 캔디 컬러 등에 적용)</li>
                                <li className="bg-white p-3 rounded-lg border border-cyan-100 shadow-sm text-red-600">수정 불가: 투명한 층 자체가 색을 띠고 있으므로, 먼지가 앉아 사포로 갈아내면 그 부분만 하얗게 색이 빠져버립니다. 블렌딩(보카시) 도장이 불가능에 가깝습니다.</li>
                            </ul>
                        </div>
                    </div>
                ) : zoomedImage.id === 12 ? (
                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-full custom-scrollbar text-left border-4 border-slate-100 mt-8">
                        <div className="border-b-4 border-red-600 pb-2 mb-6 flex justify-between items-end">
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center flex-wrap gap-2">
                                WT386 <span className="text-lg text-slate-500 font-bold bg-slate-100 px-2 py-1 rounded">(측면밝기조정제)</span>의 역할
                            </h2>
                            <div className="text-red-600 font-black italic text-xl sm:text-2xl tracking-tighter shrink-0 ml-4">Permahyd<sup className="text-sm">®</sup> HI-TEC</div>
                        </div>

                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 mb-8 flex flex-col md:flex-row gap-6 items-center">
                            <div className="flex-1">
                                <p className="text-slate-700 font-bold text-base leading-relaxed mb-4">
                                    WT386(측면밝기조정제)는 마치 <span className="text-blue-600 font-black">투명한 구슬</span>과 같아서, 알루미늄 입자에 혼합하면 입자가 불규칙하게 배열되도록 만듭니다.
                                </p>
                                <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-r-lg shadow-sm">
                                    <p className="text-[13px] sm:text-sm text-yellow-800 font-black leading-relaxed">
                                        💡 핵심: 측면밝기조정제를 사용하면 입자의 배열이 불규칙해져,<br/> 
                                        빛 반사 유사각도<span className="text-red-600 bg-red-100 px-1.5 py-0.5 mx-1 rounded">정면(15도)은 어두워지고</span> 
                                        나머지 각도<span className="text-blue-600 bg-blue-100 px-1.5 py-0.5 mx-1 rounded">측면(45도/110도)은 밝아집니다.</span>
                                    </p>
                                </div>
                            </div>
                            <div className="w-full md:w-1/3 flex flex-row md:flex-col gap-3">
                                <div className="bg-white border border-slate-300 rounded p-3 text-center shadow-inner flex-1">
                                    <span className="text-[11px] font-bold text-slate-500 mb-2 block">&lt;사용 안 함&gt;</span>
                                    <div className="h-6 bg-slate-300 w-full rounded flex items-center justify-around px-2">
                                        <div className="w-8 h-1.5 bg-slate-500 rounded-full"></div>
                                        <div className="w-8 h-1.5 bg-slate-500 rounded-full"></div>
                                        <div className="w-8 h-1.5 bg-slate-500 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="bg-white border border-slate-300 rounded p-3 text-center shadow-inner flex-1">
                                    <span className="text-[11px] font-bold text-blue-600 mb-2 block">&lt;사용 함&gt;</span>
                                    <div className="h-12 bg-slate-200 w-full rounded relative overflow-hidden flex items-center justify-center">
                                        <div className="w-6 h-6 bg-blue-300/60 rounded-full absolute left-4 top-1 blur-[1px]"></div>
                                        <div className="w-7 h-7 bg-blue-300/60 rounded-full absolute right-6 bottom-1 blur-[1px]"></div>
                                        <div className="w-8 h-1.5 bg-slate-600 rounded-full rotate-45 absolute top-2 left-6"></div>
                                        <div className="w-8 h-1.5 bg-slate-600 rounded-full -rotate-12 absolute bottom-3 left-14"></div>
                                        <div className="w-8 h-1.5 bg-slate-600 rounded-full rotate-90 absolute top-4 right-10"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h3 className="text-xl font-black text-slate-800 mb-4 flex items-center"><Target className="text-red-600 mr-2" size={20}/> WT386 vs WT352 vs WT322 특성 비교</h3>
                        <div className="overflow-x-auto rounded-xl border border-slate-300 shadow-sm">
                            <table className="w-full text-sm sm:text-base text-center border-collapse min-w-[500px]">
                                <thead>
                                    <tr className="bg-slate-800 text-white">
                                        <th className="p-3 font-black w-24 border-r border-slate-700">조색제</th>
                                        <th className="p-3 font-black w-16 border-r border-slate-700">구분</th>
                                        <th className="p-3 font-black text-blue-300 border-r border-slate-700">15도 (정면)</th>
                                        <th className="p-3 font-black text-yellow-300">45도 & 110도 (측면)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="bg-white border-b border-slate-200">
                                        <td className="border-r border-slate-200 font-black text-slate-900 bg-slate-50" rowSpan={2}>
                                            <div className="flex flex-col items-center">
                                                <span className="text-xl">WT386</span>
                                            </div>
                                        </td>
                                        <td className="border-r border-slate-200 font-bold text-slate-600 p-3">명암</td>
                                        <td className="border-r border-slate-200 font-black text-white bg-slate-700/80 p-3">어두워짐</td>
                                        <td className="font-black text-slate-800 bg-yellow-50 p-3">밝아짐</td>
                                    </tr>
                                    <tr className="bg-white border-b-4 border-slate-300">
                                        <td className="border-r border-slate-200 font-bold text-slate-600 p-3">색상</td>
                                        <td className="border-r border-slate-200 font-bold text-blue-600 p-3">약하게 청색이 짙어짐</td>
                                        <td className="font-bold text-yellow-600 p-3">약하게 황색이 짙어짐</td>
                                    </tr>
                                    <tr className="bg-slate-50 border-b border-slate-200">
                                        <td className="border-r border-slate-200 font-black text-slate-900 bg-slate-100" rowSpan={2}>
                                            <div className="flex flex-col items-center">
                                                <span className="text-xl">WT352</span>
                                            </div>
                                        </td>
                                        <td className="border-r border-slate-200 font-bold text-slate-600 p-3">명암</td>
                                        <td className="border-r border-slate-200 font-black text-white bg-slate-700/80 p-3">어두워짐</td>
                                        <td className="font-black text-slate-800 bg-yellow-50 p-3">밝아짐</td>
                                    </tr>
                                    <tr className="bg-slate-50 border-b-4 border-slate-300">
                                        <td className="border-r border-slate-200 font-bold text-slate-600 p-3">색상</td>
                                        <td className="border-r border-slate-200 font-black text-blue-700 p-3">강하게 청색이 짙어짐</td>
                                        <td className="font-bold text-red-500 p-3">약하게 적색이 짙어짐</td>
                                    </tr>
                                    <tr className="bg-white border-b border-slate-200">
                                        <td className="border-r border-slate-200 font-black text-slate-900 bg-slate-50" rowSpan={2}>
                                            <div className="flex flex-col items-center">
                                                <span className="text-xl">WT322</span>
                                            </div>
                                        </td>
                                        <td className="border-r border-slate-200 font-bold text-slate-600 p-3">명암</td>
                                        <td className="border-r border-slate-200 font-black text-white bg-slate-700/80 p-3">어두워짐</td>
                                        <td className="font-black text-slate-800 bg-yellow-50 p-3">밝아짐</td>
                                    </tr>
                                    <tr className="bg-white">
                                        <td className="border-r border-slate-200 font-bold text-slate-600 p-3">색상</td>
                                        <td className="border-r border-slate-200 font-black text-yellow-600 p-3">강하게 황색이 짙어짐</td>
                                        <td className="font-black text-red-600 p-3">강하게 적색이 짙어짐</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="w-full h-full flex flex-col justify-center relative">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 w-full mb-3 text-center shadow-2xl shrink-0 z-10 hidden sm:block">
                            <h3 className="text-slate-900 font-black text-xl mb-1">{zoomedImage.title}</h3>
                            <p className="text-blue-700 text-xs font-bold">{zoomedImage.desc}</p>
                        </div>
                        {zoomedImage.url ? (
                            <div className="relative w-full h-[65vh] flex flex-col bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
                                <div 
                                    ref={scrollContainerRef}
                                    className={`w-full h-full overflow-auto custom-scrollbar touch-pan-x touch-pan-y relative ${isDragging ? 'cursor-grabbing' : (imgScale > 1 ? 'cursor-grab' : '')}`}
                                    style={{
                                        display: imgScale === 1 ? 'flex' : 'block',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                    onMouseDown={handleMouseDown}
                                    onMouseMove={handleMouseMove}
                                    onMouseUp={handleMouseUp}
                                    onMouseLeave={handleMouseUp}
                                    onTouchStart={handleTouchStart}
                                    onTouchMove={handleTouchMove}
                                    onTouchEnd={handleTouchEnd}
                                >
                                    <img 
                                        draggable={false}
                                        src={zoomedImage.url} 
                                        alt={zoomedImage.title} 
                                        style={{ 
                                            display: 'block',
                                            margin: imgScale === 1 ? '0' : 'auto', 
                                            width: imgScale === 1 ? 'auto' : `${imgScale * 100}%`, 
                                            height: imgScale === 1 ? '100%' : 'auto',
                                            maxWidth: imgScale === 1 ? '100%' : 'none',
                                            maxHeight: imgScale === 1 ? '100%' : 'none',
                                            objectFit: 'contain',
                                            transition: pinchDist > 0 ? 'none' : 'width 0.1s ease-out' 
                                        }}
                                    />
                                </div>
                                
                                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-md rounded-full px-5 py-2 flex items-center gap-6 z-[4020] shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-slate-600">
                                    <button onClick={(e) => { e.stopPropagation(); setImgScale(s => Math.max(1, s - 0.2)); }} className="text-white hover:text-blue-400 font-black text-2xl leading-none w-8 h-8 flex items-center justify-center">-</button>
                                    <div className="flex flex-col items-center">
                                        <span className="text-white text-sm font-black min-w-[45px] text-center tracking-wider">{Math.round(imgScale * 100)}%</span>
                                        <button onClick={(e) => { e.stopPropagation(); setImgScale(1); }} className="text-[10px] text-blue-400 font-bold hover:text-white mt-0.5">RESET</button>
                                    </div>
                                    <button onClick={(e) => { e.stopPropagation(); setImgScale(s => Math.min(5, s + 0.2)); }} className="text-white hover:text-blue-400 font-black text-2xl leading-none w-8 h-8 flex items-center justify-center">+</button>
                                    
                                    {currentImgIndex >= 0 && (
                                        <>
                                            <div className="w-px h-6 bg-slate-600 mx-1"></div>
                                            <div className="text-white font-black text-sm whitespace-nowrap min-w-[50px] text-center tracking-widest text-emerald-400">
                                                {!isMobile && currentImgIndex < ALL_GUIDE_IMAGES.length - 1 && zoomedImage.id !== 12 
                                                  ? `${currentImgIndex + 1}-${currentImgIndex + 2} / ${ALL_GUIDE_IMAGES.length}` 
                                                  : `${currentImgIndex + 1} / ${ALL_GUIDE_IMAGES.length}`}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="w-full h-[65vh] flex flex-col items-center justify-center bg-slate-800/80 rounded-3xl shadow-2xl border border-slate-700">
                                <Camera size={56} className="text-slate-500 mb-4" />
                                <p className="text-slate-300 font-black text-lg mb-1">상세 이미지가 준비 중입니다.</p>
                                <p className="text-slate-500 text-sm font-bold">추후 원본 데이터가 업데이트될 예정입니다.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
      )}
                     
      {memoModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[2000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[400px] max-w-full shadow-2xl flex flex-col overflow-hidden border border-slate-200">
            <div className="p-4 bg-indigo-600 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Edit3 size={18} /> {memoModal.code || '선택된 안료'} 메모 및 히스토리</h3>
              <button onClick={() => setMemoModal({...memoModal, isOpen: false})} className="hover:text-red-200 transition-colors bg-indigo-700 p-1.5 rounded-full"><X size={16} /></button>
            </div>
            <div className="p-5 flex flex-col gap-4 bg-slate-50">
              <div>
                <label className="text-xs font-black text-indigo-800 mb-1.5 flex items-center gap-1"><Edit3 size={14}/> 조색 커스텀 메모</label>
                <textarea 
                    value={memoModal.text} 
                    onChange={e => setMemoModal({...memoModal, text: e.target.value})} 
                    placeholder="이 안료에 대한 특별한 조색 팁이나 주의사항을 자유롭게 적어두세요." 
                    className="w-full border border-slate-300 p-3 rounded-lg text-sm text-slate-800 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner font-medium" 
                />
              </div>
              {memoModal.history.length > 0 && (
                <div>
                  <label className="text-xs font-black text-slate-500 mb-1.5 flex items-center gap-1"><History size={14}/> 용량(g) 변경 히스토리 기록</label>
                  <div className="flex flex-wrap gap-1.5 bg-white p-3 rounded-lg border border-slate-200 shadow-sm max-h-32 overflow-y-auto">
                    {memoModal.history.map((h, i) => (
                      <span key={i} className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded border border-slate-200">{h}g</span>
                    ))}
                  </div>
                </div>
              )}
              <button 
                  onClick={() => {
                      if(memoModal.isPearl) setPearlToners(prev => prev.map(t => t.id === memoModal.id ? {...t, memo: memoModal.text} : t));
                      else setToners(prev => prev.map(t => t.id === memoModal.id ? {...t, memo: memoModal.text} : t));
                      setMemoModal({...memoModal, isOpen: false});
                  }} 
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-black shadow-md hover:bg-indigo-700 transition-colors flex justify-center items-center gap-2"
              >
                <Save size={18}/> 메모 저장하기
              </button>
            </div>
          </div>
        </div>
      )}

      {isExcelModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[1000] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm animate-in fade-in print:static print:bg-white print:p-0">
          <style>{`
            @media print {
              @page { size: A4 landscape; margin: 8mm; }
              body * { visibility: hidden; }
              .v15-print-area, .v15-print-area * { visibility: visible; }
              .v15-print-area { position: absolute; left: 0; top: 0; width: 100%; }
              .no-print { display: none !important; }
            }
          `}</style>
          <div className="bg-white rounded-2xl w-[860px] max-w-full max-h-[92vh] shadow-2xl flex flex-col overflow-hidden border-2 border-green-600 v15-print-area">
            <div className="p-4 bg-green-700 flex justify-between items-center text-white shrink-0 no-print">
              <div className="flex items-center gap-2">
                <FileSpreadsheet size={18} />
                <h3 className="font-bold text-sm sm:text-base">엑셀 v16 통합 연동 · 단가 자동 취합 · 입고/정산 미리보기</h3>
                <span className="bg-emerald-500/30 border border-emerald-300/40 text-[10px] px-2 py-0.5 rounded-full font-black">20회+ 현장 최적화</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={handleSendSettlementEmail} className="bg-blue-500 hover:bg-blue-400 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1"><Mail size={14}/> 정산 자동메일</button>
                <button onClick={() => window.print()} className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1"><Printer size={14}/> A4 가로 1장 인쇄</button>
                <button onClick={() => setIsExcelModalOpen(false)} className="hover:text-red-200 transition-colors bg-green-800 p-1.5 rounded-full"><X size={16} /></button>
              </div>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto flex-1 bg-slate-50 space-y-4">
              {/* 상단 검색·요약 고정 바 (v15 양식 반영) */}
              <div className="sticky top-0 z-10 bg-white border-2 border-amber-300 rounded-xl p-3 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <Search size={16} className="text-amber-600 shrink-0"/>
                    <input
                      type="text"
                      value={v15SearchQuery}
                      onChange={e => setV15SearchQuery(e.target.value)}
                      placeholder="차량번호 뒤 4자리 통합 검색 (예: 3456)"
                      className="w-full bg-amber-50 border border-amber-300 rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    {(() => {
                      const { jobType, panelCount } = detectJobTypeAndPanels(jobDescription);
                      return (
                        <>
                          <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-slate-700">차량: <b className="text-slate-900">{vehicleNumber || '미입력'}</b></span>
                          <span className="bg-blue-50 px-2.5 py-1 rounded-lg text-blue-700">자동유형: <b>{jobType}</b></span>
                          <span className="bg-emerald-50 px-2.5 py-1 rounded-lg text-emerald-700">자동판수: <b>{panelCount}판</b></span>
                          <span className="bg-pink-50 px-2.5 py-1 rounded-lg text-pink-700">안료: <b>{totalFinalWeight}g</b></span>
                        </>
                      );
                    })()}
                  </div>
                </div>
                {v15SearchQuery.trim() && (
                  <div className="mt-2 pt-2 border-t border-amber-100 text-xs text-slate-700 flex flex-wrap gap-3">
                    <span className="font-bold text-amber-700">🔍 검색 결과 ({v15SearchQuery}):</span>
                    {boardPosts.filter((p: any) => String(p.vehicleNumber || p.code || p.spec || '').includes(v15SearchQuery.trim())).slice(0, 3).map((p: any, i: number) => (
                      <span key={i} className="bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-bold">{p.brand || '시편'} · {p.code} ({p.author || '작업자'})</span>
                    ))}
                    {boardPosts.filter((p: any) => String(p.vehicleNumber || p.code || p.spec || '').includes(v15SearchQuery.trim())).length === 0 && (
                      <span className="text-slate-400">저장된 시편/차량 일치 내역이 없으면 엑셀 v16 통합 검색기(C2)에서 1~12월 전체 조회가 가능합니다.</span>
                    )}
                  </div>
                )}
              </div>

              {/* 초등학생 눈높이 4단계 사용 가이드 */}
              <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                <p className="font-black text-green-900 text-sm mb-2 flex items-center gap-1.5">🎒 초등학생도 바로 따라 하는 4단계 사용 가이드</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="bg-white p-2.5 rounded-lg border border-green-100"><b>1단계 · 차 번호 & 한 일 적기:</b> 차량번호 뒤 4자리와 작업내용(예: <span className="text-green-700 font-bold">앞범퍼 수리, 뒤도어 교환</span>)을 적으면 <b>수리/교환/시편·판수</b>가 자동 계산돼요.</div>
                  <div className="bg-white p-2.5 rounded-lg border border-green-100"><b>2단계 · 배합 맞추고 복사 누르기:</b> 조색 후 아래 초록색 <b>[Step 2. 현재 데이터 엑셀 복사]</b> 버튼을 꾹 누르세요.</div>
                  <div className="bg-white p-2.5 rounded-lg border border-green-100"><b>3단계 · 엑셀에 붙여넣기 (Ctrl+V):</b> <code>차량입고현황_통합관리_2027년_v16.xlsx</code> 빈 줄에 붙여넣으면 금액·합계가 자동으로 딱!</div>
                  <div className="bg-white p-2.5 rounded-lg border border-green-100"><b>4단계 · 차트 확인 & 한 장 인쇄:</b> 월별 추세와 총 판수를 보고 위 <b>[A4 가로 1장 인쇄]</b>로 깔끔하게 출력해요.</div>
                </div>
                <p className="text-[11px] text-green-800 font-bold mt-2">※ 본 시스템은 현장 최적의 적용을 위해 20회 이상 수정·보완을 진행한 버전입니다.</p>
              </div>

              {/* 작업자별 월별 건수 추세 vs 팀 평균 직선 차트 & 총 판수 막대 차트 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-2 flex items-center gap-1.5"><Activity size={14} className="text-blue-600"/> 작업자별 월별 건수 추세 vs 팀 평균 (직선 차트)</h4>
                  <svg viewBox="0 0 300 110" className="w-full h-28 bg-slate-50 rounded-lg border border-slate-100">
                    <line x1="25" y1="90" x2="285" y2="90" stroke="#cbd5e1" strokeWidth="1"/>
                    <line x1="25" y1="50" x2="285" y2="50" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3"/>
                    <polyline fill="none" stroke="#2563eb" strokeWidth="2.5" points="35,72 80,60 125,48 170,55 215,35 260,28"/>
                    {[ [35,72], [80,60], [125,48], [170,55], [215,35], [260,28] ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#2563eb"/>
                    ))}
                    <text x="230" y="45" fontSize="8" fill="#d97706" fontWeight="bold">팀 평균</text>
                    <text x="30" y="102" fontSize="8" fill="#64748b">7월</text>
                    <text x="75" y="102" fontSize="8" fill="#64748b">8월</text>
                    <text x="120" y="102" fontSize="8" fill="#64748b">9월</text>
                    <text x="165" y="102" fontSize="8" fill="#64748b">10월</text>
                    <text x="210" y="102" fontSize="8" fill="#64748b">11월</text>
                    <text x="255" y="102" fontSize="8" fill="#64748b">12월</text>
                  </svg>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-2 flex items-center gap-1.5"><BarChart3 size={14} className="text-emerald-600"/> 작업자별 총 판수 (막대 차트)</h4>
                  <svg viewBox="0 0 300 110" className="w-full h-28 bg-slate-50 rounded-lg border border-slate-100">
                    <line x1="25" y1="90" x2="285" y2="90" stroke="#cbd5e1" strokeWidth="1"/>
                    {[ {x:45, h:48, lbl: authForm?.name || '나'}, {x:110, h:62, lbl: '팀원A'}, {x:175, h:42, lbl: '팀원B'}, {x:240, h:55, lbl: '팀평균'} ].map((b, i) => (
                      <g key={i}>
                        <rect x={b.x} y={90 - b.h} width="28" height={b.h} rx="4" fill={i === 0 ? '#0d9488' : i === 3 ? '#f59e0b' : '#94a3b8'}/>
                        <text x={b.x + 14} y="102" fontSize="8" textAnchor="middle" fill="#475569" fontWeight="bold">{b.lbl}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              {/* v16 거래처 단가표 (1L·3L·5L 등 용량별) 자동 취합 계산기 */}
              <div className="bg-white border-2 border-teal-200 rounded-xl p-3.5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-teal-900">💰 거래처 단가표 자동 취합 계산기 (v16 · 용량 비중 반영)</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      1L·3L·5L처럼 통 크기와 가격이 달라도 <b>총 가격 ÷ 총 용량(g)</b> 공식으로 정확한 1g당 평균 단가를 자동 계산합니다. (글라슈리트 기본값 0원)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setV16PriceRows(prev => [...prev, { id: Date.now(), name: `추가 품목 ${prev.length + 1}`, liters: '1', price: '0' }])}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-2.5 py-1.5 rounded-lg text-[11px] font-black shrink-0"
                  >
                    + 용량 추가
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {v16PriceRows.map((row) => (
                    <div key={row.id} className="bg-slate-50 border border-slate-200 rounded-lg p-2 flex flex-col gap-1.5 text-xs">
                      <div className="flex justify-between items-center">
                        <input
                          type="text"
                          value={row.name}
                          onChange={e => setV16PriceRows(prev => prev.map(r => r.id === row.id ? { ...r, name: e.target.value } : r))}
                          className="font-black text-slate-800 bg-transparent border-b border-slate-300 w-28 focus:outline-none text-[11px]"
                        />
                        {v16PriceRows.length > 1 && (
                          <button type="button" onClick={() => setV16PriceRows(prev => prev.filter(r => r.id !== row.id))} className="text-red-400 hover:text-red-600 text-[10px] font-bold">삭제</button>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          step="0.1"
                          value={row.liters}
                          onChange={e => setV16PriceRows(prev => prev.map(r => r.id === row.id ? { ...r, liters: e.target.value } : r))}
                          className="w-16 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold"
                        />
                        <span className="text-slate-500 font-bold">L</span>
                        <input
                          type="number"
                          step="1000"
                          value={row.price}
                          onChange={e => setV16PriceRows(prev => prev.map(r => r.id === row.id ? { ...r, price: e.target.value } : r))}
                          className="flex-1 min-w-0 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold"
                        />
                        <span className="text-slate-500 font-bold">원</span>
                      </div>
                    </div>
                  ))}
                </div>

                {(() => {
                  const totalLiters = v16PriceRows.reduce((acc, r) => acc + (parseFloat(r.liters) || 0), 0);
                  const totalGrams = totalLiters * 1000;
                  const totalPrice = v16PriceRows.reduce((acc, r) => acc + (parseFloat(r.price) || 0), 0);
                  const avgPerGram = totalGrams > 0 ? Math.round((totalPrice / totalGrams) * 10) / 10 : 0;
                  return (
                    <div className="bg-teal-50 border border-teal-200 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="font-bold text-teal-900">
                        📐 총 가격 <b>{totalPrice.toLocaleString()}원</b> ÷ 총 용량 <b>{totalGrams.toLocaleString()}g</b> ({totalLiters}L) = <span className="text-teal-700 text-sm font-black">{avgPerGram}원/g</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                        <span className="bg-white border border-teal-200 px-2 py-0.5 rounded">워터큐: {v16BrandUnitPrices.waterq}원/g</span>
                        <span className="bg-white border border-teal-200 px-2 py-0.5 rounded">스피스헥커: {v16BrandUnitPrices.hitec}원/g</span>
                        <span className="bg-white border border-teal-200 px-2 py-0.5 rounded">글라슈리트: {v16BrandUnitPrices.glasurit}원/g</span>
                        <button
                          type="button"
                          onClick={() => {
                            const key = 'glasurit';
                            setV16BrandUnitPrices(prev => ({ ...prev, [key]: avgPerGram }));
                          }}
                          className="bg-teal-700 hover:bg-teal-800 text-white px-2 py-0.5 rounded font-black"
                        >
                          현재 브랜드({'글라슈리트'})에 단가 적용
                        </button>
                      </div>
                    </div>
                  );
                })()}

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-[11px] text-amber-950 leading-relaxed">
                  <b>💡 초등학생도 이해하는 단가 계산 원리:</b> 1L 통(50,000원)과 5L 통(200,000원)을 그냥 평균 내면 5L 큰 통의 비중이 무시돼요!
                  그래서 <b>(전체 금액 합계 250,000원) ÷ (전체 무게 합계 6,000g)</b>으로 나누면 큰 통·작은 통 비중까지 정확히 반영된 <b>약 41.7원/g</b>이 자동으로 계산됩니다.
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 no-print">
                  <button onClick={handleCopyExcelTemplate} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold text-xs sm:text-sm shadow-sm hover:bg-slate-700 transition-colors">📋 Step 1. 엑셀 기본 양식 복사 (검색기+요약 수식틀)</button>
                  <button onClick={handleDirectExcelCopy} className="flex-1 bg-green-600 text-white py-3 rounded-xl font-black text-xs sm:text-sm shadow-md hover:bg-green-700 transition-colors">🚀 Step 2. 현재 데이터 엑셀 복사 (1행 + 배합 보기 링크)</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isShareModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[1000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[400px] max-w-full shadow-2xl flex flex-col overflow-hidden border border-slate-200">
            <div className="p-4 bg-slate-800 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Share2 size={18} /> 배합 데이터 다이렉트 공유</h3>
              <button onClick={() => setIsShareModalOpen(false)} className="hover:text-red-200 transition-colors bg-slate-700 p-1.5 rounded-full"><X size={16} /></button>
            </div>
            <div className="p-6 flex flex-col gap-3 bg-slate-50">
                <button onClick={handleCopyAllText} className="w-full bg-slate-800 text-white py-4 rounded-xl font-black shadow-lg hover:bg-slate-700 transition-all flex items-center justify-center gap-2 text-base mb-2 border-2 border-slate-600"><Copy size={20}/> 전체 텍스트 직접 복사하기</button>
                <button onClick={handleShareKakao} className="w-full bg-[#FEE500] text-slate-900 py-3.5 rounded-xl font-black shadow-sm hover:bg-[#E5C100] transition-colors flex items-center justify-center gap-2"><MessageSquare size={18}/> 카카오톡 바로 전송하기</button>
                <button onClick={handleShareSMS} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-black shadow-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"><Send size={18}/> 문자(SMS) 앱 다이렉트 열기</button>
                
                <div className="flex gap-3 mt-1">
                    <button onClick={handleShareNaverMail} className="flex-1 bg-[#03C75A] hover:bg-[#02b350] text-white py-3.5 rounded-xl font-black shadow-md transition-colors flex items-center justify-center gap-1.5">
                        <Mail size={16}/> 네이버 메일
                    </button>
                    <button onClick={handleShareGoogleMail} className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 py-3.5 rounded-xl font-black shadow-sm transition-colors flex items-center justify-center gap-1.5">
                        <Mail size={16} className="text-red-500"/> 구글 메일
                    </button>
                </div>
            </div>
          </div>
        </div>
      )}

      {isAdminMode && isAdminModalOpen && (
        <div className="fixed inset-0 bg-slate-950/85 z-[3500] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[900px] max-w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border-2 border-amber-500">
            <div className="p-4 bg-slate-900 flex justify-between items-center text-white shrink-0">
              <div className="flex items-center gap-2">
                <Shield size={20} className="text-amber-400"/>
                <h3 className="font-black text-sm sm:text-base">관리자 전용 대시보드 (전체 지점 · 실시간 활성 · 접속 로그)</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    localStorage.removeItem('glasurit_is_admin');
                    setIsAdminMode(false);
                    setIsAdminModalOpen(false);
                  }}
                  className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <LogOut size={13}/> 관리자 모드 해제
                </button>
                <button onClick={() => setIsAdminModalOpen(false)} className="bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1 rounded-lg text-xs font-black">[닫기]</button>
              </div>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50 space-y-5">
              {(() => {
                const nonAdminUsers = allRawUsers.filter(u => !u.isAdmin);
                const activeUsers = nonAdminUsers.filter(u => u.isActive);
                const countByDev = (arr: any[]) => ({
                  pc: arr.filter(u => u.device === 'PC').length,
                  mobile: arr.filter(u => u.device === '모바일' || u.device === 'Mobile').length,
                  pad: arr.filter(u => u.device === '패드').length,
                });
                const actDev = countByDev(activeUsers);
                const totDev = countByDev(nonAdminUsers);
                const branchMap = new Map<string, { total: number; active: number; users: any[] }>();
                nonAdminUsers.forEach(u => {
                  const b = u.branch || '미지정';
                  const cur = branchMap.get(b) || { total: 0, active: 0, users: [] };
                  cur.total += 1;
                  if (u.isActive) cur.active += 1;
                  cur.users.push(u);
                  branchMap.set(b, cur);
                });
                return (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <div className="text-xs font-bold text-emerald-700">🟢 실시간 실제 사용 중 (Active)</div>
                        <div className="text-2xl font-black text-emerald-900 mt-1">{activeUsers.length}명</div>
                        <div className="text-xs font-bold text-emerald-700 mt-1">PC {actDev.pc} · 모바일 {actDev.mobile} · 패드 {actDev.pad}</div>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <div className="text-xs font-bold text-blue-700">📊 누적 등록 인원 (전체)</div>
                        <div className="text-2xl font-black text-blue-900 mt-1">{nonAdminUsers.length}명</div>
                        <div className="text-xs font-bold text-blue-700 mt-1">PC {totDev.pc} · 모바일 {totDev.mobile} · 패드 {totDev.pad}</div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-4">
                      <h4 className="text-xs font-black text-slate-800 mb-3">🏢 전체 지점별 팀 방 현황 ({branchMap.size}개 지점)</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                        {Array.from(branchMap.entries()).map(([bName, info]) => (
                          <div key={bName} className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                            <div className="font-black text-xs text-slate-800 truncate">{bName}</div>
                            <div className="text-[11px] font-bold text-emerald-600 mt-1">실시간 {info.active}명 / 누적 {info.total}명</div>
                          </div>
                        ))}
                        {branchMap.size === 0 && <div className="text-xs text-slate-400 col-span-full">등록된 지점 데이터가 없습니다.</div>}
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-4 overflow-x-auto">
                      <h4 className="text-xs font-black text-slate-800 mb-3">📋 작업자별 누적 접속 로그 & 최근 접속 시간</h4>
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                            <th className="p-2">상태</th>
                            <th className="p-2">지점</th>
                            <th className="p-2">작업자</th>
                            <th className="p-2">주 사용 페인트</th>
                            <th className="p-2">기기</th>
                            <th className="p-2">누적 접속</th>
                            <th className="p-2">최근 접속 시간</th>
                          </tr>
                        </thead>
                        <tbody>
                          {nonAdminUsers.map((u, idx) => (
                            <tr key={u.id || idx} className="border-b border-slate-100 hover:bg-slate-50">
                              <td className="p-2 font-black">{u.isActive ? '🟢 사용중' : '⚪ 대기'}</td>
                              <td className="p-2 font-bold">{u.branch}</td>
                              <td className="p-2 font-black text-slate-900">{u.name}</td>
                              <td className="p-2 text-slate-600">{u.mainPaint}</td>
                              <td className="p-2">{u.device}</td>
                              <td className="p-2 font-black text-blue-700">{u.loginCount}회</td>
                              <td className="p-2 text-slate-500">{u.lastLoginKor}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {isProcessOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[3000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[720px] max-w-full shadow-2xl flex flex-col overflow-hidden border border-slate-200 max-h-[88vh]">
            <div className="p-4 bg-slate-800 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold flex items-center gap-2"><Code size={18} /> Water-Q · Spies Hecker · Glasurit Pro 제작 과정 및 패치 내역</h3>
              <button onClick={() => setIsProcessOpen(false)} className="hover:text-red-200 transition-colors bg-slate-700 p-1.5 rounded-full"><X size={16} /></button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar space-y-4 bg-slate-50">
              <div className="bg-red-50 p-4 rounded-xl border border-red-200 shadow-sm mb-4">
                <h4 className="font-black text-red-700 text-sm mb-2">⚠️ 시스템 제작 배경 및 면책 고지</h4>
                <p className="text-xs text-red-800 leading-relaxed font-bold break-keep">
                  본 웹 어플리케이션(Pro)은 <strong>현장 도장 작업자들의 조색(Color Matching) 편의성과 데이터 관리에 도움을 주기 위한 순수 목적</strong>으로 개발되었습니다. (현장 최적의 적용을 위해 20회 이상 수정·보완을 진행한 버전입니다.)<br/><br/>
                  안료 특성 및 배합 데이터는 현장 실무와 제조사 가이드를 기반으로 작성되었으나, 실제 적용 시 환경에 따라 차이가 발생할 수 있습니다. <span className="underline">작업 전 반드시 공식 홈페이지 또는 기술지원팀에 문의하여 재확인</span>하시기 바라며, 본 시스템의 정보를 맹목적으로 활용하여 발생한 어떠한 결과 및 피해에 대해서도 <strong>개발자는 법적인 책임을 지지 않음</strong>을 명시합니다.
                </p>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-2.5">
                  <h4 className="text-emerald-400 font-black text-sm">시스템 패치 업데이트 히스토리</h4>
                  <span className="bg-slate-800 text-slate-200 px-2.5 py-1 rounded font-mono text-[11px] font-bold border border-slate-600">
                    {LAST_PATCH_DATE}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {PATCH_HISTORY.map((p, idx) => (
                    <div key={idx} className="bg-slate-800/90 border border-slate-700 rounded-lg p-3">
                      <div className="font-bold text-emerald-300 text-xs sm:text-[13px] mb-1">
                        [{p.version}] {p.date} - {p.title}
                      </div>
                      <div className="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap break-keep">
                        {p.details}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

{isSnapshotModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 z-[1000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#1e293b] rounded-2xl w-[800px] max-w-full h-[85vh] shadow-2xl flex flex-col overflow-hidden border border-slate-700">
            <div className="p-4 flex justify-between items-center border-b border-slate-700/50 bg-slate-900 shrink-0">
              <h3 className="text-white font-bold flex items-center gap-2"><History size={18} className="text-blue-400" /> 현재 페이지 데이터 수정 내역 보기</h3>
              <button onClick={() => setIsSnapshotModalOpen(false)} className="text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-full transition-colors"><X size={16} /></button>
            </div>
                <div className={`w-full md:w-1/3 border-b md:border-b-0 md:border-r border-slate-700/50 overflow-y-auto bg-slate-900/50 flex-col custom-scrollbar ${selectedSnapshot ? 'hidden md:flex' : 'flex'}`}>
                    {snapshots.length === 0 ? ( <div className="p-6 text-center text-slate-500 text-sm">확정된 기록이 없습니다.</div> ) : (
                        snapshots.map((snap, idx) => (
                            <button key={snap.id} onClick={() => setSelectedSnapshot(snap)} className={`p-4 text-left border-b border-slate-800 transition-colors flex flex-col gap-1 ${selectedSnapshot?.id === snap.id ? 'bg-indigo-900/40 border-l-4 border-indigo-500' : 'hover:bg-slate-800'}`}>
                                <span className="text-xs text-slate-400 font-bold">{snap.dateStr}</span>
                                <span className="text-white font-black text-sm">{snapshots.length - idx}차 확정 데이터</span>
                                <span className="text-xs text-emerald-400 font-bold flex items-center"><CheckCircle size={12} className="mr-1"/> {snap.timestamp}</span>
                            </button>
                        ))
                    )}
                </div>
                
                <div className={`flex-1 p-6 overflow-y-auto bg-[#0f172a] custom-scrollbar ${selectedSnapshot ? 'block' : 'hidden md:block'}`}>
                    {selectedSnapshot ? (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <button onClick={() => setSelectedSnapshot(null)} className="md:hidden mb-4 bg-slate-800 text-white px-4 py-2 rounded-lg font-bold text-sm w-full flex items-center justify-center gap-2"><ChevronDown className="rotate-90"/> 목록으로 돌아가기</button>
                            
                            <h4 className="text-lg font-black text-white mb-4 flex items-center gap-2 border-b border-slate-700 pb-3"><Search size={20} className="text-yellow-400"/> 데이터 상세 보기 및 복원</h4>
                            <div className="bg-[#1e293b] p-4 rounded-xl border border-slate-700/50 mb-4 flex justify-between items-center"><span className="text-sm text-slate-300 font-bold">최종 혼합 총량</span><span className="text-xl font-black text-yellow-400">{selectedSnapshot.totalFinal}g</span></div>
                            <div className="mb-4">
                                <h5 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1 uppercase"><Layers size={14} className="text-blue-400"/> 베이스 코트 내역</h5>
                                <div className="space-y-2">
                                    {selectedSnapshot.base?.filter((t: any) => t.code).map((t: any, i: number) => (
                                        <div key={i} className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-slate-700/50">
                                            <div className="flex items-center gap-3"><span className="text-white font-bold text-sm">WT {t.code.replace('WT ', '')}</span><span className="text-xs text-slate-500 truncate max-w-[120px]">{TONER_DB[t.code]?.role || ''}</span></div>
                                            <span className="text-blue-400 font-bold">{formatWeight(t.adjustedWeight)}g</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {selectedSnapshot.isThreeCoat && selectedSnapshot.pearl?.filter((t: any) => t.code).length > 0 && (
                                <div className="mb-6">
                                    <h5 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1 uppercase"><Zap size={14} className="text-purple-400"/> 펄 코트 내역</h5>
                                    <div className="space-y-2">
                                        {selectedSnapshot.pearl?.filter((t: any) => t.code).map((t: any, i: number) => (
                                            <div key={i} className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-purple-900/30">
                                                <div className="flex items-center gap-3"><span className="text-white font-bold text-sm">WT {t.code.replace('WT ', '')}</span><span className="text-xs text-slate-500 truncate max-w-[120px]">{TONER_DB[t.code]?.role || ''}</span></div>
                                                <span className="text-purple-400 font-bold">{formatWeight(t.adjustedWeight)}g</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {selectedSnapshot.isCandyCoat && (
                                <div className="mb-6">
                                    <h5 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1 uppercase"><Beaker size={14} className="text-rose-400"/> 캔디 코트 내역</h5>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-rose-900/30">
                                            <div className="flex items-center gap-3"><span className="text-white font-bold text-sm">WT {selectedSnapshot.candyCode?.replace('WT ', '') || '코드없음'}</span><span className="text-xs text-slate-500 truncate max-w-[120px]">캔디 첨가제</span></div>
                                            <span className="text-rose-400 font-bold">{formatWeight(selectedSnapshot.candyAdditive)}g</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-slate-700/50">
                                            <span className="text-white font-bold text-sm">7500 클리어</span><span className="text-slate-400 font-bold">{formatWeight(selectedSnapshot.candyClear)}g</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-slate-700/50">
                                            <span className="text-white font-bold text-sm">7205 경화제</span><span className="text-slate-400 font-bold">{formatWeight(selectedSnapshot.candyHardener)}g</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-slate-700/50">
                                            <span className="text-white font-bold text-sm">신너</span><span className="text-slate-400 font-bold">{formatWeight(selectedSnapshot.candyThinner)}g</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {selectedSnapshot.isClearCoat && (
                                <div className="mb-6">
                                    <h5 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1 uppercase"><Sun size={14} className="text-cyan-400"/> 투명 (Clear) 코트 배합 내역</h5>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-cyan-900/30">
                                            <span className="text-white font-bold text-sm">주제 ({selectedSnapshot.clearCode})</span><span className="text-cyan-400 font-bold">{formatWeight(selectedSnapshot.clearWeight)}g</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-slate-700/50">
                                            <span className="text-white font-bold text-sm">경화제 ({selectedSnapshot.hardenerCode})</span><span className="text-slate-400 font-bold">{formatWeight(selectedSnapshot.hardenerWeight)}g</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-[#1e293b] p-3 rounded-lg border border-slate-700/50">
                                            <span className="text-white font-bold text-sm">신너 ({selectedSnapshot.thinnerCode})</span><span className="text-slate-400 font-bold">{formatWeight(selectedSnapshot.thinnerWeight)}g</span>
                                        </div>
                                    </div>
                                </div>
                            )}
    <button onClick={() => restoreSnapshot(selectedSnapshot)} className="w-full bg-indigo-600 text-white font-black py-4 rounded-xl mt-4 hover:bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all flex justify-center items-center gap-2 text-sm">
        이 상태로 완벽하게 덮어쓰기 (복원)
    </button>

    {/* 🌟 현장 조색 막힘 해결 (구글 스마트 검색) */}
    <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-3">
        <div className="flex items-center gap-2">
            <span className="text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
                🔍 현장 조색 막힘 해결 (구글 스마트 검색)
            </span>
        </div>
        
        <textarea
            id="smartSearchQuery"
            rows={2}
            placeholder="예: [현재 배합 데이터] 측면에서 바이올렛 톤을 줄이고 싶은데 정면 색감은 유지하고 싶어. 어떤 안료를 미세 조정해야 할까?"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 resize-none leading-relaxed"
        />

        <button
            type="button"
            onClick={() => {
                const inputElem = document.getElementById('smartSearchQuery') as HTMLTextAreaElement;
                const userQuery = inputElem?.value.trim() || "자동차 도장 조색 보정 방법 정측면 톤 조절";
                const currentTonersSummary = toners.map(t => `${t.code} ${t.weight}g`).join(', ');
                const finalSearchKeyword = `글라슈리트 조색 [${currentTonersSummary}] ${userQuery}`;
                window.open(`https://www.google.com/search?q=${encodeURIComponent(finalSearchKeyword)}`, '_blank');
            }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-xl transition-colors shadow-md text-xs flex items-center justify-center gap-2"
        >
            <span>📷 현재 배합 데이터 첨부하여 구글에 질문하기</span>
        </button>
    </div>
</div>
) : ( 
                        <div className="flex flex-col items-center justify-center h-full text-slate-500 opacity-50">
                            <History size={64} className="mb-4"/>
                            <p className="font-bold">왼쪽에서 확인하실 수정 내역을 선택해주세요.</p>
                        </div>
                    )}
                  </div>
                </div>
              </div>
            )}
      {isBoardOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[1000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-100 rounded-2xl w-[800px] max-w-full h-[85vh] shadow-2xl flex flex-col overflow-hidden border border-slate-300">
            <div className="p-4 bg-slate-800 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold flex items-center gap-2"><Layers size={18} className="text-emerald-400"/> 브랜드별 실시간 시편 데이터 (Beta)</h3>
              <button onClick={() => setIsBoardOpen(false)} className="hover:text-red-300 transition-colors bg-slate-700 p-1.5 rounded-full"><X size={16} /></button>
            </div>
            
            <div className="p-3 bg-white border-b border-slate-200 flex flex-col sm:flex-row justify-between gap-3 shrink-0">
                <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                    {['전체', ...Array.from(new Set(boardPosts.map(p => p.brand).filter(Boolean)))].map(b => (
                        <button key={b as string} onClick={() => setBoardBrandFilter(b as string)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${boardBrandFilter === b ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-300'}`}>{b as string}</button>
                    ))}
                </div>
                <div className="flex gap-2 flex-1 max-w-md">
                    <div className="relative flex-1">
                        <input type="text" value={boardSearch} onChange={e=>setBoardSearch(e.target.value)} placeholder="브랜드, 컬러코드, 특이사항 동시 검색" className="w-full bg-slate-50 border border-slate-300 text-sm px-3 py-1.5 rounded-lg pl-9 focus:outline-none focus:border-emerald-500 shadow-sm" />
                        <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
                    </div>
                    <button onClick={saveToBoard} className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg font-bold text-xs shadow-md hover:bg-emerald-700 transition-colors shrink-0 whitespace-nowrap flex items-center gap-1"><Plus size={14}/> 현재 배합 등록</button>
                </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar space-y-3 bg-slate-100">
                {boardPosts.filter(p => {
                    const passBrandFilter = boardBrandFilter === '전체' || p.brand === boardBrandFilter;
                    const searchLower = boardSearch.toLowerCase();
                    const pBrand = getPostPaintBrand(p).toLowerCase();
                    const passSearch = pBrand.includes(searchLower) || p.brand.toLowerCase().includes(searchLower) || p.code.toLowerCase().includes(searchLower) || p.spec.toLowerCase().includes(searchLower);
                    return passBrandFilter && passSearch;
                }).map(post => (
                    <div key={post.id} onClick={() => handleOpenPost(post)} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`${getPaintBrandBadgeClass(getPostPaintBrand(post))} text-[10px] px-2 py-0.5 rounded font-black shadow-sm`}>{getPostPaintBrand(post)}</span>
                                <span className="bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded font-bold">{post.brand}</span>
                                <span className="text-lg font-black text-emerald-700 uppercase tracking-wide group-hover:text-emerald-500 transition-colors notranslate" translate="no">{post.code}</span>
                            </div>
                            <div className="flex flex-col items-end gap-1.5 mt-0.5">
                                <span className="text-xs text-slate-400 font-medium flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
{(((post as any).authorDeviceId && (post as any).authorDeviceId === localStorage.getItem('glasurit_device_id')) || 
  (!(post as any).authorDeviceId && authForm?.name && authForm.name !== '현장작업자' && post.author === (authForm.location + ' ' + authForm.name))) && (
    <button onClick={(e) => deleteBoardPost(post.id, e)} className="text-slate-400 hover:text-white hover:bg-red-500 px-2 py-1 rounded transition-colors flex items-center gap-1 font-bold text-[10px]" title="이 시편 삭제">🗑️ 삭제</button>
)}

                            </div>
                        </div>
                        <p className="text-sm text-slate-600 font-bold mb-1 break-keep mt-1">{post.spec}</p>
                        
                        {post.images && post.images.length > 0 && (
                            <div className="mb-2 flex flex-wrap gap-1.5 mt-2">
                                {post.images.map((imgUrl: string, imgIdx: number) => (
                                    <button key={imgIdx} onClick={(e) => { e.stopPropagation(); setPreviewModalImage(imgUrl); }} className="bg-amber-50 border border-amber-300 text-amber-800 hover:bg-amber-100 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors">
                                        <ImageIcon size={14} className="text-amber-600" /> 📷 시편 사진 {imgIdx + 1} 보기
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-1">
                            <span className="text-xs text-slate-500">By. <b>{post.author}</b></span>
                            <div className="flex gap-3 text-xs font-bold text-slate-400">
                                <span className="flex items-center gap-1 group-hover:text-emerald-600 transition-colors"><Eye size={14}/> {post.views}</span>
                                <span className="flex items-center gap-1 hover:text-blue-600 transition-colors"><ThumbsUp size={14}/> {post.likes}</span>
                            </div>
                        </div>
                    </div>
                ))}
                {boardPosts.length === 0 && <div className="text-center py-10 text-slate-500">검색 조건에 맞는 시편 데이터가 없습니다.</div>}
            </div>
          </div>
        </div>
      )}

      {viewingPost && (
        <div className="fixed inset-0 bg-slate-900/90 z-[2000] p-4 flex items-center justify-center animate-in fade-in backdrop-blur-sm">
           <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-300">
                <div className="p-4 bg-emerald-600 flex justify-between items-center text-white shrink-0">
                    <h3 className="font-black flex items-center gap-2"><Layers size={18}/> <span className={`text-[11px] px-2 py-0.5 rounded font-black ${getPaintBrandBadgeClass(getPostPaintBrand(viewingPost))}`}>{getPostPaintBrand(viewingPost)}</span> {viewingPost.brand} - {viewingPost.code}</h3>
                    <button onClick={() => setViewingPost(null)} className="hover:text-red-200 bg-emerald-700 p-1.5 rounded-full transition-colors"><X size={16}/></button>
                </div>
                <div className="flex-1 p-6 overflow-y-auto bg-slate-50 custom-scrollbar">
                    {isEditingPost ? (
                        <div className="flex flex-col gap-3 mb-2 bg-emerald-50 p-4 rounded-xl border border-emerald-200 animate-in fade-in">
                            <h4 className="text-xs font-black text-emerald-700 flex items-center gap-1"><Edit3 size={14}/> 게시물 정보 수정</h4>
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 mb-1 block">브랜드 (차종)</label>
                                <input value={editPostForm.brand} onChange={e => setEditPostForm({...editPostForm, brand: e.target.value})} className="w-full border border-slate-300 p-2 rounded text-sm font-bold text-slate-800 focus:outline-none focus:border-emerald-500" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 mb-1 block">컬러 코드</label>
                                <input value={editPostForm.code} onChange={e => setEditPostForm({...editPostForm, code: e.target.value})} className="w-full border border-slate-300 p-2 rounded text-sm font-bold uppercase text-slate-800 focus:outline-none focus:border-emerald-500 notranslate" translate="no" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 mb-1 block">특이사항 및 스펙</label>
                                <textarea value={editPostForm.spec} onChange={e => setEditPostForm({...editPostForm, spec: e.target.value})} className="w-full border border-slate-300 p-2 rounded text-sm text-slate-800 h-20 resize-none focus:outline-none focus:border-emerald-500 font-medium" />
                            </div>
                            <div className="flex justify-end gap-2 mt-2">
                                <button onClick={() => setIsEditingPost(false)} className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-bold text-xs transition-colors">취소</button>
                                <button onClick={handleSavePostEdit} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs transition-colors flex items-center gap-1"><CheckCircle size={14}/> 저장하기</button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-start border-b border-slate-200 pb-3 relative">
                                <div>
                                   <span className="bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded font-bold mr-2">{viewingPost.brand}</span>
                                   <span className="text-2xl font-black text-emerald-700 uppercase tracking-wide notranslate" translate="no">{viewingPost.code}</span>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                   <span className="text-xs text-slate-500 font-medium">{viewingPost.date}</span>
                                   <button onClick={() => setIsEditingPost(true)} className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-md text-[10px] font-black flex items-center gap-1 transition-colors shadow-sm border border-slate-200"><Edit3 size={12}/> 내용 수정</button>
                                </div>
                            </div>
                            <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg text-sm font-bold text-slate-700 break-keep mt-3">{viewingPost.spec}</div>
                        </>
                    )}

                    {viewingPost.images && viewingPost.images.length > 0 && (
                        <div className="flex flex-col gap-3 mt-4">
                            {viewingPost.images.map((imgUrl: string, imgIdx: number) => (
                                <div key={imgIdx} className="w-full bg-slate-100 rounded-xl overflow-hidden border border-slate-300 shadow-inner flex flex-col">
                                    <div className="flex justify-between items-center bg-slate-800 p-2">
                                        <span className="text-white text-xs font-bold pl-2">📷 첨부된 사진 {imgIdx + 1}</span>
                                        <button onClick={() => handleDeletePostImage(viewingPost.id, imgIdx)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition-colors flex items-center gap-1">
                                            <Trash2 size={12}/> 삭제 (휴지통)
                                        </button>
                                    </div>
                                    <img src={imgUrl} alt={`시편 확대 사진 ${imgIdx + 1}`} className="w-full h-auto object-contain max-h-64 bg-black/5 cursor-pointer" onClick={() => setPreviewModalImage(imgUrl)} />
                                </div>
                            ))}
                        </div>
                    )}

                    {viewingPost.deletedImages && viewingPost.deletedImages.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-300">
                            <h4 className="text-xs font-black text-red-600 mb-2 flex items-center gap-1"><Trash2 size={14}/> 휴지통 (삭제된 사진 - 3일 후 자동 영구 삭제)</h4>
                            <div className="flex flex-col gap-3">
                                {viewingPost.deletedImages.map((delImg: any, idx: number) => {
                                    const daysLeft = 3 - Math.floor((Date.now() - delImg.deletedAt) / (1000 * 60 * 60 * 24));
                                    return (
                                        <div key={idx} className="w-full bg-red-50 rounded-xl overflow-hidden border border-red-200 flex flex-col opacity-75 hover:opacity-100 transition-opacity">
                                           <div className="flex justify-between items-center bg-red-100 p-2 border-b border-red-200">
                                               <span className="text-red-800 text-[11px] font-bold pl-1">⏳ 삭제 대기 중 ({Math.max(1, daysLeft)}일 남음)</span>
                                               <div className="flex gap-2">
                                                   <button onClick={() => handleRestorePostImage(viewingPost.id, idx)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-2 py-1 rounded text-[10px] font-bold transition-colors">복원</button>
                                                   <button onClick={() => handlePermanentDeletePostImage(viewingPost.id, idx)} className="bg-slate-700 hover:bg-slate-800 text-white px-2 py-1 rounded text-[10px] font-bold transition-colors">영구 삭제</button>
                                               </div>
                                           </div>
                                           <img src={delImg.url} className="w-full h-auto object-contain max-h-32 bg-black/5 grayscale" />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="mt-6 flex flex-col gap-4">
                        <div className="flex-1">
                            <h4 className="text-sm font-black text-slate-800 mb-2 flex items-center gap-1"><Sliders size={14} className="text-blue-500"/> 베이스 코트 배합</h4>
                            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                                {viewingPost.baseFormula.map((t:any, i:number) => (<div key={i} className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">{t.code}</span><span className="text-blue-600 font-black text-sm">{t.adjustedWeight}g</span></div>))}
                            </div>
                        </div>
                        {viewingPost.isThreeCoat && (
                            <div className="flex-1">
                                <h4 className="text-sm font-black text-slate-800 mb-2 flex items-center gap-1"><Zap size={14} className="text-purple-500"/> 펄 코트 배합</h4>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                                    {viewingPost.pearlFormula.map((t:any, i:number) => (<div key={i} className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">{t.code}</span><span className="text-purple-600 font-black text-sm">{t.adjustedWeight}g</span></div>))}
                                </div>
                            </div>
                        )}
                        {viewingPost.isCandyCoat && (
                            <div className="flex-1">
                                <h4 className="text-sm font-black text-slate-800 mb-2 flex items-center gap-1"><Beaker size={14} className="text-rose-500"/> 캔디 코트 배합</h4>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">{viewingPost.candyCode || '코드없음'}</span><span className="text-rose-600 font-black text-sm">{viewingPost.candyAdditive}g</span></div>
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">7500 클리어</span><span className="text-slate-600 font-black text-sm">{viewingPost.candyClear}g</span></div>
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">경화제</span><span className="text-slate-600 font-black text-sm">{viewingPost.candyHardener}g</span></div>
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">신너</span><span className="text-slate-600 font-black text-sm">{viewingPost.candyThinner}g</span></div>
                                </div>
                            </div>
                        )}
                        {viewingPost.isClearCoat && (
                            <div className="flex-1">
                                <h4 className="text-sm font-black text-slate-800 mb-2 flex items-center gap-1"><Sun size={14} className="text-cyan-500"/> 투명 (Clear) 코트 배합</h4>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">주제 ({viewingPost.clearCode})</span><span className="text-cyan-600 font-black text-sm">{viewingPost.clearWeight}g</span></div>
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">경화제 ({viewingPost.hardenerCode})</span><span className="text-slate-600 font-black text-sm">{viewingPost.hardenerWeight}g</span></div>
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="font-bold text-slate-700">신너 ({viewingPost.thinnerCode})</span><span className="text-slate-600 font-black text-sm">{viewingPost.thinnerWeight}g</span></div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="mt-8 flex justify-end pt-4 border-t border-slate-200">
<button onClick={(e) => { deleteBoardPost(viewingPost.id, e); setViewingPost(null); }} className="bg-red-50 text-red-600 px-4 py-2.5 rounded-xl font-bold border border-red-200 hover:bg-red-100 flex items-center gap-1.5 transition-colors shadow-sm">🗑️ 삭제하기</button>
                    </div>
                </div>
           </div>
        </div>
      )}

      {isGlossaryModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[3000] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl w-[750px] max-w-full h-[85vh] shadow-2xl flex flex-col overflow-hidden border border-slate-200">
            <div className="p-4 bg-emerald-600 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold flex items-center gap-2"><BookOpen size={18} /> 📖 자동차 도장/조색 쉬운 용어 사전</h3>
              <button onClick={() => setIsGlossaryModalOpen(false)} className="hover:text-red-200 bg-emerald-700 p-1.5 rounded-full transition-colors"><X size={16} /></button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-slate-50 space-y-8">
              
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-sm mb-6 flex flex-col sm:flex-row gap-3 items-center">
                  <div className="flex-1 w-full text-sm">
                      <p className="font-black text-blue-800 mb-1">🔍 사전에 없는 용어가 궁금하신가요?</p>
                      <p className="text-slate-600 text-xs break-keep">아래 검색창에 궁금한 용어를 입력하고 엔터(Enter) 키를 치시면 바로 구글 검색 결과로 이동합니다.</p>
                      <div className="flex mt-2 shadow-sm">
                        <input 
                            id="glossarySearchInput" 
                            lang="ko" 
                            onKeyDown={(e) => { if (e.key === 'Enter') handleGoogleGlossarySearch(); }} 
                            type="text" 
                            placeholder="예: WT 303, 메탈릭 등 입력 후 엔터" 
                            className="flex-1 p-2.5 border border-blue-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm" 
                        />
                        <button onClick={handleGoogleGlossarySearch} className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-r font-black text-sm flex items-center justify-center transition-colors"><Search size={16} className="mr-1.5"/> 검색</button>
                      </div>
                  </div>
              </div>

              <div>
                <h4 className="font-black text-emerald-800 mb-3 border-b-2 border-emerald-200 pb-1 text-lg">1. 페인트의 종류와 성질</h4>
                <ul className="space-y-4 text-sm text-slate-700">
                  <li><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">솔리드 컬러 (Solid Color)</span><br/>반짝이는 가루(은분이나 펄)가 단 1%도 들어가지 않은 '순수한 색상' 그 자체입니다. (비유: 펄 없는 새빨간 소방차, 노란 유치원 버스)</li>
                  <li><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">이펙트 컬러 (Effect Color)</span><br/>바라보는 각도나 햇빛의 양에 따라 색상과 반짝임이 마술처럼 변하는 페인트입니다. 금속 가루(알루미늄)나 진주 가루(펄)가 섞여 있어야만 이펙트 컬러가 됩니다. (비유: 맑은 날에는 은색인데 그늘에 가면 진한 쥐색으로 변하는 승용차)</li>
                  <li><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">알루미늄 / 실버 (Aluminum / Silver)</span><br/>자동차에 금속 특유의 차갑고 반짝이는 느낌을 주기 위해 페인트에 섞는 '실제 금속(은분) 가루'입니다.</li>
                  <li><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">마이카 / 펄 (Mica / Pearl)</span><br/>금속 가루가 아니라, 조개껍데기 안쪽이나 진주처럼 은은하고 영롱한 빛을 내는 가루입니다. 도장면을 고급스럽고 뽀얗게 만들어줍니다.</li>
                  <li><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">금속성 (Metallic / 메탈릭)</span><br/>쇠붙이나 깡통 표면처럼 차갑고 매끄럽게 빛을 반사하는 느낌을 말합니다.</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-black text-blue-800 mb-3 border-b-2 border-blue-200 pb-1 text-lg">2. 반짝임과 빛의 성질</h4>
                <ul className="space-y-4 text-sm text-slate-700">
                  <li><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">브릴리언트 / 광휘형 (Brilliant)</span><br/>일반적인 반짝임을 뛰어넘어, 눈이 부실 정도로 빛을 '쨍'하고 날카롭게 튕겨내는 엄청난 반사력을 뜻합니다. (비유: 일반 은분이 '은박지'라면, 브릴리언트는 '거울 조각'을 잘게 부숴놓은 것처럼 화려하게 반짝입니다.)</li>
                  <li><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">간섭 펄 (Interference Pearl)</span><br/>빛의 굴절을 이용해, 정면에서 볼 때와 옆에서 볼 때 색이 완전히 다르게 변신하는 카멜레온 같은 특수 펄입니다. (비유: 정면에서는 파란색으로 빛나다가, 고개를 돌려 옆에서 보면 빨간색으로 변하는 신비로운 가루입니다.)</li>
                  <li className="bg-blue-50/50 p-2 rounded-lg border border-blue-100"><span className="bg-blue-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">착색 펄 (Tinted / Colored Pearl)</span><br/><span className="font-bold text-blue-900">하얀 진주 가루(마이카) 표면에 산화철 같은 색상을 미리 코팅(착색)해 둔 펄</span>입니다. 단순히 빛만 하얗게 튕겨내는 것이 아니라, 가루 자체가 색깔을 품고 있어서 도장면의 색감을 훨씬 깊고 묵직하고 화려하게 만들어줍니다.</li>
                  <li><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">정면 (15도) vs 측면 (45도/110도, 플롭)</span><br/>자동차 페인트는 빛을 받는 각도에 따라 색이 다릅니다.<br/>- 정면(15도): 차를 햇빛 아래서 똑바로 마주 보았을 때의 밝고 반짝이는 색상.<br/>- 측면(45도/110도): 시선을 비스듬히 돌리거나 그늘진 쪽에서 바라봤을 때 짙어지는 색상(섀도우).</li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-purple-800 mb-3 border-b-2 border-purple-200 pb-1 text-lg">3. 물리적인 역할과 재료</h4>
                <ul className="space-y-4 text-sm text-slate-700">
                  <li><span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">파우더 펄 (Powder Pearl)</span><br/>일반적인 액체(물감) 상태가 아니라, 밀가루처럼 완전히 바싹 마른 100% 가루 형태로 된 펄 안료입니다.</li>
                  <li><span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">바인더 / 믹싱 클리어 (Binder)</span><br/>가루나 입자들이 뭉치지 않고 차체에 고르게 달라붙을 수 있도록 도와주는 '투명한 물감'이자 '접착제' 같은 역할입니다.</li>
                  <li><span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">은폐력 (Hiding Power)</span><br/>페인트를 칠했을 때, 밑바탕에 있던 원래 색이나 흠집을 얼마나 잘 가려주는지(덮어주는지) 나타내는 힘입니다.</li>
                  <li><span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">캔디 / 트랜스페어런트 (Candy / Transparent)</span><br/>은폐력이 전혀 없이, 투명하게 밑바탕을 비춰주는 '셀로판지' 같은 물감입니다. 밑에 칠해둔 반짝이는 은색을 그대로 투과시키면서 색깔만 예쁘게 입혀줍니다.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-rose-800 mb-3 border-b-2 border-rose-200 pb-1 text-lg">4. 안료(조색제) 영문 명칭 쉬운 해석</h4>
                <ul className="space-y-4 text-sm text-slate-700">
                  <li className="bg-rose-50/50 p-2 rounded-lg border border-rose-100"><span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">프리즈마 (Prisma)</span><br/><span className="font-bold text-rose-900">빛을 무지개색으로 나누는 다면체(Prism)에서 따온 이름</span>입니다. 햇빛을 받으면 <b>무지갯빛 오로라 광채</b>를 뿜어내는 최고급 안료입니다.</li>
                  <li className="bg-rose-50/50 p-2 rounded-lg border border-rose-100"><span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">그라나다 (Granada)</span><br/><span className="font-bold text-rose-900">스페인어로 '석류'를 뜻합니다.</span> 잘 익은 석류알처럼 <b>아주 검붉고 깊이감 있는 핏빛/와인빛 붉은색</b>을 의미합니다.</li>
                  <li className="bg-rose-50/50 p-2 rounded-lg border border-rose-100"><span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">애저 (Azure)</span><br/>맑고 화창한 가을 하늘빛이나 투명한 바다를 연상시키는 <b>청량하고 맑은 하늘색(청록빛 파랑)</b>을 의미합니다.</li>
                  <li className="bg-rose-50/50 p-2 rounded-lg border border-rose-100"><span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">오커 (Ochre)</span><br/><span className="font-bold text-rose-900">황토(황토색 흙)를 의미합니다.</span> 무게감 있고 탁한 흙빛이 도는 옐로우나 브라운 섀도우를 만들 때 씁니다.</li>
                  <li className="bg-rose-50/50 p-2 rounded-lg border border-rose-100"><span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">트랜스페어런트 (Transparent)</span><br/><span className="font-bold text-rose-900">셀로판지처럼 맑고 '투명하다'는 뜻</span>입니다. 은폐력이 제로(0)인 안료입니다.</li>
                  <li className="bg-rose-50/50 p-2 rounded-lg border border-rose-100"><span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold mr-2 shadow-sm">러스터 (Luster)</span><br/>은은하고 부드러운 '윤기'나 '광택'을 뜻합니다. <b>비단결처럼 우아하고 부드러운 반짝임</b>을 냅니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">브라이트(Bright) / 브릴리언트(Brilliant)</span><br/>'밝은', '눈부신', '화사한'이라는 뜻입니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">딥 (Deep) / 인텐스 (Intense)</span><br/>'깊은', '강렬한'이라는 뜻입니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">라이트 (Light) / 다크 (Dark)</span><br/>'밝은(연한)'과 '어두운'을 뜻합니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">그리니쉬(Greenish) / 블루이쉬(Bluish) / 레디쉬(Reddish)</span><br/>'~빛이 도는'이라는 뜻입니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">마룬(Maroon) / 옥사이드(Oxide)</span><br/>마룬은 '밤색, 적갈색(버건디)', 옥사이드는 '산화철(녹슨 철)'을 뜻합니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">마젠타(Magenta) / 시안(Cyan)</span><br/>마젠타는 '자주색', 시안은 '청록색'을 의미합니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">트랜스루센트(Translucent)</span><br/>불투명 유리처럼 빛만 살짝 비치는 '반투명(저농)'을 뜻합니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">매직 (Magic) / 컬러스트림 (Colorstream)</span><br/>보는 각도에 따라 여러 번 색이 변하는 카멜레온 특수 안료입니다.</li>
                  <li><span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold mr-2 shadow-sm">코스(Coarse) / 파인(Fine) / 마이크로(Micro)</span><br/>입자의 크기입니다. 코스(굵음) &gt; 파인(고움) &gt; 마이크로(초미세).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {isPearlGuideOpen && (
        <div className="fixed inset-0 bg-slate-900/95 z-[3000] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in overflow-y-auto">
          <div className="bg-slate-100 rounded-2xl w-[900px] max-w-full h-[90vh] shadow-2xl flex flex-col overflow-hidden border border-slate-300 my-8 relative">
            <div className="p-4 bg-slate-900 flex justify-between items-center text-white shrink-0 sticky top-0 z-20">
              <h3 className="font-bold flex items-center gap-2 tracking-wide"><Target size={18} className="text-purple-400"/> PP(분말) 가이드 및 밑색 마스터 클래스</h3>
              <button onClick={() => setIsPearlGuideOpen(false)} className="hover:text-red-300 transition-colors bg-slate-800 p-1.5 rounded-full"><X size={16} /></button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
                <div className="p-6 bg-purple-50 border-b border-purple-200 shrink-0">
                    <h2 className="text-lg font-black text-purple-900 mb-4 flex items-center gap-2"><Beaker size={20} className="text-purple-600"/> 🌬️ PP (Powder Pearl) 가루 안료 특별 취급 가이드</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-purple-200">
                            <h3 className="font-black text-purple-700 text-sm mb-2">PP 304 (분말 다이아몬드)</h3>
                            <p className="text-xs text-slate-600 mb-2 font-bold">수지가 완전히 배제된 100% 건식 분말 글라스 스파클.</p>
                            <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-2 rounded">눈부신 다이아몬드 순수 난반사를 발현합니다. 수지가 없으므로 원액에 다이렉트 투입 시 100% 뭉치고 덩어리지는 얼룩(Clumping) 하자가 발생합니다.</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-purple-200">
                            <h3 className="font-black text-purple-700 text-sm mb-2">PP 305 (분말 컬러스트림)</h3>
                            <p className="text-xs text-slate-600 mb-2 font-bold">포르쉐/마이바흐 전용 초고해상도 카멜레온 가루 펄.</p>
                            <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-2 rounded">탁색률 0%의 예리한 광채를 뿜어내며 바탕색을 1%도 덮지 않고 투과합니다. 입자가 매우 예민하여 파괴를 막기 위해 기계식 교반기를 절대 사용하면 안 됩니다.</p>
                        </div>
                        <div className="bg-red-50 p-4 rounded-xl shadow-sm border border-red-200">
                            <h3 className="font-black text-red-700 text-sm mb-2">⚠️ PP 분말 조색 공통 철칙</h3>
                            <ul className="text-[11px] text-red-800 space-y-2 font-bold list-disc pl-4">
                                <li>가루 형태이므로 베이스 원액에 직접 투하 절대 금지.</li>
                                <li>반드시 <span className="underline">WT 386(에이전트)</span> 또는 블렌드 수지에 선 계량.</li>
                                <li>가루가 뭉치지 않도록 스틱으로 액상화(완벽히 개어서 믹스) 후 투입할 것.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="p-5 bg-white border-b border-slate-200 shrink-0 sticky top-0 z-10 shadow-sm mt-4">
                    <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide snap-x">
                        {(PEARL_LEVELS as any[]).map(lvl => (
                            <button key={lvl.level} onClick={() => setActivePearlLevel(lvl.level)} className={`snap-center shrink-0 px-3 py-2 rounded-lg text-[11px] font-black transition-all flex flex-col items-center gap-1 ${activePearlLevel === lvl.level ? 'bg-slate-800 text-white shadow-md transform scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'}`}>
                                <span>Lv.{lvl.level}</span><span className="opacity-80 font-bold whitespace-nowrap">{lvl.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="p-6 bg-slate-50 flex-1 flex flex-col gap-6">
                    {(PEARL_LEVELS as any[]).filter(lvl => lvl.level === activePearlLevel).map(lvl => (
                        <div key={lvl.level} className="animate-in slide-in-from-right-4 duration-300 flex flex-col">
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-4">{lvl.name} <span className="text-sm font-bold text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full ml-2">Lv.{lvl.level} Size: {lvl.size}</span></h2>
                            {lvl.codes.length > 0 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                                    {lvl.codes.map((code: string) => {
                                        const tInfo = TONER_DB[code]; if(!tInfo) return null;
                                        return (
                                        <div key={code} className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg shadow-inner shrink-0" style={{background: getTonerDetailBackground(code, tInfo.role, 'face')}}></div>
                                            <div className="flex flex-col"><span className="font-black text-slate-800 text-sm">{code}</span><span className="text-[10px] font-bold text-slate-500">{tInfo.role}</span></div>
                                        </div>
                                    )})}
                                </div>
                            )}
                            <div className="grid grid-cols-1 gap-3">
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><h4 className="text-[11px] font-black text-indigo-600 mb-1 flex items-center gap-1"><BookOpen size={14}/> 일반 특성</h4><p className="text-sm font-medium text-slate-700">{lvl.desc}</p></div>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><h4 className="text-[11px] font-black text-blue-600 mb-1 flex items-center gap-1"><Eye size={14}/> 외관 변화</h4><p className="text-sm font-medium text-slate-700 whitespace-pre-line">{lvl.faceFlop}</p></div>
                                <div className="bg-red-50 p-4 rounded-xl border border-red-200 shadow-sm"><h4 className="text-[11px] font-black text-red-600 mb-1 flex items-center gap-1"><AlertTriangle size={14}/> 주의점</h4><p className="text-sm font-medium text-red-800">{lvl.warning}</p></div>
                            </div>
                        </div>
                    ))}
                    
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 shadow-lg mt-8 shrink-0 flex flex-col gap-6">
                        <h4 className="text-lg font-black text-yellow-400 flex items-center gap-2"><BookOpen size={20}/> 🧠 [6부작] 실전 이해하기 : 밑색 분석 및 광학 메커니즘</h4>
                        <div className="space-y-4">
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 border-l-4 border-l-slate-400">
                                <p className="text-sm font-bold text-white mb-2">1부: 무채색 (Black & White) 계열의 밑색 분석</p>
                                <p className="text-xs text-slate-300 leading-relaxed">차가운 푸른빛을 내는 슈퍼 딥 블랙(WT 188)과 따뜻한 황갈색 흙빛을 내는 스페셜 블랙(WT 323)이 은분과 만났을 때의 실무 온도 차이 규명.</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 border-l-4 border-l-blue-400">
                                <p className="text-sm font-bold text-white mb-2">2부: 블루 (Blue) & 바이올렛 (Violet) 계열의 밑색 분석</p>
                                <p className="text-xs text-slate-300 leading-relaxed">측면(Flop)이 붉어지는 브릴리언트 블루(WT 318), 정직한 블루(WT 343), 청록색으로 빠지는 애저 블루(WT 341)의 색상 왜곡 통제.</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 border-l-4 border-l-red-500">
                                <p className="text-sm font-bold text-white mb-2">3부: 레드 (Red) & 마젠타 (Magenta) 계열의 밑색 분석</p>
                                <p className="text-xs text-slate-300 leading-relaxed">차가운 자주빛 블루이쉬 마젠타(WT 338)와 화사한 주황빛 옐로우 마젠타(WT 340)의 쿨톤/웜톤 결정 원리.</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 border-l-4 border-l-yellow-400">
                                <p className="text-sm font-bold text-white mb-2">4부: 옐로우 (Yellow) & 오렌지 (Orange) 계열의 밑색 분석</p>
                                <p className="text-xs text-slate-300 leading-relaxed">따뜻한 금빛 레디쉬 옐로우(WT 324), 차가운 그리니쉬 옐로우(WT 326), 그리고 탁색 마스터 오커(WT 328)의 맑음과 탁함 제어.</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 border-l-4 border-l-emerald-400">
                                <p className="text-sm font-bold text-white mb-2">5부: 그린 (Green) & 투명 (Translucent) 계열의 밑색 분석</p>
                                <p className="text-xs text-slate-300 leading-relaxed">빛을 100% 투과시키는 투명 그린(WT 347)과 반투명 그린(WT 349)의 필터 효과 및 캔디 도장 깊이감 비교.</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 border-l-4 border-l-purple-400">
                                <p className="text-sm font-bold text-white mb-2">6부: 메탈릭과 펄 질감 변화 메커니즘</p>
                                <p className="text-xs text-slate-300 leading-relaxed">입자 간 물리적 간섭 및 얼룩(Mottling) 통제, 무거운 입자를 눕혀주는 이펙트 수지(WT 386, WT 390)의 배향 제어 원리 총망라.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}

      {isConfiguratorOpen && (
        <div className="fixed inset-0 bg-slate-950/98 z-[800] flex flex-col text-white font-sans select-none animate-in fade-in overflow-y-scroll custom-scrollbar">
          <header className="p-4 flex justify-between items-center bg-black/60 border-b border-slate-800 shrink-0 sticky top-0 z-40 backdrop-blur-md">
            <h2 className="text-base font-black tracking-widest text-slate-300 uppercase flex items-center"><Beaker className="mr-2 text-indigo-500"/> 먼셀 컬러 믹싱 스튜디오 (Munsell Mixing Lab)</h2>
            <button onClick={() => setIsConfiguratorOpen(false)} className="p-2 bg-slate-800 hover:bg-red-600 rounded-full border border-slate-700 transition-colors"><X size={18}/></button>
          </header>
          <main className="flex-1 p-6 md:p-10 flex flex-col items-center relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-slate-950 overflow-x-hidden">
             
             <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-8 items-start">
                 
                 <div className="w-full flex flex-col items-center justify-center h-[460px]">
                     <h3 className="text-lg font-black text-white mb-6 flex items-center bg-slate-900 px-6 py-2 rounded-full border border-slate-700 shadow-lg shrink-0"><Sun className="mr-2 text-yellow-400" size={20}/> 먼셀 20 색상환 (Munsell Wheel)</h3>
                     <div className="relative flex justify-center items-center w-[360px] h-[360px] shrink-0">
                        <svg className="w-full h-full drop-shadow-[0_0_50px_rgba(0,0,0,0.8)]" viewBox="0 0 400 400">
                            <defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" /></marker></defs>
                            {MUNSELL_WHEEL_COLORS.map((color, index) => {
                                const startAngle = index * 18; const endAngle = (index + 1) * 18 - 1; const pathData = describeArc(200, 200, 100, 170, startAngle, endAngle); const isSelected = selectedWheelIndex === index;
                                return ( <path key={index} d={pathData} fill={color.hex} stroke={isSelected ? "#ffffff" : "transparent"} strokeWidth={isSelected ? "3" : "0"} className={`cursor-pointer transition-all duration-300 hover:opacity-80`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleWheelClick(index); }} style={{ transformOrigin: '200px 200px', transform: isSelected ? 'scale(1.05)' : 'scale(1)' }} /> );
                            })}
                            {MUNSELL_WHEEL_COLORS.map((color, index) => {
                                const midAngle = index * 18 + 8.5; const pos = polarToCartesian(200, 200, 185, midAngle); let textRotation = midAngle; if (midAngle > 90 && midAngle < 270) textRotation += 180;
                                return ( <g key={`label_${index}`} transform={`rotate(${textRotation}, ${pos.x}, ${pos.y})`}><text x={pos.x} y={pos.y - 4} fill="#cbd5e1" fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none drop-shadow-md">{color.name}</text><text x={pos.x} y={pos.y + 6} fill="#64748b" fontSize="8" fontWeight="normal" textAnchor="middle" className="pointer-events-none">({color.symbol})</text></g> );
                            })}
                            <circle cx="200" cy="200" r="98" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
                            <text x="200" y="195" fill="#94a3b8" fontSize="14" fontWeight="bold" textAnchor="middle" dominantBaseline="middle" className="tracking-widest">MUNSELL</text>
                            <text x="200" y="215" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle" dominantBaseline="middle">표준 색상환</text>
                            {selectedWheelIndex !== null && MUNSELL_WHEEL_COLORS[selectedWheelIndex] && ( 
                                <line 
                                    x1="200" 
                                    y1="200" 
                                    x2={polarToCartesian(200, 200, 150, ((selectedWheelIndex + 10) % 20) * 18 + 8.5).x} 
                                    y2={polarToCartesian(200, 200, 150, ((selectedWheelIndex + 10) % 20) * 18 + 8.5).y} 
                                    stroke="#ef4444" strokeWidth="3.5" markerEnd="url(#arrowhead)" 
                                    className="drop-shadow-[0_0_12px_rgba(239,68,68,1)] pointer-events-none" 
                                /> 
                            )}
                        </svg>
                     </div>
                 </div>

                 <div className="w-full flex flex-col items-center justify-center h-[460px]">
                    {selectedWheelIndex !== null && MUNSELL_WHEEL_COLORS[selectedWheelIndex] ? (
                        <div className="bg-slate-800 p-6 rounded-3xl border border-blue-500/50 shadow-[0_0_25px_rgba(59,130,246,0.3)] w-full max-w-[420px] h-[420px] flex flex-col justify-center text-center">
                            <h4 className="text-xl font-black text-white mb-6 flex items-center justify-center gap-3 shrink-0"><span className="w-6 h-6 rounded-full shadow-md border border-slate-400" style={{backgroundColor: MUNSELL_WHEEL_COLORS[selectedWheelIndex].hex}}></span>{MUNSELL_WHEEL_COLORS[selectedWheelIndex].name} ({MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol}) 배합 규격</h4>
                            <div className="flex justify-center items-center gap-6 bg-slate-900 py-8 px-4 rounded-xl border border-slate-700 w-full shrink-0 min-h-[140px]">
                                {MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol] ? (
                                    <div className="flex flex-row justify-center items-center gap-6 w-full">
                                        <div className="flex flex-col items-center gap-3"><div className="w-14 h-14 rounded-full border-2 border-slate-500 shadow-inner" style={{backgroundColor: MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].h1}}></div><span className="text-slate-300 font-bold text-sm">{MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].c1}</span><span className="text-white font-black text-3xl">{MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].r1}%</span></div>
                                        {MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].c2 && (
                                            <div className="flex flex-row justify-center items-center gap-6"><span className="text-slate-600 font-black text-2xl">+</span><div className="flex flex-col items-center gap-3"><div className="w-14 h-14 rounded-full border-2 border-slate-500 shadow-inner" style={{backgroundColor: MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].h2}}></div><span className="text-slate-300 font-bold text-sm">{MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].c2}</span><span className="text-white font-black text-3xl">{MIXING_DATA[MUNSELL_WHEEL_COLORS[selectedWheelIndex].symbol].r2}%</span></div></div>
                                        )}
                                    </div>
                                ) : ( <div className="text-red-400 text-sm font-bold w-full text-center">배합 데이터를 불러올 수 없습니다.</div> )}
                            </div>
                            <p className="text-xs text-slate-400 mt-6 font-medium bg-slate-900/50 py-3 rounded-lg shrink-0">* 기술 보고서 기준의 단일 원색 정밀 조색 비율입니다.</p>
                        </div>
                    ) : (
                        <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700 border-dashed w-full max-w-[420px] h-[420px] flex flex-col items-center justify-center gap-4 text-center text-slate-500"><Sun className="text-slate-600 mb-2" size={40} /><p className="text-base font-bold text-slate-400">색상환에서 컬러를 클릭하세요.</p><p className="text-sm">선택된 색상의 원색 조색 배율이<br/>이곳에 표시됩니다.</p></div>
                    )}
                 </div>

                 <div className="w-full flex flex-col items-center justify-center h-[460px]">
                    <div className="bg-[#111111] rounded-3xl p-6 border border-slate-800 shadow-2xl flex flex-col items-center w-full max-w-[420px] h-[420px] justify-center transition-all">
                        <h4 className="text-xl font-black text-white mb-6 tracking-widest flex items-center shrink-0"><BookOpen className="mr-2 text-blue-400" size={20}/>RGB <span className="text-xs text-slate-500 ml-2 font-normal">Additive Color (빛의 혼합)</span></h4>
                        <div className="w-60 h-60 relative shrink-0">
                            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl" style={{ backgroundColor: 'transparent' }}>
                                <circle cx="75" cy="75" r="55" fill="#0000FF" style={{ mixBlendMode: 'screen' }} />
                                <circle cx="125" cy="75" r="55" fill="#FF0000" style={{ mixBlendMode: 'screen' }} />
                                <circle cx="100" cy="120" r="55" fill="#00FF00" style={{ mixBlendMode: 'screen' }} />
                                <g stroke="#ffffff" strokeWidth="1" strokeOpacity="0.5">
                                    <line x1="75" y1="75" x2="30" y2="40" /><line x1="125" y1="75" x2="170" y2="40" /><line x1="100" y1="120" x2="100" y2="175" /><line x1="100" y1="55" x2="100" y2="25" /> <line x1="75" y1="105" x2="30" y2="130" /> <line x1="125" y1="105" x2="170" y2="130" /> <line x1="100" y1="90" x2="150" y2="90" /> 
                                </g>
                                <g fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" className="drop-shadow-md"><text x="25" y="35">Blue</text><text x="175" y="35">Red</text><text x="100" y="185">Green</text><text x="100" y="20" fill="#FF00FF">Magenta</text><text x="25" y="140" fill="#00FFFF">Cyan</text><text x="175" y="140" fill="#FFFF00">Yellow</text><rect x="155" y="82" width="30" height="14" fill="#ffffff" rx="2" /><text x="170" y="93" fill="#000000">White</text></g>
                            </svg>
                        </div>
                    </div>
                 </div>

                 <div className="w-full flex flex-col items-center justify-center h-[460px]">
                    <div className="bg-[#f8f9fa] rounded-3xl p-6 border border-slate-300 shadow-2xl flex flex-col items-center w-full max-w-[420px] h-[420px] justify-center transition-all">
                        <h4 className="text-xl font-black text-slate-900 mb-6 tracking-widest flex items-center shrink-0"><BookOpen className="mr-2 text-pink-500" size={20}/>CMYK <span className="text-xs text-slate-500 ml-2 font-normal">Subtractive Color (물감의 혼합)</span></h4>
                        <div className="w-60 h-60 relative shrink-0">
                            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl" style={{ backgroundColor: 'transparent' }}>
                                <circle cx="75" cy="75" r="55" fill="#00FFFF" style={{ mixBlendMode: 'multiply' }} />
                                <circle cx="125" cy="75" r="55" fill="#FF00FF" style={{ mixBlendMode: 'multiply' }} />
                                <circle cx="100" cy="120" r="55" fill="#FFFF00" style={{ mixBlendMode: 'multiply' }} />
                                <g stroke="#000000" strokeWidth="1" strokeOpacity="0.5">
                                    <line x1="75" y1="75" x2="30" y2="40" /><line x1="125" y1="75" x2="170" y2="40" /><line x1="100" y1="120" x2="100" y2="175" /><line x1="100" y1="55" x2="100" y2="25" /> <line x1="75" y1="105" x2="30" y2="130" /> <line x1="125" y1="105" x2="170" y2="130" /> <line x1="100" y1="90" x2="150" y2="90" /> 
                                </g>
                                <g fill="#000000" fontSize="10" fontWeight="bold" textAnchor="middle"><text x="25" y="35">Cyan</text><text x="175" y="35">Magenta</text><text x="100" y="185">Yellow</text><text x="100" y="20" fill="#0000FF">Blue</text><text x="25" y="140" fill="#008000">Green</text><text x="175" y="140" fill="#FF0000">Red</text><rect x="155" y="82" width="30" height="14" fill="#000000" rx="2" /><text x="170" y="93" fill="#ffffff">Black</text></g>
                            </svg>
                        </div>
                    </div>
                 </div>

                 <div className="w-full lg:col-span-2 flex flex-col items-center justify-center bg-slate-900/40 rounded-3xl border border-slate-800 shadow-xl p-6 md:p-10 mb-8">
                    <h3 className="text-xl md:text-2xl font-black text-white mb-8 flex items-center bg-indigo-600 px-8 py-3 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.5)]"><Beaker className="mr-3 text-white" size={24}/> AI 가상 조색 시뮬레이터 (물감 혼합 방울 떨어뜨리기)</h3>
                    
                    {(() => {
                        const simColor = getSimulatedColor(paletteDrops);
                        return (
                            <div className="flex flex-col lg:flex-row gap-8 w-full max-w-5xl">
                                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {['red', 'blue', 'yellow', 'green', 'white', 'black'].map(color => (
                                        <div key={color} className="bg-slate-800 rounded-xl p-4 flex flex-col items-center gap-3 border border-slate-700 shadow-inner">
                                            <div className="w-12 h-12 rounded-full border-2 border-slate-400 shadow-md" style={{backgroundColor: color}}></div>
                                            <span className="text-slate-300 font-bold text-sm uppercase">{color}</span>
                                            <div className="flex items-center gap-3 bg-slate-900 rounded-lg p-1 border border-slate-700">
                                                <button onClick={() => setPaletteDrops(p => ({...p, [color]: Math.max(0, p[color as keyof typeof p] - 1)}))} className="w-8 h-8 flex items-center justify-center text-red-400 hover:bg-slate-800 rounded font-black">-</button>
                                                <span className="text-white font-black w-4 text-center">{paletteDrops[color as keyof typeof paletteDrops]}</span>
                                                <button onClick={() => setPaletteDrops(p => ({...p, [color]: p[color as keyof typeof p] + 1}))} className="w-8 h-8 flex items-center justify-center text-blue-400 hover:bg-slate-800 rounded font-black">+</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex-1 flex flex-col items-center justify-center bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                    <div className="w-40 h-40 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)] border-4 border-slate-500 mb-6 transition-colors duration-500 z-10" style={{backgroundColor: simColor.hex}}></div>
                                    <h4 className="text-2xl font-black text-white mb-2 z-10 drop-shadow-md">{simColor.name}</h4>
                                    <div className="flex gap-4 text-sm font-bold text-slate-400 z-10 bg-slate-900 px-4 py-2 rounded-lg border border-slate-700">
                                        <span>HEX: {simColor.hex.toUpperCase()}</span>
                                        <span>RGB: {simColor.r}, {simColor.g}, {simColor.b}</span>
                                    </div>
                                    <button onClick={() => setPaletteDrops({ red: 0, blue: 0, yellow: 0, green: 0, white: 0, black: 0 })} className="mt-6 z-10 text-xs text-slate-500 hover:text-white border border-slate-600 px-4 py-2 rounded-full transition-colors"><RefreshCw size={14} className="inline mr-1"/> 방울 수 초기화</button>
                                </div>
                            </div>
                        );
                    })()}
                 </div>
             </div>
          </main>
        </div>
      )}

{/* 🚨 실시간 현장 톡방 채팅 UI 모달 🚨 */}
      {isChatOpen && (
        <div className="fixed inset-0 bg-slate-900/80 z-[4000] flex justify-end animate-in fade-in">
          <div className="bg-white w-full sm:w-[400px] h-full shadow-2xl flex flex-col slide-in-from-right-full duration-300">
            <div className="p-4 bg-blue-600 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold flex items-center gap-2"><MessageSquare size={18}/> 현장 실시간 톡방</h3>
              <div className="flex items-center gap-1.5">
                {selectedChatIds.length > 0 && (
                  <button
                    type="button"
                    onClick={async () => {
                      const myDeviceId = localStorage.getItem('glasurit_device_id');
                      const selectedMsgs = chatMessages.filter((m: any) => selectedChatIds.includes(String(m.id)));
                      const hasOthersMsg = selectedMsgs.some((m: any) => {
                        const isMyMsg = (m.senderDeviceId && m.senderDeviceId === myDeviceId) || (authForm?.name && m.sender?.includes(authForm.name));
                        return !isMyMsg;
                      });

                      if (hasOthersMsg) {
                        const pw = prompt(`⛔ [관리자 권한 요청]\n다른 작업자의 글이 포함되어 있습니다.\n선택한 ${selectedChatIds.length}개 메시지를 영구 삭제하려면 관리자 코드를 입력하세요:`);
                        if (pw !== "7777") {
                          if (pw !== null) alert("🚫 관리자 코드가 일치하지 않습니다.");
                          return;
                        }
                      } else {
                        if (!window.confirm(`선택한 ${selectedChatIds.length}개의 내 메시지를 영구 삭제하시겠습니까?`)) return;
                      }

                      try {
                        await Promise.all(selectedChatIds.map((id) => deleteDoc(doc(db, "chat_messages", String(id)))));
                        setChatMessages((prev: any[]) => prev.filter((item: any) => !selectedChatIds.includes(String(item.id))));
                        setSelectedChatIds([]);
                      } catch (err) {
                        console.error("선택 삭제 에러:", err);
                        alert("선택 삭제 중 오류가 발생했습니다.");
                      }
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded-lg transition-colors shadow-sm"
                  >
                    ☑️ 선택삭제({selectedChatIds.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={async () => {
                    const pw = prompt("⛔ [관리자 전체 삭제]\n톡방의 모든 대화 내용을 영구 삭제하려면 관리자 코드를 입력하세요:");
                    if (pw !== "7777") {
                      if (pw !== null) alert("🚫 관리자 코드가 일치하지 않습니다.");
                      return;
                    }
                    if (!window.confirm("정말 톡방의 모든 메시지를 영구 삭제하시겠습니까?")) return;
                    try {
                      const snap = await getDocs(collection(db, "chat_messages"));
                      await Promise.all(snap.docs.map((d) => deleteDoc(doc(db, "chat_messages", d.id))));
                      setChatMessages([]);
                      setSelectedChatIds([]);
                    } catch (err) {
                      console.error("전체 삭제 에러:", err);
                      alert("전체 삭제 중 오류가 발생했습니다.");
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-lg transition-colors"
                >
                  🗑️ 전체삭제
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsChatOpen(false);
                    setSelectedChatIds([]);
                  }}
                  className="hover:bg-blue-700 p-1.5 rounded-full transition-colors"
                >
                  <X size={16}/>
                </button>
              </div>
            </div>

            {selectedChatIds.length > 0 && (
              <div className="bg-amber-50 border-b border-amber-200 px-4 py-1.5 flex justify-between items-center text-xs text-amber-800 font-bold">
                <span>📌 {selectedChatIds.length}개 선택됨 (본인 글 즉시 삭제 / 타인 글 관리자 인증)</span>
                <button type="button" onClick={() => setSelectedChatIds([])} className="underline text-amber-700 hover:text-amber-900">
                  선택 해제
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-3 custom-scrollbar">
              {chatMessages.length === 0 && (
                <div className="flex items-center justify-center h-full text-slate-400 font-bold text-sm text-center">
                  아직 전송된 메시지가 없습니다.<br/>첫 메시지를 남겨보세요!
                </div>
              )}
              {chatMessages.map((msg: any) => {
                const isMe = authForm?.name && msg.sender?.includes(authForm.name);
                const msgIdStr = String(msg.id);
                const isChecked = selectedChatIds.includes(msgIdStr);
                const rawTime = msg.createdAt || msg.timestamp || msg.time || msg.date || (!isNaN(Number(msg.id)) && Number(msg.id) > 1000000000000 ? Number(msg.id) : Date.now());
                const d = new Date(rawTime);
                const timeString =
                  d.getFullYear() + "-" +
                  String(d.getMonth() + 1).padStart(2, "0") + "-" +
                  String(d.getDate()).padStart(2, "0") + " " +
                  String(d.getHours()).padStart(2, "0") + ":" +
                  String(d.getMinutes()).padStart(2, "0") + ":" +
                  String(d.getSeconds()).padStart(2, "0");

                return (
                  <div key={msg.id} className={`flex flex-col max-w-[85%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] text-slate-500 font-bold">{msg.sender} ({msg.role})</span>
                      <span className="text-[9px] text-slate-400 font-medium">{timeString}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          setSelectedChatIds((prev) =>
                            prev.includes(msgIdStr)
                              ? prev.filter((id) => id !== msgIdStr)
                              : [...prev, msgIdStr]
                          );
                        }}
                        className="w-4 h-4 accent-amber-500 cursor-pointer shrink-0"
                        title="선택 삭제용 체크박스"
                      />
                      <div className={`p-3 rounded-xl shadow-sm text-sm font-bold ${isChecked ? 'ring-2 ring-amber-400 ' : ''}${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}`}>
                        {msg.text}
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          const myDeviceId = localStorage.getItem('glasurit_device_id');
                          const isMyMsg = (msg.senderDeviceId && msg.senderDeviceId === myDeviceId) || (authForm?.name && msg.sender?.includes(authForm.name));
                          if (!isMyMsg) {
                            const pw = prompt("⛔ [관리자 권한 요청]\n다른 작업자의 메시지입니다. 영구 삭제하려면 관리자 코드를 입력하세요:");
                            if (pw !== "7777") {
                              if (pw !== null) alert("🚫 관리자 코드가 일치하지 않습니다.");
                              return;
                            }
                          } else {
                            if (!window.confirm("이 메시지를 영구 삭제하시겠습니까?")) return;
                          }
                          try {
                            await deleteDoc(doc(db, "chat_messages", msgIdStr));
                            setChatMessages((prev: any[]) => prev.filter((item: any) => String(item.id) !== msgIdStr));
                            setSelectedChatIds((prev) => prev.filter((id) => id !== msgIdStr));
                          } catch (err) {
                            console.error("메시지 삭제 에러:", err);
                            alert("삭제 중 오류가 발생했습니다.");
                          }
                        }}
                        className="text-slate-400 hover:text-red-500 text-xs px-1 transition-colors"
                        title="개별 즉시 삭제"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <form onSubmit={handleSendChatMessage} className="p-3 bg-white border-t border-slate-200 flex gap-2 shrink-0 pb-[env(safe-area-inset-bottom)]">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="메시지를 입력하세요..."
                className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition-colors shadow-sm"><Send size={18}/></button>
            </form>
          </div>
        </div>
      )}
</div>
  );
}
