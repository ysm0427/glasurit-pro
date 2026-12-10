import React, { useEffect, useState } from 'react';
import { BookOpen, Layers, Palette, Sparkles, Sun, Target, X, AlertTriangle, CheckCircle } from 'lucide-react';

interface ToningGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandTheme?: 'red' | 'blue' | 'teal';
}

export const ToningGuideModal: React.FC<ToningGuideModalProps> = ({
  isOpen,
  onClose,
  brandTheme = 'red',
}) => {
  const [activeTab, setActiveTab] = useState<'basics' | 'flop' | 'field'>('basics');

  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const theme = {
    red: {
      headerBg: 'bg-red-900 border-red-700',
      tabActive: 'bg-red-600 text-white shadow-sm',
      accentText: 'text-red-400',
      badge: 'bg-red-950/70 border-red-700/60 text-red-300',
    },
    blue: {
      headerBg: 'bg-blue-900 border-blue-700',
      tabActive: 'bg-blue-600 text-white shadow-sm',
      accentText: 'text-blue-400',
      badge: 'bg-blue-950/70 border-blue-700/60 text-blue-300',
    },
    teal: {
      headerBg: 'bg-teal-900 border-teal-700',
      tabActive: 'bg-teal-600 text-white shadow-sm',
      accentText: 'text-teal-400',
      badge: 'bg-teal-950/70 border-teal-700/60 text-teal-300',
    },
  }[brandTheme];

  return (
    <div
      className="fixed inset-0 bg-slate-950/85 z-[1100] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#0f172a] rounded-2xl w-[880px] max-w-full max-h-[88vh] shadow-2xl flex flex-col overflow-hidden border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className={`p-4 flex justify-between items-center border-b shrink-0 ${theme.headerBg}`}>
          <h3 className="text-white font-black text-base sm:text-lg flex items-center gap-2">
            <Palette size={20} className={theme.accentText} />
            기초·실전 조색 방법 가이드
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-200 hover:text-white bg-slate-800/70 hover:bg-slate-700 p-1.5 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* 상단 탭 */}
        <div className="p-3 bg-slate-900 border-b border-slate-800 flex gap-2 shrink-0 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('basics')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'basics' ? theme.tabActive : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <BookOpen size={14} /> 1. 기초 원리 (명도·채도·색상)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('flop')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'flop' ? theme.tabActive : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Layers size={14} /> 2. 정면·측면(플롭) 보정
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('field')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'field' ? theme.tabActive : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Target size={14} /> 3. 메탈릭·펄·현장 실전
          </button>
        </div>

        {/* 본문 */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar text-slate-200">
          {activeTab === 'basics' && (
            <div className="space-y-4">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <h4 className="text-sm font-black text-white mb-2 flex items-center gap-2">
                  <Sun size={16} className="text-amber-400" />
                  조색의 3요소: 색상(Hue) · 명도(Value) · 채도(Chroma)
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  현장에서 시편을 비교할 때는 반드시 <strong className="text-white">① 명도(밝기) → ② 색상(방향) → ③ 채도(선명함/탁함)</strong> 순서로 진단해야 시행착오를 줄일 수 있습니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-amber-300">1) 명도 (밝고 어두움)</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li><strong className="text-white">밝게 할 때:</strong> 화이트 또는 입자가 고운 알루미늄(실버) 소량 추가</li>
                    <li><strong className="text-white">어둡게 할 때:</strong> 블랙(특히 투명/제트블랙 구분) 또는 보색 계열 사용</li>
                    <li>주의: 화이트를 과다 투입하면 측면(Flop)이 뿌옇게 뜨고 채도가 급격히 떨어집니다.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-emerald-300">2) 채도 (맑고 탁함)</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li><strong className="text-white">선명하게(고채도):</strong> 투명도 높은 순색 원색(투명 레드/블루/옐로우 등) 보강</li>
                    <li><strong className="text-white">탁하게(저채도):</strong> 보색 안료를 극소량 넣거나 미세한 그레이/블랙 톤 활용</li>
                    <li>주의: 한 번 탁해진 배합은 순색을 많이 넣어도 원래 선명도로 돌아오기 어렵습니다.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-cyan-300">3) 색상 (6색상환 보색 중화)</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li><strong className="text-red-300">레드(적)</strong> ↔ <strong className="text-emerald-300">그린(녹)</strong> 서로 중화</li>
                    <li><strong className="text-yellow-300">옐로우(황)</strong> ↔ <strong className="text-purple-300">바이올렛(보라)</strong> 서로 중화</li>
                    <li><strong className="text-blue-300">블루(청)</strong> ↔ <strong className="text-orange-300">오렌지(주황)</strong> 서로 중화</li>
                  </ul>
                </div>
              </div>

              <div className="bg-amber-950/40 border border-amber-700/50 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-100 leading-relaxed">
                  <strong className="text-amber-300 block mb-1">현장 철칙: 보색 보정은 항상 '탁도 증가'를 동반합니다</strong>
                  예) 붉은 기(Red)를 잡으려고 그린(Green)을 넣으면 붉은 기는 줄지만 전체 명도가 낮아지고 탁해질 수 있습니다. 가능하면 기존 배합에 포함된 동계열 안료의 비율을 먼저 조정하세요.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'flop' && (
            <div className="space-y-4">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <h4 className="text-sm font-black text-white mb-2 flex items-center gap-2">
                  <Layers size={16} className="text-cyan-400" />
                  정면(Face, 0°~15°) vs 측면(Flop, 45°~110°) 플롭 보정 요령
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  자동차 메탈릭/펄 도료는 보는 각도에 따라 밝기와 색감이 달라집니다. <strong className="text-white">정면과 측면의 균형(Flop)</strong>을 맞추는 것이 실전 조색의 핵심입니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-rose-300">CASE A. 정면이 밝고 측면이 어두울 때 (플롭이 강함)</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>입자가 큰 조립 메탈릭을 줄이거나 <strong className="text-white">세립/미세 알루미늄</strong> 비중을 높입니다.</li>
                    <li><strong className="text-white">플롭 컨트롤러(수지/첨가제)</strong>를 소량 추가하면 알루미늄 입자가 누워 측면이 밝아집니다.</li>
                    <li>솔리드 화이트/은폐성 안료를 극소량 보강하면 측면 어두움이 완화됩니다.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-sky-300">CASE B. 정면이 어둡고 측면이 하얗게 뜰 때 (플롭이 약함)</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>투명도가 높은 <strong className="text-white">고투명 틴트(투명 블랙·투명 원색)</strong>를 사용하여 측면 투과를 깊게 만듭니다.</li>
                    <li>조립 메탈릭(굵은 입자) 또는 스파클 입자를 보강해 정면 반사를 살립니다.</li>
                    <li>불투명 화이트/옥사이드 계열 비중이 높다면 줄여야 측면 백탁이 잡힙니다.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-purple-300">CASE C. 정면 색감은 맞는데 측면만 붉거나 보라빛일 때</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>측면에만 작용하는 <strong className="text-white">투명 안료(블루/그린/바이올렛 틴트)</strong>의 과다 여부를 점검하세요.</li>
                    <li>수성 베이스의 경우 건조 상태 및 드롭 코트(안개 도장) 여부에 따라 측면 색상이 크게 변하므로 시편 건조 후 판단합니다.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-emerald-300">CASE D. 정면이 칙칙하고 깊이감이 부족할 때</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>일반 화이트/블랙 대신 <strong className="text-white">제트블랙</strong>과 <strong className="text-white">투명 순색</strong>을 조합해 깊이감을 확보하세요.</li>
                    <li>클리어 코트 도포 전 베이스 상태에서는 본래보다 약간 거칠고 밝아 보일 수 있으니 반드시 <strong className="text-white">클리어 도장 또는 탈지제/전용 테스트</strong> 후 비교하세요.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'field' && (
            <div className="space-y-4">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <h4 className="text-sm font-black text-white mb-2 flex items-center gap-2">
                  <Sparkles size={16} className="text-purple-400" />
                  메탈릭 · 펄(3Coat) · 스프레이 변수 실전 체크리스트
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  배합비가 정확해도 <strong className="text-white">스프레이 공기압, 건 거리, 도막 두께, 드롭 코트</strong>에 따라 색상이 완전히 달라집니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-white">1) 스프레이 조건에 따른 색상 변화</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li><strong className="text-emerald-300">드라이/드롭 코트(건 거리 멀게, 높은 압력):</strong> 입자가 서면서 <strong className="text-white">정면이 밝아지고 측면이 어두워짐</strong></li>
                    <li><strong className="text-amber-300">웨트 코트(가까운 거리, 젖은 도장):</strong> 입자가 눕고 뭉치며 <strong className="text-white">정면이 어두워지고 측면이 밝아짐</strong></li>
                    <li>시편을 칠할 때 실제 차량 도장 시 사용할 건 압력과 거리를 동일하게 유지해야 이색을 막을 수 있습니다.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-black text-white">2) 3Coat 펄(Pearl) 조색 실전</div>
                  <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>펄 코트는 <strong className="text-white">도장 횟수(1회 vs 2회 vs 3회)</strong>에 따라 간섭색과 밝기가 크게 변합니다.</li>
                    <li>시편 제작 시 <strong className="text-white">단계별(1코트/2코트/3코트) 마스킹 시편</strong>을 만들어 차체와 가장 가까운 횟수를 선택하세요.</li>
                    <li>하도(그라운드 코트)의 명도가 맞지 않으면 펄 코트만으로 절대 보정되지 않습니다.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-700/50 rounded-xl p-4 space-y-2">
                <div className="text-xs font-black text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle size={15} /> 현장 미세 보정 4대 수칙
                </div>
                <ol className="text-xs text-emerald-100 space-y-1 leading-relaxed list-decimal pl-4">
                  <li>수정 전 반드시 현재 배합을 <strong className="text-white">데이터 확정</strong>으로 저장해 원복 기준점을 확보합니다.</li>
                  <li>안료 추가는 한 번에 많이 넣지 말고 <strong className="text-white">전체 중량의 0.1%~0.5%(소량 0.1g 단위)</strong>씩 단계적으로 투입합니다.</li>
                  <li>시편은 완전 건조 후 <strong className="text-white">클리어 도장(또는 광택 확인)</strong>을 거쳐 자연광·조색등(D65) 아래에서 정면(15°), 중간(45°), 측면(110°) 3각도로 확인합니다.</li>
                  <li>특정 안료의 현장 편차나 주의사항은 <strong className="text-white">안료별 고정 메모(📌)</strong>에 기록해 다음 작업 시 바로 참고합니다.</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
