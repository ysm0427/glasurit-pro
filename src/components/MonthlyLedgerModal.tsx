import React from 'react';
import * as XLSX from 'xlsx';
import { Download, FileSpreadsheet, Trash2, X } from 'lucide-react';

export interface LedgerEntry {
  id: string;
  month: string;
  dateStr: string;
  vehStr: string;
  workerStr: string;
  carStr: string;
  codeStr: string;
  jobStr: string;
  noteStr: string;
  jobType: string;
  panelCount: number;
  brandName: string;
  pigmentGrams: number;
  pigmentCost: number;
  clearPresetName: string;
  clearGrams: number;
  clearCost: number;
  shareUrl: string;
}

interface MonthlyLedgerModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeMonth: string;
  setActiveMonth: (m: string) => void;
  ledger: Record<string, LedgerEntry[]>;
  onDeleteEntry: (month: string, id: string) => void;
  onClearMonth: (month: string) => void;
}

const MONTHS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

export default function MonthlyLedgerModal({
  isOpen,
  onClose,
  activeMonth,
  setActiveMonth,
  ledger,
  onDeleteEntry,
  onClearMonth,
}: MonthlyLedgerModalProps) {
  if (!isOpen) return null;

  const rows = Array.isArray(ledger?.[activeMonth]) ? ledger[activeMonth] : [];

  const totalJobs = rows.length;
  const totalPanels = rows.reduce((acc, r) => acc + (Number(r.panelCount) || 0), 0);
  const repairCnt = rows.filter((r) => String(r.jobType || '').includes('수리')).length;
  const replaceCnt = rows.filter((r) => String(r.jobType || '').includes('교환')).length;
  const sampleCnt = rows.filter((r) => String(r.jobType || '').includes('시편')).length;
  const totalPigmentG = rows.reduce((acc, r) => acc + (Number(r.pigmentGrams) || 0), 0);
  const totalPigmentCost = rows.reduce((acc, r) => acc + (Number(r.pigmentCost) || 0), 0);
  const totalClearG = rows.reduce((acc, r) => acc + (Number(r.clearGrams) || 0), 0);
  const totalClearCost = rows.reduce((acc, r) => acc + (Number(r.clearCost) || 0), 0);
  const grandTotalCost = totalPigmentCost + totalClearCost;

  const handleExportLedgerXlsx = () => {
    const wb = XLSX.utils.book_new();
    MONTHS.forEach((m) => {
      const mRows = Array.isArray(ledger?.[m]) ? ledger[m] : [];
      const aoa: any[][] = [
        [
          '등록 날짜',
          '차량 번호',
          '작업자',
          '차종',
          '컬러코드',
          '작업내용',
          '특이사항',
          '작업유형',
          '판수',
          '도료 브랜드',
          '안료(g)',
          '안료비(원)',
          '클리어 종류',
          '클리어(g)',
          '클리어비(원)',
          '배합 보기',
        ],
        ...mRows.map((r) => [
          r.dateStr,
          r.vehStr,
          r.workerStr,
          r.carStr,
          r.codeStr,
          r.jobStr,
          r.noteStr,
          r.jobType,
          r.panelCount,
          r.brandName,
          r.pigmentGrams,
          r.pigmentCost,
          r.clearPresetName,
          r.clearGrams,
          r.clearCost,
          r.shareUrl,
        ]),
      ];
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws['!cols'] = [
        { wch: 20 }, { wch: 13 }, { wch: 12 }, { wch: 16 }, { wch: 11 },
        { wch: 24 }, { wch: 16 }, { wch: 11 }, { wch: 8 }, { wch: 12 },
        { wch: 10 }, { wch: 12 }, { wch: 18 }, { wch: 10 }, { wch: 12 }, { wch: 28 },
      ];
      XLSX.utils.book_append_sheet(wb, ws, m);
    });
    XLSX.writeFile(wb, `차량입고현황_누적장부_2027년_${activeMonth}.xlsx`);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/85 z-[1200] flex items-center justify-center p-2 sm:p-3 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-[98vw] w-full h-[94vh] shadow-2xl flex flex-col overflow-hidden border-2 border-emerald-600">
        <div className="px-4 py-3 bg-emerald-800 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-2">
            <FileSpreadsheet size={18} />
            <h3 className="font-black text-sm sm:text-base">
              ⚡ 실시간 풀스크린 월별 장부 뷰어 ({activeMonth} 자동 기록 완료 · 16열 A~P 전체 보기)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportLedgerXlsx}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 shadow-sm"
            >
              <Download size={14} /> 누적 장부 .xlsx 즉시 내보내기
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-emerald-900 hover:bg-red-500 p-1.5 rounded-full transition-colors"
              title="닫기"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* 월 탭 */}
        <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-300 flex gap-1.5 overflow-x-auto shrink-0">
          {MONTHS.map((m) => {
            const cnt = Array.isArray(ledger?.[m]) ? ledger[m].length : 0;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setActiveMonth(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black whitespace-nowrap flex items-center gap-1 border transition-colors ${
                  activeMonth === m
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-200'
                }`}
              >
                <span>{m}</span>
                {cnt > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeMonth === m ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                    {cnt}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 엑셀 동일 상단 요약표 */}
        <div className="px-4 py-2.5 bg-slate-900 text-white border-b border-slate-700 grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs shrink-0">
          <div className="bg-slate-800 rounded-lg px-3 py-1.5 border border-slate-700">
            <div className="text-[10px] text-slate-400 font-bold">총 작업 / 총 판수</div>
            <div className="font-black text-emerald-300">{totalJobs}건 / {totalPanels}판</div>
          </div>
          <div className="bg-slate-800 rounded-lg px-3 py-1.5 border border-slate-700">
            <div className="text-[10px] text-slate-400 font-bold">수리 / 교환 / 시편</div>
            <div className="font-black text-sky-300">{repairCnt} / {replaceCnt} / {sampleCnt}건</div>
          </div>
          <div className="bg-slate-800 rounded-lg px-3 py-1.5 border border-slate-700">
            <div className="text-[10px] text-slate-400 font-bold">안료 총 사용량</div>
            <div className="font-black text-pink-300">{totalPigmentG.toFixed(1)}g</div>
          </div>
          <div className="bg-slate-800 rounded-lg px-3 py-1.5 border border-slate-700">
            <div className="text-[10px] text-slate-400 font-bold">안료비 합계</div>
            <div className="font-black text-pink-200">{totalPigmentCost.toLocaleString()}원</div>
          </div>
          <div className="bg-slate-800 rounded-lg px-3 py-1.5 border border-slate-700">
            <div className="text-[10px] text-slate-400 font-bold">클리어 사용량 / 비용</div>
            <div className="font-black text-cyan-300">{totalClearG.toFixed(1)}g ({totalClearCost.toLocaleString()}원)</div>
          </div>
          <div className="bg-emerald-900/90 rounded-lg px-3 py-1.5 border border-emerald-600">
            <div className="text-[10px] text-emerald-200 font-bold">{activeMonth} 총 재료비 합계</div>
            <div className="font-black text-amber-300 text-sm">{grandTotalCost.toLocaleString()}원</div>
          </div>
        </div>

        {/* A~P 16열 풀스크린 표 */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-white">
          <div className="flex justify-between items-center mb-2 text-xs text-slate-600">
            <span className="font-bold">
              ✅ 클립보드 16열(A~P) 복사 완료! 엑셀 시트 11행 이후 빈 줄 A열에 <code>Ctrl+V</code>로 바로 붙여넣을 수 있습니다.
            </span>
            {rows.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`${activeMonth} 장부 내역(${rows.length}건)을 비우시겠습니까?`)) onClearMonth(activeMonth);
                }}
                className="text-red-500 hover:text-red-700 font-bold text-[11px] underline shrink-0 ml-2"
              >
                {activeMonth} 비우기
              </button>
            )}
          </div>

          {rows.length === 0 ? (
            <div className="text-center py-16 text-slate-400 font-bold text-sm border border-dashed border-slate-300 rounded-xl">
              {activeMonth}에 기록된 내역이 없습니다. 메인 화면에서 [⚡ 데이터 자동 등록]을 누르면 즉시 기록됩니다.
            </div>
          ) : (
            <div className="border border-slate-300 rounded-xl overflow-hidden">
              <table className="w-full table-fixed text-[11px] text-left border-collapse">
                <thead className="bg-pink-100 text-pink-950 font-black border-b border-slate-300">
                  <tr>
                    <th className="p-1.5 border-r border-slate-300 w-[8%]">A 등록날짜</th>
                    <th className="p-1.5 border-r border-slate-300 w-[6%]">B 차량번호</th>
                    <th className="p-1.5 border-r border-slate-300 w-[6%]">C 작업자</th>
                    <th className="p-1.5 border-r border-slate-300 w-[7%]">D 차종</th>
                    <th className="p-1.5 border-r border-slate-300 w-[5%]">E 코드</th>
                    <th className="p-1.5 border-r border-slate-300 w-[11%]">F 작업내용</th>
                    <th className="p-1.5 border-r border-slate-300 w-[7%]">G 특이사항</th>
                    <th className="p-1.5 border-r border-slate-300 w-[5%] text-center">H 유형</th>
                    <th className="p-1.5 border-r border-slate-300 w-[4%] text-center">I 판수</th>
                    <th className="p-1.5 border-r border-slate-300 w-[6%]">J 도료</th>
                    <th className="p-1.5 border-r border-slate-300 w-[5%] text-right">K 안료</th>
                    <th className="p-1.5 border-r border-slate-300 w-[6%] text-right">L 안료비</th>
                    <th className="p-1.5 border-r border-slate-300 w-[7%]">M 클리어</th>
                    <th className="p-1.5 border-r border-slate-300 w-[5%] text-right">N 클리어</th>
                    <th className="p-1.5 border-r border-slate-300 w-[6%] text-right">O 클리어비</th>
                    <th className="p-1.5 border-r border-slate-300 w-[4%] text-center">P 배합</th>
                    <th className="p-1.5 w-[2%] text-center">삭제</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.id} className={i === 0 ? 'bg-emerald-50 font-bold border-b border-emerald-200' : 'border-b border-slate-200 hover:bg-slate-50'}>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.dateStr}</td>
                      <td className="p-1.5 border-r border-slate-200 font-black break-words">{r.vehStr}</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.workerStr}</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.carStr}</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.codeStr}</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.jobStr}</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.noteStr}</td>
                      <td className="p-1.5 border-r border-slate-200 text-blue-700 font-bold text-center">{r.jobType}</td>
                      <td className="p-1.5 border-r border-slate-200 text-center">{r.panelCount}판</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.brandName}</td>
                      <td className="p-1.5 border-r border-slate-200 text-right">{r.pigmentGrams}g</td>
                      <td className="p-1.5 border-r border-slate-200 text-right">{Number(r.pigmentCost || 0).toLocaleString()}원</td>
                      <td className="p-1.5 border-r border-slate-200 break-words">{r.clearPresetName}</td>
                      <td className="p-1.5 border-r border-slate-200 text-right">{r.clearGrams}g</td>
                      <td className="p-1.5 border-r border-slate-200 text-right">{Number(r.clearCost || 0).toLocaleString()}원</td>
                      <td className="p-1.5 border-r border-slate-200 text-center">
                        <a href={r.shareUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline font-bold">
                          열기
                        </a>
                      </td>
                      <td className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(activeMonth, r.id)}
                          className="text-red-500 hover:text-red-700 p-0.5"
                          title="삭제"
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
