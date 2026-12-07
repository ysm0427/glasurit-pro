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
    <div className="fixed inset-0 bg-slate-900/80 z-[1200] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl w-[980px] max-w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border-2 border-emerald-600">
        <div className="p-4 bg-emerald-700 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-2">
            <FileSpreadsheet size={18} />
            <h3 className="font-bold text-sm sm:text-base">⚡ 실시간 월별 장부 확인 ({activeMonth} 자동 기록 완료 · 16열 A~P)</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportLedgerXlsx}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 shadow-sm"
            >
              <Download size={14} /> 누적 장부 .xlsx 내보내기
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-emerald-800 hover:bg-red-500 p-1.5 rounded-full transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border-b border-slate-200 flex gap-1.5 overflow-x-auto shrink-0">
          {MONTHS.map((m) => {
            const cnt = Array.isArray(ledger?.[m]) ? ledger[m].length : 0;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setActiveMonth(m)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-black whitespace-nowrap flex items-center gap-1 border transition-colors ${
                  activeMonth === m
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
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

        <div className="flex-1 overflow-auto p-3 sm:p-4 bg-white">
          <div className="flex justify-between items-center mb-2 text-xs text-slate-600">
            <span className="font-bold">
              ✅ 클립보드 16열(A~P) 복사 완료! 아래 <b>{activeMonth}</b> 시트 누적 내역 ({rows.length}건)
            </span>
            {rows.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`${activeMonth} 장부 내역(${rows.length}건)을 비우시겠습니까?`)) onClearMonth(activeMonth);
                }}
                className="text-red-500 hover:text-red-700 font-bold text-[11px] underline"
              >
                {activeMonth} 비우기
              </button>
            )}
          </div>

          {rows.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-bold text-sm border border-dashed border-slate-300 rounded-xl">
              {activeMonth}에 기록된 내역이 없습니다.
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-300 rounded-xl">
              <table className="w-full text-[11px] text-left border-collapse whitespace-nowrap">
                <thead className="bg-pink-50 text-pink-900 font-black border-b border-slate-300">
                  <tr>
                    <th className="p-2 border-r border-slate-200">A 등록날짜</th>
                    <th className="p-2 border-r border-slate-200">B 차량번호</th>
                    <th className="p-2 border-r border-slate-200">C 작업자</th>
                    <th className="p-2 border-r border-slate-200">D 차종</th>
                    <th className="p-2 border-r border-slate-200">E 컬러코드</th>
                    <th className="p-2 border-r border-slate-200">F 작업내용</th>
                    <th className="p-2 border-r border-slate-200">G 특이사항</th>
                    <th className="p-2 border-r border-slate-200">H 유형</th>
                    <th className="p-2 border-r border-slate-200">I 판수</th>
                    <th className="p-2 border-r border-slate-200">J 도료</th>
                    <th className="p-2 border-r border-slate-200 text-right">K 안료(g)</th>
                    <th className="p-2 border-r border-slate-200 text-right">L 안료비</th>
                    <th className="p-2 border-r border-slate-200">M 클리어</th>
                    <th className="p-2 border-r border-slate-200 text-right">N 클리어(g)</th>
                    <th className="p-2 border-r border-slate-200 text-right">O 클리어비</th>
                    <th className="p-2 border-r border-slate-200">P 배합</th>
                    <th className="p-2 text-center">삭제</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.id} className={i === 0 ? 'bg-emerald-50 font-bold border-b border-emerald-200' : 'border-b border-slate-200 hover:bg-slate-50'}>
                      <td className="p-2 border-r border-slate-200">{r.dateStr}</td>
                      <td className="p-2 border-r border-slate-200 font-black">{r.vehStr}</td>
                      <td className="p-2 border-r border-slate-200">{r.workerStr}</td>
                      <td className="p-2 border-r border-slate-200">{r.carStr}</td>
                      <td className="p-2 border-r border-slate-200">{r.codeStr}</td>
                      <td className="p-2 border-r border-slate-200">{r.jobStr}</td>
                      <td className="p-2 border-r border-slate-200">{r.noteStr}</td>
                      <td className="p-2 border-r border-slate-200 text-blue-700 font-bold">{r.jobType}</td>
                      <td className="p-2 border-r border-slate-200 text-center">{r.panelCount}판</td>
                      <td className="p-2 border-r border-slate-200">{r.brandName}</td>
                      <td className="p-2 border-r border-slate-200 text-right">{r.pigmentGrams}g</td>
                      <td className="p-2 border-r border-slate-200 text-right">{Number(r.pigmentCost || 0).toLocaleString()}원</td>
                      <td className="p-2 border-r border-slate-200">{r.clearPresetName}</td>
                      <td className="p-2 border-r border-slate-200 text-right">{r.clearGrams}g</td>
                      <td className="p-2 border-r border-slate-200 text-right">{Number(r.clearCost || 0).toLocaleString()}원</td>
                      <td className="p-2 border-r border-slate-200">
                        <a href={r.shareUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline font-bold">
                          배합 열기
                        </a>
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(activeMonth, r.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                          title="삭제"
                        >
                          <Trash2 size={13} />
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
