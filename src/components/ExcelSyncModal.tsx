import React, { useState } from 'react';
import { Activity, BarChart3, Download, FileSpreadsheet, Mail, Printer, Search, X } from 'lucide-react';
import { downloadExcelV16Workbook } from '../utils/excelV16Generator';

interface PriceRow {
  id: number;
  name: string;
  liters: string;
  price: string;
}

export interface ClearUnitPrices {
  main: number;
  sub1: number;
  sub2: number;
}

interface ExcelSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName: string;
  brandKey: 'hitec' | 'glasurit' | 'waterq';
  vehicleNumber: string;
  jobDescription: string;
  totalFinalWeight: string;
  clearTotalWeight: number;
  authForm: any;
  v15SearchQuery: string;
  setV15SearchQuery: (v: string) => void;
  boardPosts: any[];
  v16PriceRows: PriceRow[];
  setV16PriceRows: React.Dispatch<React.SetStateAction<PriceRow[]>>;
  v16BrandUnitPrices: { waterq: number; hitec: number; glasurit: number };
  setV16BrandUnitPrices: React.Dispatch<React.SetStateAction<{ waterq: number; hitec: number; glasurit: number }>>;
  v16ClearUnitPrices: ClearUnitPrices;
  setV16ClearUnitPrices: React.Dispatch<React.SetStateAction<ClearUnitPrices>>;
  activeClearPresetKey: 'main' | 'sub1' | 'sub2';
  setActiveClearPresetKey: React.Dispatch<React.SetStateAction<'main' | 'sub1' | 'sub2'>>;
  detectJobTypeAndPanels: (desc: string) => { jobType: string; panelCount: number };
  onSendSettlementEmail: () => void;
  onCopyExcelTemplate?: () => void;
  onDirectExcelCopy: () => void;
  onSelectBoardPost?: (post: any) => void;
}

