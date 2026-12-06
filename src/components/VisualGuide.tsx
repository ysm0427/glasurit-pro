import React from 'react';
import { BookOpen, Maximize, Target } from 'lucide-react';
import ClearGuide from './ClearGuide';

interface VisualGuideProps {
  accentColor: 'red' | 'blue' | 'teal';
  activeGuideTab: 'theory' | 'spectrum' | 'effect' | 'special' | 'clear';
  setActiveGuideTab: (tab: 'theory' | 'spectrum' | 'effect' | 'special' | 'clear') => void;
  guideImages?: Record<string, any[]>;
  setZoomedImage: (item: any) => void;
  setIsConfiguratorOpen: (v: boolean) => void;
  setIsPearlGuideOpen?: (v: boolean) => void;
  showPearlGuideBtn?: boolean;
  customTabLabels?: Record<'theory' | 'spectrum' | 'effect' | 'special' | 'clear', string>;
  customBody?: React.ReactNode;
}

export default function VisualGuide({
  accentColor,
  activeGuideTab,
  setActiveGuideTab,
  guideImages = {},
  setZoomedImage,
  setIsConfiguratorOpen,
  setIsPearlGuideOpen,
  showPearlGuideBtn = true,
  customTabLabels,
  customBody,
}: VisualGuideProps) {
  const theme = {
    red: {
      iconText: 'text-red-600',
      btnBg: 'bg-red-600 hover:bg-red-700',
      tabBorder: 'border-red-200',
      tabActive: 'bg-red-600 text-white',
      tabIdle: 'text-slate-500 hover:text-red-700 hover:bg-red-50',
      cardHover: 'hover:border-red-500',
      badge: 'text-red-600 bg-red-50 border-red-100',
      titleHover: 'group-hover:text-red-700',
      iconHover: 'group-hover:text-red-600',
    },
    blue: {
      iconText: 'text-blue-600',
      btnBg: 'bg-blue-600 hover:bg-blue-700',
      tabBorder: 'border-blue-200',
      tabActive: 'bg-blue-600 text-white',
      tabIdle: 'text-slate-500 hover:text-blue-700 hover:bg-blue-50',
      cardHover: 'hover:border-blue-500',
      badge: 'text-blue-600 bg-blue-50 border-blue-100',
      titleHover: 'group-hover:text-blue-700',
      iconHover: 'group-hover:text-blue-600',
    },
    teal: {
      iconText: 'text-teal-600',
      btnBg: 'bg-teal-600 hover:bg-teal-700',
      tabBorder: 'border-teal-200',
      tabActive: 'bg-teal-600 text-white',
      tabIdle: 'text-slate-500 hover:text-teal-700 hover:bg-teal-50',
      cardHover: 'hover:border-teal-500',
      badge: 'text-teal-600 bg-teal-50 border-teal-100',
      titleHover: 'group-hover:text-teal-700',
      iconHover: 'group-hover:text-teal-600',
    },
  }[accentColor];

  const labels = customTabLabels || {
    theory: '이론/기초',
    spectrum: '컬러 맵',
    effect: '이펙트/펄',
    special: '특수/3코트',
    clear: 'Clear 가이드',
  };

  return (
    <div className="flex-1 bg-white border border-slate-300 rounded-xl shadow-xl overflow-hidden flex flex-col min-h-[500px]">
      <div className="p-3 shrink-0 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-black mb-2 flex justify-between items-center text-slate-800">
          <span className="flex items-center">
            <Target size={14} className={`mr-1 ${theme.iconText}`} /> 📘 마스터 기술자료실 (Visual Guide)
          </span>
          <button
            type="button"
            onClick={() => setIsConfiguratorOpen(true)}
            className={`text-[10px] px-2.5 py-1.5 rounded-lg ${theme.btnBg} text-white font-bold flex items-center transition-colors shadow-sm`}
          >
            <Maximize size={10} className="mr-1" />
            먼셀 믹싱 랩
          </button>
        </h3>

        <div className={`flex border-b ${theme.tabBorder} bg-slate-50`}>
          {(['theory', 'spectrum', 'effect', 'special', 'clear'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveGuideTab(tab)}
              className={`flex-1 py-3 text-[11px] sm:text-[12px] font-black transition-all ${
                activeGuideTab === tab
                  ? `${theme.tabActive} shadow-md transform scale-[1.02] rounded-t-xl z-10`
                  : theme.tabIdle
              }`}
            >
              {labels[tab]}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 flex-1 overflow-y-auto custom-scrollbar bg-slate-50/50 flex flex-col">
        {activeGuideTab === 'clear' ? (
          <div className="flex flex-col flex-1 animate-in fade-in overflow-hidden h-full">
            <ClearGuide />
          </div>
        ) : customBody ? (
          customBody
        ) : (
          <div className="grid grid-cols-2 gap-2 flex-1 overflow-y-auto custom-scrollbar">
            {(guideImages[activeGuideTab] || []).map((item: any) => (
              <div
                key={item.id}
                onClick={() => setZoomedImage(item)}
                className={`bg-white p-2.5 rounded-xl border border-slate-200 ${theme.cardHover} shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border ${theme.badge}`}>
                    PAGE {item.id}
                  </span>
                  <Maximize size={12} className={`text-slate-400 ${theme.iconHover}`} />
                </div>
                <div className={`font-black text-xs text-slate-800 ${theme.titleHover} break-keep`}>{item.title}</div>
                <div className="text-[10px] text-slate-500 font-bold mt-0.5 break-keep">{item.desc}</div>
              </div>
            ))}
          </div>
        )}

        {showPearlGuideBtn && setIsPearlGuideOpen && (
          <div className="flex flex-col sm:flex-row gap-2 mt-auto pt-4 mb-2 pb-2 relative z-20 px-1 shrink-0 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setIsPearlGuideOpen(true)}
              className="flex-1 bg-purple-100 border border-purple-300 text-purple-900 py-3 rounded-xl text-sm font-black flex items-center justify-center hover:bg-purple-200 transition-colors shadow-md cursor-pointer"
            >
              <BookOpen size={16} className="mr-1.5" /> <span className="pointer-events-none">PP(분말) 가이드 열기</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
