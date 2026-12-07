import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Edit3, Plus, Sparkles, Trash2 } from 'lucide-react';

export interface CustomClearPreset {
  id: string;
  name: string;
  hardenerName: string;
  thinnerName: string;
  baseRatio: number;
  hardenerRatio: number;
  thinnerPct: number;
}

interface ClearMixerProps {
  isClearAutoCalc: boolean;
  setIsClearAutoCalc: (v: boolean) => void;
  clearCode: string;
  setClearCode: (v: string) => void;
  clearWeight: string;
  setClearWeight: (v: string) => void;
  hardenerCode: string;
  setHardenerCode: (v: string) => void;
  hardenerWeight: string;
  setHardenerWeight: (v: string) => void;
  thinnerCode: string;
  setThinnerCode: (v: string) => void;
  thinnerWeight: string;
  setThinnerWeight: (v: string) => void;
  clearRatioPreset: string;
  setClearRatioPreset: (v: string) => void;
  isClearManualOpen: boolean;
  setIsClearManualOpen: (v: boolean) => void;
}

const CUSTOM_CLEARS_KEY = 'josek_custom_clears';

export default function ClearMixer({
  isClearAutoCalc,
  setIsClearAutoCalc,
  clearCode,
  setClearCode,
  clearWeight,
  setClearWeight,
  hardenerCode,
  setHardenerCode,
  hardenerWeight,
  setHardenerWeight,
  thinnerCode,
  setThinnerCode,
  thinnerWeight,
  setThinnerWeight,
  clearRatioPreset,
  setClearRatioPreset,
  isClearManualOpen,
  setIsClearManualOpen,
}: ClearMixerProps) {
  const [customClears, setCustomClears] = useState<CustomClearPreset[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_CLEARS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isCustomEditorOpen, setIsCustomEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formHardName, setFormHardName] = useState('전용 경화제');
  const [formThinName, setFormThinName] = useState('전용 신너');
  const [formBaseRatio, setFormBaseRatio] = useState('2');
  const [formHardRatio, setFormHardRatio] = useState('1');
  const [formThinPct, setFormThinPct] = useState('10');

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_CLEARS_KEY, JSON.stringify(customClears));
    } catch {}
  }, [customClears]);


  const updateClearMix = (baseR: number, hardR: number, thinPct: number, newClearW: string, forceAuto = false) => {
    if (!forceAuto && !isClearAutoCalc) return;
    const num = parseFloat(newClearW) || 0;
    if (newClearW === '' || num <= 0) {
      setHardenerWeight('0.0');
      setThinnerWeight('0.0');
      return;
    }
    const hardW = num * (hardR / baseR);
    const thinW = (num + hardW) * (thinPct / 100);
    setHardenerWeight(hardW.toFixed(1));
    setThinnerWeight(thinW.toFixed(1));
    setClearRatioPreset(`${baseR}:${hardR}${thinPct > 0 ? '+' + thinPct + '%' : ''}`);
  };

  const baseNum = parseFloat(clearWeight) || 0;
  const hardNum = parseFloat(hardenerWeight) || 0;
  const thinNum = parseFloat(thinnerWeight) || 0;
  const totalClearNum = baseNum + hardNum + thinNum;

  const handleSaveCustomClear = () => {
    const trimmed = formName.trim();
    if (!trimmed) {
      alert('클리어 브랜드/제품명을 입력해 주세요.');
      return;
    }
    const bR = Math.max(0.1, parseFloat(formBaseRatio) || 2);
    const hR = Math.max(0.1, parseFloat(formHardRatio) || 1);
    const tP = Math.max(0, parseFloat(formThinPct) || 0);

    if (editingId) {
      setCustomClears((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? {
                ...c,
                name: trimmed,
                hardenerName: formHardName.trim() || '전용 경화제',
                thinnerName: formThinName.trim() || '전용 신너',
                baseRatio: bR,
                hardenerRatio: hR,
                thinnerPct: tP,
              }
            : c
        )
      );
      setEditingId(null);
    } else {
      const next: CustomClearPreset = {
        id: 'cc_' + Date.now(),
        name: trimmed,
        hardenerName: formHardName.trim() || '전용 경화제',
        thinnerName: formThinName.trim() || '전용 신너',
        baseRatio: bR,
        hardenerRatio: hR,
        thinnerPct: tP,
      };
      setCustomClears((prev) => [...prev, next]);
    }

    setClearCode(trimmed);
    setHardenerCode(formHardName.trim() || '전용 경화제');
    setThinnerCode(tP > 0 ? formThinName.trim() || '전용 신너' : '-');
    updateClearMix(bR, hR, tP, clearWeight, true);
    setIsClearAutoCalc(true);
    setFormName('');
    setIsCustomEditorOpen(false);
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5 px-1">
        <span className="text-[11px] font-black text-cyan-700 flex items-center gap-1 uppercase tracking-wider">
          <Sparkles size={12} /> 투명 코트 (Clear Coat) 스마트 배합기
        </span>

        <label className="flex items-center gap-1.5 cursor-pointer select-none">
          <span className={`text-[10px] font-bold ${isClearAutoCalc ? 'text-cyan-600' : 'text-slate-400'}`}>
            {isClearAutoCalc ? '⚡ 자동비율 계산 ON' : '✋ 수동 입력 모드'}
          </span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={isClearAutoCalc}
              onChange={(e) => setIsClearAutoCalc(e.target.checked)}
            />
            <div className={`block w-8 h-4 rounded-full transition-colors ${isClearAutoCalc ? 'bg-cyan-500' : 'bg-slate-300'}`}></div>
            <div
              className={`absolute left-0.5 top-0.5 bg-white w-3 h-3 rounded-full transition-transform ${
                isClearAutoCalc ? 'transform translate-x-4' : ''
              }`}
            ></div>
          </div>
        </label>
      </div>

      <div className="bg-cyan-50 rounded-xl overflow-hidden border border-cyan-200 shadow-sm flex flex-col p-2.5 gap-2">
        <div className="flex flex-wrap gap-1.5 items-center justify-between">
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

            {customClears.map((c) => (
              <div key={c.id} className="inline-flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setClearCode(c.name);
                    setHardenerCode(c.hardenerName);
                    setThinnerCode(c.thinnerPct > 0 ? c.thinnerName : '-');
                    updateClearMix(c.baseRatio, c.hardenerRatio, c.thinnerPct, clearWeight, true);
                    setIsClearAutoCalc(true);
                  }}
                  className={`px-2.5 py-1.5 text-[10px] font-black rounded-l-lg border transition-all ${
                    clearCode === c.name
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                      : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'
                  }`}
                >
                  ⭐ {c.name} ({c.baseRatio}:{c.hardenerRatio}
                  {c.thinnerPct > 0 ? `+${c.thinnerPct}%` : ''})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(c.id);
                    setFormName(c.name);
                    setFormHardName(c.hardenerName);
                    setFormThinName(c.thinnerName);
                    setFormBaseRatio(String(c.baseRatio));
                    setFormHardRatio(String(c.hardenerRatio));
                    setFormThinPct(String(c.thinnerPct));
                    setIsCustomEditorOpen(true);
                  }}
                  className="px-1.5 py-1.5 text-[10px] bg-white border border-l-0 border-emerald-300 text-slate-600 hover:bg-amber-50"
                  title="수정"
                >
                  <Edit3 size={11} />
                </button>
                <button
                  type="button"
                  onClick={() => setCustomClears((prev) => prev.filter((item) => item.id !== c.id))}
                  className="px-1.5 py-1.5 text-[10px] bg-white border border-l-0 border-emerald-300 rounded-r-lg text-red-500 hover:bg-red-50"
                  title="삭제"
                >
                  <Trash2 size={11} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormName('');
              setIsCustomEditorOpen((v) => !v);
            }}
            className="px-2.5 py-1.5 text-[10px] font-black rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center gap-1 shadow-sm shrink-0"
          >
            <Plus size={12} /> 내 클리어 추가 / 수정
          </button>
        </div>

        {isCustomEditorOpen && (
          <div className="bg-white border-2 border-emerald-300 rounded-lg p-3 space-y-2 text-xs shadow-sm">
            <div className="font-black text-emerald-800 flex justify-between items-center">
              <span>{editingId ? '✏️ 내 커스텀 클리어 수정' : '➕ 새 커스텀 클리어 추가 (브라우저 영구 저장)'}</span>
              <button type="button" onClick={() => setIsCustomEditorOpen(false)} className="text-slate-400 hover:text-slate-600 text-[11px]">
                닫기
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="클리어 브랜드/품명 (예: S-2000)"
                className="border border-slate-300 rounded px-2 py-1.5 font-bold"
              />
              <input
                type="text"
                value={formHardName}
                onChange={(e) => setFormHardName(e.target.value)}
                placeholder="경화제명"
                className="border border-slate-300 rounded px-2 py-1.5 font-bold"
              />
              <input
                type="text"
                value={formThinName}
                onChange={(e) => setFormThinName(e.target.value)}
                placeholder="신너명"
                className="border border-slate-300 rounded px-2 py-1.5 font-bold"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1 font-bold text-slate-600">
                주제:
                <input type="number" step="0.5" value={formBaseRatio} onChange={(e) => setFormBaseRatio(e.target.value)} className="w-14 border border-slate-300 rounded px-1.5 py-1 text-center font-black" />
              </label>
              <label className="flex items-center gap-1 font-bold text-slate-600">
                경화제:
                <input type="number" step="0.5" value={formHardRatio} onChange={(e) => setFormHardRatio(e.target.value)} className="w-14 border border-slate-300 rounded px-1.5 py-1 text-center font-black" />
              </label>
              <label className="flex items-center gap-1 font-bold text-slate-600">
                신너(%):
                <input type="number" step="1" value={formThinPct} onChange={(e) => setFormThinPct(e.target.value)} className="w-14 border border-slate-300 rounded px-1.5 py-1 text-center font-black" />
              </label>
              <button
                type="button"
                onClick={handleSaveCustomClear}
                className="ml-auto bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-black"
              >
                {editingId ? '수정 저장' : '추가 및 적용'}
              </button>
            </div>
          </div>
        )}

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
          <div className="flex gap-1 bg-white p-1 rounded-lg border border-cyan-200 animate-in fade-in">
            {[
              { label: '2:1+10%', b: 2, h: 1, t: 10 },
              { label: '2:1+15%', b: 2, h: 1, t: 15 },
              { label: '3:1+5%', b: 3, h: 1, t: 5 },
              { label: '3:1 (무희석)', b: 3, h: 1, t: 0 },
              { label: '4:1+10%', b: 4, h: 1, t: 10 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setClearRatioPreset(p.label);
                  updateClearMix(p.b, p.h, p.t, clearWeight, true);
                  setIsClearAutoCalc(true);
                }}
                className={`flex-1 py-1.5 text-[10px] font-black rounded transition-all ${
                  clearRatioPreset === p.label ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500 hover:bg-cyan-50'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <div className="flex justify-between items-center bg-white border border-cyan-200 p-2 rounded-lg shadow-sm">
            <div className="flex flex-col flex-1 mr-2">
              <span className="text-[10px] font-black text-cyan-600">✨ 투명(주제)</span>
              <input
                type="text"
                value={clearCode}
                onChange={(e) => setClearCode(e.target.value)}
                className="font-bold text-slate-800 text-xs bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 mt-0.5 focus:outline-none focus:border-cyan-400"
                placeholder="품명"
              />
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number"
                step="0.1"
                value={clearWeight}
                onChange={(e) => {
                  const val = e.target.value;
                  setClearWeight(val);
                  if (isClearAutoCalc) {
                    const num = parseFloat(val) || 0;
                    let b = 2, h = 1, t = 10;
                    if (clearRatioPreset.includes('3:1+5%')) { b = 3; h = 1; t = 5; }
                    else if (clearRatioPreset.includes('3:1')) { b = 3; h = 1; t = 0; }
                    else if (clearRatioPreset.includes('4:1')) { b = 4; h = 1; t = 10; }
                    else if (clearRatioPreset.includes('2:1+15%')) { b = 2; h = 1; t = 15; }
                    setHardenerWeight(val === '' ? '' : (num * (h / b)).toFixed(1));
                    setThinnerWeight(val === '' ? '' : ((num + num * (h / b)) * (t / 100)).toFixed(1));
                  }
                }}
                className="w-16 bg-cyan-50 border border-cyan-300 rounded px-1.5 py-1 text-right font-black text-cyan-800 text-sm focus:outline-none focus:border-cyan-500"
              />
              <span className="text-xs font-bold text-slate-400">g</span>
            </div>
          </div>

          <div className="flex justify-between items-center bg-white border border-cyan-200 p-2 rounded-lg shadow-sm">
            <div className="flex flex-col flex-1 mr-2">
              <span className="text-[10px] font-black text-blue-600">🧪 전용 경화제</span>
              <input
                type="text"
                value={hardenerCode}
                onChange={(e) => setHardenerCode(e.target.value)}
                className="font-bold text-slate-800 text-xs bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 mt-0.5 focus:outline-none focus:border-blue-400"
                placeholder="경화제명"
              />
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number"
                step="0.1"
                value={hardenerWeight}
                onChange={(e) => {
                  setIsClearAutoCalc(false);
                  setHardenerWeight(e.target.value);
                }}
                className="w-16 bg-blue-50 border border-blue-200 rounded px-1.5 py-1 text-right font-black text-blue-800 text-sm focus:outline-none focus:border-blue-500"
              />
              <span className="text-xs font-bold text-slate-400">g</span>
            </div>
          </div>

          <div className="flex justify-between items-center bg-white border border-cyan-200 p-2 rounded-lg shadow-sm">
            <div className="flex flex-col flex-1 mr-2">
              <span className="text-[10px] font-black text-indigo-600">💧 신너/첨가제</span>
              <input
                type="text"
                value={thinnerCode}
                onChange={(e) => setThinnerCode(e.target.value)}
                className="font-bold text-slate-800 text-xs bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 mt-0.5 focus:outline-none focus:border-indigo-400"
                placeholder="신너명"
              />
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number"
                step="0.1"
                value={thinnerWeight}
                onChange={(e) => {
                  setIsClearAutoCalc(false);
                  setThinnerWeight(e.target.value);
                }}
                className="w-16 bg-indigo-50 border border-indigo-200 rounded px-1.5 py-1 text-right font-black text-indigo-800 text-sm focus:outline-none focus:border-indigo-500"
              />
              <span className="text-xs font-bold text-slate-400">g</span>
            </div>
          </div>
        </div>

        <div className="bg-cyan-100/70 border border-cyan-300 rounded-lg px-3 py-1.5 flex flex-wrap justify-between items-center text-[11px] font-bold text-cyan-900">
          <span>배합비: {clearRatioPreset || '사용자 지정'}</span>
          <span>
            주제({baseNum.toFixed(1)}g) + 경화제({hardNum.toFixed(1)}g) + 신너({thinNum.toFixed(1)}g) ={' '}
            <b className="text-cyan-950 font-black">총합계({totalClearNum.toFixed(1)}g)</b>
          </span>
        </div>
      </div>
    </div>
  );
}