export default function ExcelSyncModal({
  isOpen,
  onClose,
  brandName,
  brandKey,
  vehicleNumber,
  jobDescription,
  totalFinalWeight,
  clearTotalWeight,
  authForm,
  v15SearchQuery,
  setV15SearchQuery,
  boardPosts,
  v16PriceRows,
  setV16PriceRows,
  v16BrandUnitPrices,
  setV16BrandUnitPrices,
  v16ClearUnitPrices,
  setV16ClearUnitPrices,
  activeClearPresetKey,
  setActiveClearPresetKey,
  detectJobTypeAndPanels,
  onSendSettlementEmail,
  onCopyExcelTemplate: _onCopyExcelTemplate,
  onDirectExcelCopy,
  onSelectBoardPost,
}: ExcelSyncModalProps) {
  const [priceTab, setPriceTab] = useState<'pigment' | 'clear'>('pigment');
  const [clearBaseL, setClearBaseL] = useState('5');
  const [clearBasePrice, setClearBasePrice] = useState('100000');
  const [clearHardL, setClearHardL] = useState('2.5');
  const [clearHardPrice, setClearHardPrice] = useState('60000');
  const [clearThinL, setClearThinL] = useState('5');
  const [clearThinPrice, setClearThinPrice] = useState('50000');

  if (!isOpen) return null;

  const { jobType, panelCount } = detectJobTypeAndPanels(jobDescription);
  const pigmentGrams = parseFloat(totalFinalWeight) || 0;
  const unitPrice = v16BrandUnitPrices[brandKey] || 0;
  const pigmentCost = Math.round(pigmentGrams * unitPrice);
  const clearGrams = Number((clearTotalWeight || 0).toFixed(1));
  const clearUnitPrice = v16ClearUnitPrices?.[activeClearPresetKey] ?? 20.3;
  const clearCost = Math.round(clearGrams * clearUnitPrice);

  const totalLiters = v16PriceRows.reduce((acc, r) => acc + (parseFloat(r.liters) || 0), 0);
  const totalGrams = totalLiters * 1000;
  const totalPrice = v16PriceRows.reduce((acc, r) => acc + (parseFloat(r.price) || 0), 0);
  const avgPerGram = totalGrams > 0 ? Math.round((totalPrice / totalGrams) * 10) / 10 : 0;

  const cTotalL = (parseFloat(clearBaseL) || 0) + (parseFloat(clearHardL) || 0) + (parseFloat(clearThinL) || 0);
  const cTotalGrams = cTotalL * 1000;
  const cTotalPrice = (parseFloat(clearBasePrice) || 0) + (parseFloat(clearHardPrice) || 0) + (parseFloat(clearThinPrice) || 0);
  const clearCalcPerGram = cTotalGrams > 0 ? Math.round((cTotalPrice / cTotalGrams) * 10) / 10 : 0;

  const q = v15SearchQuery.trim();
  const matchedRecords = q
    ? boardPosts.filter((p: any) => {
        const hay = `${p.vehicleNumber || ''} ${p.code || ''} ${p.spec || ''} ${p.carModel || ''} ${p.brand || ''}`.toLowerCase();
        return hay.includes(q.toLowerCase());
      })
    : [];

  return (
    <div className="fixed inset-0 bg-slate-900/80 z-[1000] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm animate-in fade-in">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .v15-print-area, .v15-print-area * { visibility: visible; }
          .v15-print-area { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>
      <div className="bg-white rounded-2xl w-[880px] max-w-full max-h-[92vh] shadow-2xl flex flex-col overflow-hidden border-2 border-green-600 v15-print-area">
        <div className="p-4 bg-green-700 flex justify-between items-center text-white shrink-0 no-print">
          <div className="flex items-center gap-2">
            <FileSpreadsheet size={18} />
            <h3 className="font-bold text-sm sm:text-base">엑셀 v16 통합 연동 · 단가 자동 취합 · 입고/정산 미리보기</h3>
            <span className="bg-emerald-500/30 border border-emerald-300/40 text-[10px] px-2 py-0.5 rounded-full font-black">
              V3.5 통합
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSendSettlementEmail}
              className="bg-blue-500 hover:bg-blue-400 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1"
            >
              <Mail size={14} /> 정산 자동메일
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1"
            >
              <Printer size={14} /> A4 가로 1장 인쇄
            </button>
            <button
              type="button"
              onClick={onClose}
              className="hover:text-red-200 transition-colors bg-green-800 p-1.5 rounded-full"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto flex-1 bg-slate-50 space-y-4">
          {/* 상단 검색·요약 독립 블록 (스크롤 시 하단 가이드와 겹치지 않도록 분리) */}
          <div className="relative bg-white border-2 border-amber-300 rounded-xl p-3 shadow-sm space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-1">
              <span className="text-xs font-black text-amber-800 flex items-center gap-1.5">
                <Search size={14} className="text-amber-600" />
                웹 앱 내 저장된 시편·차량 기록 통합 검색 (차량번호 · 컬러코드 · 차종)
              </span>
              <span className="text-[10px] font-bold text-slate-400">
                엑셀 복사·시편 저장 시 차량번호 및 배합·비용 내역 자동 기록
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={v15SearchQuery}
                  onChange={(e) => setV15SearchQuery(e.target.value)}
                  placeholder="차량번호 뒤 4자리(예: 3000) 또는 컬러코드(예: 197, UX) 검색"
                  className="w-full bg-amber-50 border border-amber-300 rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-slate-700">
                  차량: <b className="text-slate-900">{vehicleNumber || '미입력'}</b>
                </span>
                <span className="bg-blue-50 px-2.5 py-1 rounded-lg text-blue-700">
                  자동유형: <b>{jobType}</b>
                </span>
                <span className="bg-emerald-50 px-2.5 py-1 rounded-lg text-emerald-700">
                  자동판수: <b>{panelCount}판</b>
                </span>
                <span className="bg-pink-50 px-2.5 py-1 rounded-lg text-pink-700">
                  안료: <b>{pigmentGrams}g</b> ({pigmentCost.toLocaleString()}원)
                </span>
                <span className="bg-cyan-50 px-2.5 py-1 rounded-lg text-cyan-800 border border-cyan-200">
                  클리어: <b>{clearGrams}g</b> ({clearCost.toLocaleString()}원)
                </span>
              </div>
            </div>
            {q && (
              <div className="mt-2 pt-2 border-t border-amber-100 text-xs text-slate-700 flex flex-wrap gap-2">
                <span className="font-bold text-amber-700">🔍 검색 결과 ({q}):</span>
                {matchedRecords.slice(0, 6).map((p: any, i: number) => (
                  <button
                    key={p.id || i}
                    type="button"
                    onClick={() => {
                      try {
                        if (onSelectBoardPost) onSelectBoardPost(p);
                      } catch (err) {
                        console.error('검색 결과 열기 실패:', err);
                      }
                    }}
                    className="bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2 py-0.5 rounded font-bold text-left transition-colors"
                  >
                    {p.vehicleNumber ? `[${p.vehicleNumber}] ` : ''}
                    {p.brand || p.carModel || '시편'} · {p.code || '미지정'} ({p.author || '작업자'})
                  </button>
                ))}
                {matchedRecords.length === 0 && (
                  <span className="text-slate-400">
                    저장된 시편·차량 일치 내역이 없으면 엑셀 v16 통합 검색기에서 1~12월 전체 조회가 가능합니다.
                  </span>
                )}
              </div>
            )}
          </div>

          {/* 4단계 사용 가이드 */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200">
            <p className="font-black text-green-900 text-sm mb-2 flex items-center gap-1.5">
              📋 바로 따라 하는 4단계 사용 가이드
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <div className="bg-white p-2.5 rounded-lg border border-green-100">
                <b>1단계 · 차 번호 & 한 일 적기:</b> 차량번호 뒤 4자리와 작업내용(예:{' '}
                <span className="text-green-700 font-bold">앞범퍼 수리, 뒤도어 교환</span>)을 적으면{' '}
                <b>수리/교환/시편·판수</b>가 자동 계산돼요.
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-green-100">
                <b>2단계 · 배합 맞추고 복사 누르기:</b> 조색 후 아래 초록색{' '}
                <b>[Step 2. 현재 데이터 엑셀 복사]</b> 버튼을 누르면 웹 앱 DB 기록과 복사가 동시에 완료됩니다.
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-green-100">
                <b>3단계 · 엑셀에 붙여넣기 (Ctrl+V):</b>{' '}
                <code>차량입고현황_통합관리_2027년_v16.xlsx</code> 1월~12월 시트의 11행 이후 빈 줄 A열에 붙여넣으면 H·I열 자동 수식(작업유형·판수)을 보존하면서 A~O열(15열)+P열(배합보기)이 정확히 1:1 입력됩니다.
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-green-100">
                <b>4단계 · 차트 확인 & 한 장 인쇄:</b> 월별 추세와 총 판수를 보고 위{' '}
                <b>[A4 가로 1장 인쇄]</b>로 깔끔하게 출력해요.
              </div>
            </div>
            <p className="text-[11px] text-green-800 font-bold mt-2">
              ※ 출력 열 순서 (A~O열 15열 + P열 배합보기): 등록날짜 · 차량번호 · 작업자 · 차종 · 컬러코드 · 작업내용 · 특이사항 · 작업유형(수식) · 판수(수식) · 도료브랜드 · 안료(g) · 안료비 · 클리어종류 · 클리어(g) · 클리어비 · 배합보기(P열)
            </p>
          </div>

          {/* 추세 & 막대 차트 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="text-xs font-black text-slate-800 mb-2 flex items-center gap-1.5">
                <Activity size={14} className="text-blue-600" /> 작업자별 월별 건수 추세 vs 팀 평균 (직선 차트)
              </h4>
              <svg viewBox="0 0 300 110" className="w-full h-28 bg-slate-50 rounded-lg border border-slate-100">
                <line x1="25" y1="90" x2="285" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="25" y1="50" x2="285" y2="50" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" />
                <polyline fill="none" stroke="#2563eb" strokeWidth="2.5" points="35,72 80,60 125,48 170,55 215,35 260,28" />
                {[
                  [35, 72],
                  [80, 60],
                  [125, 48],
                  [170, 55],
                  [215, 35],
                  [260, 28],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#2563eb" />
                ))}
                <text x="230" y="45" fontSize="8" fill="#d97706" fontWeight="bold">
                  팀 평균
                </text>
                <text x="30" y="102" fontSize="8" fill="#64748b">7월</text>
                <text x="75" y="102" fontSize="8" fill="#64748b">8월</text>
                <text x="120" y="102" fontSize="8" fill="#64748b">9월</text>
                <text x="165" y="102" fontSize="8" fill="#64748b">10월</text>
                <text x="210" y="102" fontSize="8" fill="#64748b">11월</text>
                <text x="255" y="102" fontSize="8" fill="#64748b">12월</text>
              </svg>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="text-xs font-black text-slate-800 mb-2 flex items-center gap-1.5">
                <BarChart3 size={14} className="text-emerald-600" /> 작업자별 총 판수 (막대 차트)
              </h4>
              <svg viewBox="0 0 300 110" className="w-full h-28 bg-slate-50 rounded-lg border border-slate-100">
                <line x1="25" y1="90" x2="285" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                {[
                  { x: 45, h: 48, lbl: authForm?.name || '나' },
                  { x: 110, h: 62, lbl: '팀원A' },
                  { x: 175, h: 42, lbl: '팀원B' },
                  { x: 240, h: 55, lbl: '팀평균' },
                ].map((b, i) => (
                  <g key={i}>
                    <rect
                      x={b.x}
                      y={90 - b.h}
                      width="28"
                      height={b.h}
                      rx="4"
                      fill={i === 0 ? '#0d9488' : i === 3 ? '#f59e0b' : '#94a3b8'}
                    />
                    <text x={b.x + 14} y="102" fontSize="8" textAnchor="middle" fill="#475569" fontWeight="bold">
                      {b.lbl}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* 거래처 단가표 자동 취합 계산기 (안료 / 클리어 전환 탭) */}
          <div className="bg-white border-2 border-teal-200 rounded-xl p-3.5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-xs sm:text-sm font-black text-teal-900">
                  💰 거래처 단가표 자동 취합 계산기 (v16 · 용량 비중 반영)
                </h4>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  1L·3L·5L처럼 통 크기와 가격이 달라도 <b>총 가격 ÷ 총 용량(g)</b> 공식으로 정확한 1g당 가중 평균 단가를 자동 계산합니다.
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPriceTab('pigment')}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black border transition-colors ${
                    priceTab === 'pigment'
                      ? 'bg-teal-600 text-white border-teal-700'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  🎨 안료 단가 설정
                </button>
                <button
                  type="button"
                  onClick={() => setPriceTab('clear')}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black border transition-colors ${
                    priceTab === 'clear'
                      ? 'bg-cyan-600 text-white border-cyan-700'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  ✨ 클리어 단가 설정
                </button>
              </div>
            </div>

            {priceTab === 'pigment' ? (
              <>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setV16PriceRows((prev) => [
                        ...prev,
                        { id: Date.now(), name: `추가 품목 ${prev.length + 1}`, liters: '1', price: '0' },
                      ])
                    }
                    className="bg-teal-600 hover:bg-teal-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-black"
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
                          onChange={(e) =>
                            setV16PriceRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, name: e.target.value } : r))
                            )
                          }
                          className="font-black text-slate-800 bg-transparent border-b border-slate-300 w-28 focus:outline-none text-[11px]"
                        />
                        {v16PriceRows.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setV16PriceRows((prev) => prev.filter((r) => r.id !== row.id))}
                            className="text-red-400 hover:text-red-600 text-[10px] font-bold"
                          >
                            삭제
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          step="0.1"
                          value={row.liters}
                          onChange={(e) =>
                            setV16PriceRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, liters: e.target.value } : r))
                            )
                          }
                          className="w-16 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold"
                        />
                        <span className="text-slate-500 font-bold">L</span>
                        <input
                          type="number"
                          step="1000"
                          value={row.price}
                          onChange={(e) =>
                            setV16PriceRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, price: e.target.value } : r))
                            )
                          }
                          className="flex-1 min-w-0 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold"
                        />
                        <span className="text-slate-500 font-bold">원</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="font-bold text-teal-900">
                    📐 총 가격 <b>{totalPrice.toLocaleString()}원</b> ÷ 총 용량 <b>{totalGrams.toLocaleString()}g</b> ({totalLiters}L) ={' '}
                    <span className="text-teal-700 text-sm font-black">{avgPerGram}원/g</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <span className="bg-white border border-teal-200 px-2 py-0.5 rounded">워터큐: {v16BrandUnitPrices.waterq}원/g</span>
                    <span className="bg-white border border-teal-200 px-2 py-0.5 rounded">스피스헥커: {v16BrandUnitPrices.hitec}원/g</span>
                    <span className="bg-white border border-teal-200 px-2 py-0.5 rounded">글라슈리트: {v16BrandUnitPrices.glasurit}원/g</span>
                    <button
                      type="button"
                      onClick={() => setV16BrandUnitPrices((prev) => ({ ...prev, [brandKey]: avgPerGram }))}
                      className="bg-teal-700 hover:bg-teal-800 text-white px-2.5 py-1 rounded font-black"
                    >
                      현재 브랜드({brandName})에 단가 적용
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="bg-cyan-50/60 border border-cyan-200 rounded-lg p-2 space-y-1 text-xs">
                    <div className="font-black text-cyan-900">클리어 주제</div>
                    <div className="flex items-center gap-1">
                      <input type="number" step="0.1" value={clearBaseL} onChange={(e) => setClearBaseL(e.target.value)} className="w-16 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold" />
                      <span className="font-bold text-slate-500">L</span>
                      <input type="number" step="1000" value={clearBasePrice} onChange={(e) => setClearBasePrice(e.target.value)} className="flex-1 min-w-0 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold" />
                      <span className="font-bold text-slate-500">원</span>
                    </div>
                  </div>
                  <div className="bg-cyan-50/60 border border-cyan-200 rounded-lg p-2 space-y-1 text-xs">
                    <div className="font-black text-cyan-900">전용 경화제</div>
                    <div className="flex items-center gap-1">
                      <input type="number" step="0.1" value={clearHardL} onChange={(e) => setClearHardL(e.target.value)} className="w-16 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold" />
                      <span className="font-bold text-slate-500">L</span>
                      <input type="number" step="1000" value={clearHardPrice} onChange={(e) => setClearHardPrice(e.target.value)} className="flex-1 min-w-0 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold" />
                      <span className="font-bold text-slate-500">원</span>
                    </div>
                  </div>
                  <div className="bg-cyan-50/60 border border-cyan-200 rounded-lg p-2 space-y-1 text-xs">
                    <div className="font-black text-cyan-900">전용 신너</div>
                    <div className="flex items-center gap-1">
                      <input type="number" step="0.1" value={clearThinL} onChange={(e) => setClearThinL(e.target.value)} className="w-16 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold" />
                      <span className="font-bold text-slate-500">L</span>
                      <input type="number" step="1000" value={clearThinPrice} onChange={(e) => setClearThinPrice(e.target.value)} className="flex-1 min-w-0 bg-white border border-slate-300 rounded px-1.5 py-1 text-right font-bold" />
                      <span className="font-bold text-slate-500">원</span>
                    </div>
                  </div>
                </div>
                <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="font-bold text-cyan-900">
                    ✨ 혼합 총 가격 <b>{cTotalPrice.toLocaleString()}원</b> ÷ 총 용량 <b>{cTotalGrams.toLocaleString()}g</b> ({cTotalL}L) ={' '}
                    <span className="text-cyan-700 text-sm font-black">{clearCalcPerGram}원/g</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    {([
                      ['main', '메인 클리어'],
                      ['sub1', '서브 클리어 1'],
                      ['sub2', '서브 클리어 2'],
                    ] as const).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setActiveClearPresetKey(key);
                          if (clearCalcPerGram > 0) {
                            setV16ClearUnitPrices((prev) => ({ ...prev, [key]: clearCalcPerGram }));
                          }
                        }}
                        className={`px-2 py-1 rounded border transition-colors ${
                          activeClearPresetKey === key
                            ? 'bg-cyan-700 text-white border-cyan-800'
                            : 'bg-white text-cyan-900 border-cyan-200 hover:bg-cyan-100'
                        }`}
                      >
                        {label}: {v16ClearUnitPrices[key]}원/g 적용
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-[11px] text-amber-950 leading-relaxed">
              <b>💡 쉽게 이해할 수 있는 단가 계산 원리:</b> 1L 통(50,000원)과 5L 통(200,000원)을 단순 평균 내면 5L 대용량 비중이 무시됩니다.{' '}
              <b>(전체 금액 합계 250,000원) ÷ (전체 무게 합계 6,000g)</b>으로 나누면 용량별 비중이 반영된 <b>약 41.7원/g</b> 가중 평균 단가가 자동 적용됩니다.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 no-print">
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await fetch('/차량입고현황_통합관리_2027년_v16.xlsx');
                  if (!res.ok) throw new Error('fetch failed');
                  const blob = await res.blob();
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = '차량입고현황_통합관리_2027년_v16.xlsx';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                } catch (err) {
                  downloadExcelV16Workbook({ v16BrandUnitPrices, v16PriceRows });
                }
              }}
              className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold text-xs sm:text-sm shadow-sm hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <Download size={15} /> Step 1. 기본 엑셀 양식(.xlsx) 다운로드
            </button>
            <button
              type="button"
              onClick={onDirectExcelCopy}
              className="flex-1 bg-green-600 text-white py-3 rounded-xl font-black text-xs sm:text-sm shadow-md hover:bg-green-700 transition-colors"
            >
              🚀 Step 2. 현재 데이터 엑셀 복사 (16열 A~P + 웹 DB 자동 기록)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
