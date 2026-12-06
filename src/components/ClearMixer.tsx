import React from 'react';
import { ChevronDown, ChevronUp, Sliders } from 'lucide-react';

interface ClearMixerProps {
  clearCode: string;
  setClearCode: (v: string) => void;
  hardenerCode: string;
  setHardenerCode: (v: string) => void;
  thinnerCode: string;
  setThinnerCode: (v: string) => void;
  clearWeight: string;
  setClearWeight: (v: string) => void;
  hardenerWeight: string;
  setHardenerWeight: (v: string) => void;
  thinnerWeight: string;
  setThinnerWeight: (v: string) => void;
  isClearAutoCalc: boolean;
  setIsClearAutoCalc: (v: boolean) => void;
  clearRatioPreset: string;
  setClearRatioPreset: (v: string) => void;
  isClearManualOpen: boolean;
  setIsClearManualOpen: (v: boolean) => void;
}

export default function ClearMixer({
  clearCode,
  setClearCode,
  hardenerCode,
  setHardenerCode,
  thinnerCode,
  setThinnerCode,
  clearWeight,
  setClearWeight,
  hardenerWeight,
  setHardenerWeight,
  thinnerWeight,
  setThinnerWeight,
  isClearAutoCalc,
  setIsClearAutoCalc,
  clearRatioPreset,
  setClearRatioPreset,
  isClearManualOpen,
  setIsClearManualOpen,
}: ClearMixerProps) {
  const ratioMatch = (clearRatioPreset || '3:1').match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)(?:\+(\d+(?:\.\d+)?)%)?$/);
  const rClear = ratioMatch ? parseFloat(ratioMatch[1]) : 3;
  const rHard = ratioMatch ? parseFloat(ratioMatch[2]) : 1;
  const rThin = ratioMatch && ratioMatch[3] ? parseFloat(ratioMatch[3]) : 0;

  const updateClearMix = (
    nextC: number,
    nextH: number,
    nextT: number,
    weightVal = clearWeight,
    autoMode = isClearAutoCalc
  ) => {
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

  const cwNum = parseFloat(clearWeight) || 0;
  const hwNum = parseFloat(hardenerWeight) || 0;
  const twNum = parseFloat(thinnerWeight) || 0;
  const totalClearNum = cwNum + hwNum + twNum;

  return (
    <div className="pt-4 mt-4 border-t border-cyan-200 space-y-2 pb-2">
      <div className="text-xs font-black text-cyan-700 flex justify-between items-center border-b pb-1">
        <span>▼ 투명 코트 (Clear Coat) 스마트 배합기</span>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-[10px] font-bold text-slate-500">{isClearAutoCalc ? '자동 계산' : '수동 모드'}</span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={isClearAutoCalc}
              onChange={() => {
                const next = !isClearAutoCalc;
                setIsClearAutoCalc(next);
                if (next) updateClearMix(rClear, rHard, rThin, clearWeight, true);
              }}
            />
            <div className={`w-8 h-4 rounded-full transition-colors ${isClearAutoCalc ? 'bg-cyan-500' : 'bg-slate-300'}`}></div>
            <div
              className={`absolute left-0.5 top-0.5 bg-white w-3 h-3 rounded-full transition-transform ${
                isClearAutoCalc ? 'transform translate-x-4' : ''
              }`}
            ></div>
          </div>
        </label>
      </div>

      <div className="bg-cyan-50 rounded-xl overflow-hidden border border-cyan-200 shadow-sm flex flex-col p-2.5 gap-2">
        <div className="flex flex-wrap gap-1.5 items-center">
          <button
            type="button"
            onClick={() => {
              setClearCode('355S');
              setHardenerCode('7205');
              setThinnerCode('-');
              updateClearMix(3, 1, 0, clearWeight, true);
              setIsClearAutoCalc(true);
            }}
            className={`px-2.5 py-1.5 text-[10px] font-black rounded-lg border transition-all ${
              clearCode === '355S' ? 'bg-red-600 text-white border-red-700 shadow-sm' : 'bg-white text-red-700 border-red-200 hover:bg-red-50'
            }`}
          >
            크로맥스 (355S + 경화제 7205, 3:1)
          </button>
          <button
            type="button"
            onClick={() => {
              setClearCode('8055');
              setHardenerCode('3225');
              setThinnerCode('9034');
              updateClearMix(3, 1, 5, clearWeight, true);
              setIsClearAutoCalc(true);
            }}
            className={`px-2.5 py-1.5 text-[10px] font-black rounded-lg border transition-all ${
              clearCode === '8055' ? 'bg-cyan-600 text-white border-cyan-700 shadow-sm' : 'bg-white text-cyan-700 border-cyan-200 hover:bg-cyan-50'
            }`}
          >
            스피스헥커 1번 (8055 + 경화제 3225 + 신너 9034, 3:1+5%)
          </button>
          <button
            type="button"
            onClick={() => {
              setClearCode('8700');
              setHardenerCode('3470');
              setThinnerCode('9070');
              updateClearMix(2, 1, 10, clearWeight, true);
              setIsClearAutoCalc(true);
            }}
            className={`px-2.5 py-1.5 text-[10px] font-black rounded-lg border transition-all ${
              clearCode === '8700' ? 'bg-red-600 text-white border-red-700 shadow-sm' : 'bg-white text-red-700 border-red-200 hover:bg-red-50'
            }`}
          >
            스피스헥커 2번 (8700 + 경화제 3470 + 신너 9070)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsClearManualOpen(!isClearManualOpen)}
          className="w-full bg-white border border-cyan-300 text-cyan-700 py-1.5 rounded-lg text-[11px] font-black flex items-center justify-center hover:bg-cyan-100 transition-colors shadow-sm"
        >
          {isClearManualOpen ? (
            <>
              <ChevronUp size={14} className="mr-1" /> 비율 수동 조정 패널 닫기
            </>
          ) : (
            <>
              <ChevronDown size={14} className="mr-1" /> 상세 비율 수동 조정 (주제/경화제/신너) 열기
            </>
          )}
        </button>

        {isClearManualOpen && (
          <div className="bg-white p-2 rounded border border-cyan-200 flex flex-col gap-2 animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-center text-[10px] font-black text-slate-600">
              <span className="flex items-center gap-1">
                <Sliders size={11} className="text-cyan-600" /> 수동 비율 ( {rClear} : {rHard} : {rThin}% )
              </span>
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr_auto_2fr] gap-1 items-center bg-slate-50 p-1.5 rounded border border-slate-100">
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-bold text-slate-400 mb-0.5">주제 비율</span>
                <select
                  value={rClear}
                  onChange={(e) => updateClearMix(parseFloat(e.target.value), rHard, rThin)}
                  className="bg-white border border-slate-200 rounded text-sm font-black text-cyan-700 text-center w-full focus:outline-none h-6"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <span className="font-bold text-slate-300 mt-3">:</span>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-bold text-slate-400 mb-0.5">경화제 비율</span>
                <select
                  value={rHard}
                  onChange={(e) => updateClearMix(rClear, parseFloat(e.target.value), rThin)}
                  className="bg-white border border-slate-200 rounded text-sm font-black text-slate-700 text-center w-full focus:outline-none h-6"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <span className="font-bold text-slate-300 mt-3">:</span>
              <div className="flex flex-col">
                <div className="flex justify-between items-center mb-0.5">
                  <span className="text-[9px] font-bold text-slate-400">신너(%)</span>
                  <span className="text-[10px] font-black text-emerald-600">{rThin}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="1"
                  value={rThin}
                  onChange={(e) => updateClearMix(rClear, rHard, parseInt(e.target.value, 10) || 0)}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600 my-1.5"
                />
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-1.5 items-center">
          <div className="bg-white p-1.5 rounded border border-slate-200 shadow-inner">
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[9px] font-bold text-slate-400">주제</span>
              <input
                type="text"
                value={clearCode}
                onChange={(e) => setClearCode(e.target.value.toUpperCase())}
                className="text-[10px] font-black text-cyan-700 bg-cyan-50 px-1 rounded w-12 text-center focus:outline-none"
                placeholder="품번"
              />
            </div>
            <div className="flex items-end gap-0.5 border-b border-slate-100 pb-0.5">
              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]*"
                value={clearWeight}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9.]/g, '');
                  setClearWeight(val);
                  updateClearMix(rClear, rHard, rThin, val, isClearAutoCalc);
                }}
                className="w-full text-sm sm:text-base font-black text-slate-800 bg-transparent focus:outline-none"
              />
              <span className="font-bold text-slate-400 text-[9px]">g</span>
            </div>
          </div>
          <div className="bg-white p-1.5 rounded border border-slate-200 shadow-inner">
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[9px] font-bold text-slate-400">경화제</span>
              <input
                type="text"
                value={hardenerCode}
                onChange={(e) => setHardenerCode(e.target.value.toUpperCase())}
                className="text-[10px] font-black text-slate-600 bg-slate-100 px-1 rounded w-12 text-center focus:outline-none"
                placeholder="품번"
              />
            </div>
            <div className="flex items-end gap-0.5 border-b border-slate-100 pb-0.5">
              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]*"
                value={hardenerWeight}
                onChange={(e) => setHardenerWeight(e.target.value.replace(/[^0-9.]/g, ''))}
                readOnly={isClearAutoCalc}
                className={`w-full text-sm sm:text-base font-black ${isClearAutoCalc ? 'text-slate-500' : 'text-slate-800'} bg-transparent focus:outline-none`}
              />
              <span className="font-bold text-slate-400 text-[9px]">g</span>
            </div>
          </div>
          <div className="bg-white p-1.5 rounded border border-slate-200 shadow-inner">
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[9px] font-bold text-slate-400">신너/첨가제</span>
              <input
                type="text"
                value={thinnerCode}
                onChange={(e) => setThinnerCode(e.target.value.toUpperCase())}
                className="text-[10px] font-black text-slate-600 bg-slate-100 px-1 rounded w-12 text-center focus:outline-none"
                placeholder="품번"
              />
            </div>
            <div className="flex items-end gap-0.5 border-b border-slate-100 pb-0.5">
              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]*"
                value={thinnerWeight}
                onChange={(e) => setThinnerWeight(e.target.value.replace(/[^0-9.]/g, ''))}
                readOnly={isClearAutoCalc}
                className={`w-full text-sm sm:text-base font-black ${isClearAutoCalc ? 'text-slate-500' : 'text-slate-800'} bg-transparent focus:outline-none`}
              />
              <span className="font-bold text-slate-400 text-[9px]">g</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 px-3 py-2 rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-white mt-0.5">
          <span className="text-[11px] font-bold text-slate-300">
            배합비 ({rClear}:{rHard}{rThin > 0 ? `+${rThin}%` : ''}) ·{' '}
            <span className="text-cyan-300 font-black">
              [주제 {cwNum.toFixed(1)}g] + [경화제 {hwNum.toFixed(1)}g] + [신너/첨가제 {twNum.toFixed(1)}g]
            </span>
          </span>
          <span className="text-sm font-black text-emerald-400 shrink-0">
            = 총합계({totalClearNum.toFixed(1)}g)
          </span>
        </div>
      </div>
    </div>
  );
}
