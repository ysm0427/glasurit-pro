import * as XLSX from 'xlsx';

export interface PriceRowInput {
  id: number;
  name: string;
  liters: string;
  price: string;
}

export interface BrandUnitPrices {
  waterq: number;
  hitec: number;
  glasurit: number;
}

const colLetter = (idx: number): string => {
  let s = '';
  let n = idx;
  while (n >= 0) {
    s = String.fromCharCode((n % 26) + 65) + s;
    n = Math.floor(n / 26) - 1;
  }
  return s;
};

const setCell = (ws: XLSX.WorkSheet, addr: string, val: string | number, isFormula = false, numFmt?: string) => {
  if (isFormula) {
    ws[addr] = { t: 'n', f: String(val).replace(/^=/, '') };
  } else if (typeof val === 'number') {
    ws[addr] = { t: 'n', v: val };
  } else {
    ws[addr] = { t: 's', v: val };
  }
  if (numFmt) {
    ws[addr].z = numFmt;
  }
};

const updateRef = (ws: XLSX.WorkSheet, maxCol: number, maxRow: number) => {
  ws['!ref'] = `A1:${colLetter(maxCol)}${maxRow}`;
};

export function downloadExcelV16Workbook(params: {
  v16BrandUnitPrices: BrandUnitPrices;
  v16PriceRows: PriceRowInput[];
}) {
  const { v16BrandUnitPrices, v16PriceRows } = params;
  const wb = XLSX.utils.book_new();

  // 1. 단가 설정 시트
  const wsPrice: XLSX.WorkSheet = {};
  setCell(wsPrice, 'A1', '💰 클리어 3세트 · 도료 브랜드 단가 · 작업자 명단 · 거래처 단가표 설정 (노란색/입력 칸 수정)');
  const clearHeaders = ['클리어 이름', '클리어 규격(L)', '클리어 가격(원)', '경화제 규격(L)', '경화제 가격(원)', '신너 규격(L)', '신너 가격(원)', '혼합 1g당 단가(원/g)'];
  clearHeaders.forEach((h, i) => setCell(wsPrice, `${colLetter(i)}2`, h));

  const clearRows: Array<[string, number, number, number, number, number, number]> = [
    ['메인 클리어', 5, 100000, 2.5, 60000, 5, 50000],
    ['서브 클리어 1', 5, 140000, 2.5, 75000, 5, 55000],
    ['서브 클리어 2', 1, 30000, 0.5, 18000, 1, 12000],
  ];
  clearRows.forEach((r, idx) => {
    const rowNum = 3 + idx;
    r.forEach((v, cIdx) => setCell(wsPrice, `${colLetter(cIdx)}${rowNum}`, v));
    // 2:1:10% 기준 가중 평균 단가
    setCell(
      wsPrice,
      `H${rowNum}`,
      `ROUND((C${rowNum}/(B${rowNum}*1000)*2 + E${rowNum}/(D${rowNum}*1000)*1 + G${rowNum}/(F${rowNum}*1000)*0.3)/3.3, 1)`,
      true,
      '#,##0.0'
    );
  });

  // 도료 브랜드 단가 (8~11행)
  ['도료 브랜드', '기준 규격(L)', '기준 판매가(원)', '1g당 단가(원/g)', '안내'].forEach((h, i) =>
    setCell(wsPrice, `${colLetter(i)}8`, h)
  );
  const waterqPrice = Math.round((v16BrandUnitPrices.waterq ?? 80) * 1000);
  const hitecPrice = Math.round((v16BrandUnitPrices.hitec ?? 160) * 1000);
  const glasuritPrice = Math.round((v16BrandUnitPrices.glasurit ?? 0) * 1000);

  const brandRows: Array<[string, number, number, string]> = [
    ['워터큐', 1, waterqPrice, '실사용 기준 단가 (수정 가능 · 아래 단가표 입력 시 자동 취합 가능)'],
    ['스피스헥커', 1, hitecPrice, '실사용 기준 단가 (수정 가능 · 아래 단가표 입력 시 자동 취합 가능)'],
    ['글라슈리트', 1, glasuritPrice, '미사용 시 0원 유지 (필요 시 수정)'],
  ];
  brandRows.forEach((b, idx) => {
    const rowNum = 9 + idx;
    setCell(wsPrice, `A${rowNum}`, b[0]);
    setCell(wsPrice, `B${rowNum}`, b[1]);
    setCell(wsPrice, `C${rowNum}`, b[2], false, '#,##0');
    setCell(wsPrice, `D${rowNum}`, `IF(B${rowNum}*1000=0,0,C${rowNum}/(B${rowNum}*1000))`, true, '#,##0.0');
    setCell(wsPrice, `E${rowNum}`, b[3]);
  });

  // 작업자 명단 (14~29행)
  setCell(wsPrice, 'A14', '작업자 이름 (최대 15명)');
  setCell(wsPrice, 'B14', '비고 / 담당');
  const defaultWorkers = ['김프로', '이프로', '박기사', '최기사', '정기사'];
  defaultWorkers.forEach((w, idx) => {
    setCell(wsPrice, `A${15 + idx}`, w);
    setCell(wsPrice, `B${15 + idx}`, idx === 0 ? '직원 추가 시 아래 빈칸에 이름 입력' : '');
  });

  // 거래처 단가표 가중 평균 취합 구역 (31행~)
  setCell(wsPrice, 'A31', '📦 거래처 단가표 붙여넣기 (1L·3L·5L 용량 비중 가중 평균 자동 계산)');
  ['도료 브랜드', '품목명', '용량(L)', '가격(원)', '환산 g당 단가'].forEach((h, i) =>
    setCell(wsPrice, `${colLetter(i)}32`, h)
  );
  v16PriceRows.forEach((pr, idx) => {
    const rowNum = 33 + idx;
    setCell(wsPrice, `A${rowNum}`, '워터큐');
    setCell(wsPrice, `B${rowNum}`, pr.name || `품목 ${idx + 1}`);
    setCell(wsPrice, `C${rowNum}`, parseFloat(pr.liters) || 0);
    setCell(wsPrice, `D${rowNum}`, parseFloat(pr.price) || 0, false, '#,##0');
    setCell(wsPrice, `E${rowNum}`, `IF(C${rowNum}*1000=0,0,ROUND(D${rowNum}/(C${rowNum}*1000),1))`, true, '#,##0.0');
  });
  setCell(wsPrice, 'G32', '가중 평균 1g당 단가');
  setCell(wsPrice, 'H32', 'IF(SUM(C33:C100)*1000=0,0,ROUND(SUM(D33:D100)/(SUM(C33:C100)*1000),1))', true, '#,##0.0');

  wsPrice['!cols'] = [
    { wch: 18 }, { wch: 14 }, { wch: 16 }, { wch: 16 }, { wch: 16 }, { wch: 14 }, { wch: 16 }, { wch: 22 }
  ];
  updateRef(wsPrice, 8, 100);
  XLSX.utils.book_append_sheet(wb, wsPrice, '단가 설정');

  // 2~13. 1월 ~ 12월 시트 (Step 2 A2:K2 11열 복사와 100% 일치 + L~P 자동 수식)
  const monthHeaders = [
    '등록날짜',
    '차량번호',
    '작업자',
    '브랜드/차종',
    '컬러코드',
    '작업내용',
    '특이사항',
    '도료브랜드',
    '안료(g)',
    '클리어(g)',
    '배합보기',
    '작업유형(자동)',
    '판수(자동)',
    '안료비(원)',
    '클리어비(원)',
    '총 재료비(원)'
  ];

  for (let m = 1; m <= 12; m++) {
    const wsM: XLSX.WorkSheet = {};
    monthHeaders.forEach((h, idx) => setCell(wsM, `${colLetter(idx)}1`, h));

    // 2~300행 자동 수식 배치 (Step 2가 A2:K2에 붙여넣어져도 L~P 수식은 절대 침범 안 당함)
    for (let r = 2; r <= 300; r++) {
      setCell(
        wsM,
        `L${r}`,
        `IF(F${r}="","",IF(ISNUMBER(SEARCH("시편",F${r})),"시편",IF(AND(ISNUMBER(SEARCH("수리",F${r})),ISNUMBER(SEARCH("교환",F${r}))),"수리+교환",IF(ISNUMBER(SEARCH("교환",F${r})),"교환","수리"))))`,
        true
      );
      setCell(
        wsM,
        `M${r}`,
        `IF(F${r}="","",MAX(1,IF(ISNUMBER(SEARCH("앞범퍼",F${r})),1,0)+IF(OR(ISNUMBER(SEARCH("뒤범퍼",F${r})),ISNUMBER(SEARCH("뒷범퍼",F${r}))),1,0)+IF(OR(ISNUMBER(SEARCH("본네트",F${r})),ISNUMBER(SEARCH("본넷",F${r})),ISNUMBER(SEARCH("후드",F${r}))),1,0)+IF(OR(ISNUMBER(SEARCH("운전석 앞휀다",F${r})),ISNUMBER(SEARCH("조수석 앞휀다",F${r}))),IF(ISNUMBER(SEARCH("운전석 앞휀다",F${r})),1,0)+IF(ISNUMBER(SEARCH("조수석 앞휀다",F${r})),1,0),IF(ISNUMBER(SEARCH("앞휀다",F${r})),1,0))+IF(OR(ISNUMBER(SEARCH("운전석 앞도어",F${r})),ISNUMBER(SEARCH("조수석 앞도어",F${r}))),IF(ISNUMBER(SEARCH("운전석 앞도어",F${r})),1,0)+IF(ISNUMBER(SEARCH("조수석 앞도어",F${r})),1,0),IF(ISNUMBER(SEARCH("앞도어",F${r})),1,0))+IF(OR(ISNUMBER(SEARCH("운전석 뒤도어",F${r})),ISNUMBER(SEARCH("운전석 뒷도어",F${r})),ISNUMBER(SEARCH("조수석 뒤도어",F${r})),ISNUMBER(SEARCH("조수석 뒷도어",F${r}))),IF(OR(ISNUMBER(SEARCH("운전석 뒤도어",F${r})),ISNUMBER(SEARCH("운전석 뒷도어",F${r}))),1,0)+IF(OR(ISNUMBER(SEARCH("조수석 뒤도어",F${r})),ISNUMBER(SEARCH("조수석 뒷도어",F${r}))),1,0),IF(OR(ISNUMBER(SEARCH("뒤도어",F${r})),ISNUMBER(SEARCH("뒷도어",F${r}))),1,0))+IF(OR(ISNUMBER(SEARCH("운전석 뒤휀다",F${r})),ISNUMBER(SEARCH("조수석 뒤휀다",F${r}))),IF(ISNUMBER(SEARCH("운전석 뒤휀다",F${r})),1,0)+IF(ISNUMBER(SEARCH("조수석 뒤휀다",F${r})),1,0),IF(OR(ISNUMBER(SEARCH("뒤휀다",F${r})),ISNUMBER(SEARCH("뒷휀다",F${r}))),1,0))+IF(OR(ISNUMBER(SEARCH("백도어",F${r})),ISNUMBER(SEARCH("트렁크",F${r}))),1,0)+IF(OR(ISNUMBER(SEARCH("루프",F${r})),ISNUMBER(SEARCH("천장",F${r}))),1,0)+IF(OR(ISNUMBER(SEARCH("사이드",F${r})),ISNUMBER(SEARCH("스텝",F${r}))),1,0)))`,
        true,
        '#,##0'
      );
      setCell(
        wsM,
        `N${r}`,
        `IF(I${r}="","",ROUND(I${r}*IF(ISNUMBER(SEARCH("워터",H${r})),'단가 설정'!$D$9,IF(ISNUMBER(SEARCH("헥커",H${r})),'단가 설정'!$D$10,IF(ISNUMBER(SEARCH("글라",H${r})),'단가 설정'!$D$11,0))),0))`,
        true,
        '#,##0'
      );
      setCell(
        wsM,
        `O${r}`,
        `IF(J${r}="","",ROUND(J${r}*'단가 설정'!$H$3,0))`,
        true,
        '#,##0'
      );
      setCell(
        wsM,
        `P${r}`,
        `IF(AND(N${r}="",O${r}=""),"",N(N${r})+N(O${r}))`,
        true,
        '#,##0'
      );
    }

    // 우측 차량번호 통합 검색기 & 월별 요약 (R~S열)
    setCell(wsM, 'R1', `🔍 ${m}월 차량번호 검색기`);
    setCell(wsM, 'R2', '검색어 (뒤 4자리)');
    setCell(wsM, 'S2', '');
    setCell(wsM, 'R3', '전체 차량번호');
    setCell(wsM, 'S3', 'IF(S2="","",IFERROR(INDEX(B2:B300,MATCH("*"&S2&"*",B2:B300,0)),"미등록"))', true);
    setCell(wsM, 'R4', '최근 입고일');
    setCell(wsM, 'S4', 'IF(S2="","",IFERROR(INDEX(A2:A300,MATCH("*"&S2&"*",B2:B300,0)),"-"))', true);
    setCell(wsM, 'R5', '작업자 / 차종');
    setCell(wsM, 'S5', 'IF(S2="","",IFERROR(INDEX(C2:C300,MATCH("*"&S2&"*",B2:B300,0))&" · "&INDEX(D2:D300,MATCH("*"&S2&"*",B2:B300,0)),"-"))', true);
    setCell(wsM, 'R6', '부위 / 유형 / 판수');
    setCell(wsM, 'S6', 'IF(S2="","",IFERROR(INDEX(F2:F300,MATCH("*"&S2&"*",B2:B300,0))&" ["&INDEX(L2:L300,MATCH("*"&S2&"*",B2:B300,0))&"·"&INDEX(M2:M300,MATCH("*"&S2&"*",B2:B300,0))&"판]","-"))', true);

    setCell(wsM, 'R8', `📊 2027년 ${m}월 요약`);
    setCell(wsM, 'R9', '총 작업 건수');
    setCell(wsM, 'S9', 'COUNTA(B2:B300)', true, '#,##0');
    setCell(wsM, 'R10', '총 판수');
    setCell(wsM, 'S10', 'SUM(M2:M300)', true, '#,##0');
    setCell(wsM, 'R11', '안료 사용량(g)');
    setCell(wsM, 'S11', 'SUM(I2:I300)', true, '#,##0.0');
    setCell(wsM, 'R12', '클리어 사용량(g)');
    setCell(wsM, 'S12', 'SUM(J2:J300)', true, '#,##0.0');
    setCell(wsM, 'R13', '총 재료비(원)');
    setCell(wsM, 'S13', 'SUM(P2:P300)', true, '#,##0');

    wsM['!cols'] = [
      { wch: 20 }, { wch: 13 }, { wch: 11 }, { wch: 16 }, { wch: 11 },
      { wch: 26 }, { wch: 18 }, { wch: 13 }, { wch: 11 }, { wch: 11 },
      { wch: 16 }, { wch: 13 }, { wch: 10 }, { wch: 13 }, { wch: 13 }, { wch: 14 },
      { wch: 3 }, { wch: 18 }, { wch: 28 }
    ];
    wsM['!pageSetup'] = { orientation: 'landscape', paperSize: 9, fitToWidth: 1, fitToHeight: 0 } as any;
    updateRef(wsM, 18, 300);
    XLSX.utils.book_append_sheet(wb, wsM, `${m}월`);
  }

  // 14. 2027년 연간 종합 현황 (괄호 제거)
  const wsAnnual: XLSX.WorkSheet = {};
  const annualHeaders = ['월', '총 작업', '총 판수', '수리', '교환', '시편', '워터큐', '스피스헥커', '글라슈리트', '안료비', '총 재료비'];
  annualHeaders.forEach((h, i) => setCell(wsAnnual, `${colLetter(i)}1`, h));
  for (let m = 1; m <= 12; m++) {
    const r = m + 1;
    setCell(wsAnnual, `A${r}`, `2027년 ${m}월`);
    setCell(wsAnnual, `B${r}`, `COUNTA('${m}월'!$B$2:$B$300)`, true, '#,##0');
    setCell(wsAnnual, `C${r}`, `SUM('${m}월'!$M$2:$M$300)`, true, '#,##0');
    setCell(wsAnnual, `D${r}`, `COUNTIF('${m}월'!$L$2:$L$300,"*수리*")`, true, '#,##0');
    setCell(wsAnnual, `E${r}`, `COUNTIF('${m}월'!$L$2:$L$300,"*교환*")`, true, '#,##0');
    setCell(wsAnnual, `F${r}`, `COUNTIF('${m}월'!$L$2:$L$300,"*시편*")`, true, '#,##0');
    setCell(wsAnnual, `G${r}`, `COUNTIF('${m}월'!$H$2:$H$300,"*워터*")`, true, '#,##0');
    setCell(wsAnnual, `H${r}`, `COUNTIF('${m}월'!$H$2:$H$300,"*헥커*")`, true, '#,##0');
    setCell(wsAnnual, `I${r}`, `COUNTIF('${m}월'!$H$2:$H$300,"*글라*")`, true, '#,##0');
    setCell(wsAnnual, `J${r}`, `SUM('${m}월'!$N$2:$N$300)`, true, '#,##0');
    setCell(wsAnnual, `K${r}`, `SUM('${m}월'!$P$2:$P$300)`, true, '#,##0');
  }
  setCell(wsAnnual, 'A14', '2027년 합계');
  for (let c = 1; c <= 10; c++) {
    const col = colLetter(c);
    setCell(wsAnnual, `${col}14`, `SUM(${col}2:${col}13)`, true, '#,##0');
  }
  wsAnnual['!cols'] = annualHeaders.map(() => ({ wch: 13 }));
  wsAnnual['!pageSetup'] = { orientation: 'landscape', paperSize: 9, fitToWidth: 1, fitToHeight: 1 } as any;
  updateRef(wsAnnual, 10, 14);
  XLSX.utils.book_append_sheet(wb, wsAnnual, '2027년 연간 종합 현황');

  // 15. 2027년 작업자별 정산 (괄호 제거 + A4 가로 인쇄)
  const wsSettle: XLSX.WorkSheet = {};
  const settleHeaders = ['작업자 이름', '총 작업', '총 판수', '수리', '교환', '시편', '안료', '클리어', '총 재료비', '1판당 평균'];
  settleHeaders.forEach((h, i) => setCell(wsSettle, `${colLetter(i)}1`, h));

  const sumMonths = (col: string, workerCell: string, fn: 'COUNTIF' | 'SUMIF') =>
    Array.from({ length: 12 }, (_, idx) =>
      fn === 'COUNTIF'
        ? `COUNTIF('${idx + 1}월'!$C$2:$C$300,${workerCell})`
        : `SUMIF('${idx + 1}월'!$C$2:$C$300,${workerCell},'${idx + 1}월'!$${col}$2:$${col}$300)`
    ).join('+');

  const countIfTypeMonths = (workerCell: string, kw: string) =>
    Array.from({ length: 12 }, (_, idx) =>
      `COUNTIFS('${idx + 1}월'!$C$2:$C$300,${workerCell},'${idx + 1}월'!$L$2:$L$300,"*${kw}*")`
    ).join('+');

  for (let i = 0; i < 15; i++) {
    const r = i + 2;
    const pRow = 15 + i;
    setCell(wsSettle, `A${r}`, `IF('단가 설정'!A${pRow}="","",'단가 설정'!A${pRow})`, true);
    setCell(wsSettle, `B${r}`, `IF(A${r}="","",${sumMonths('C', `A${r}`, 'COUNTIF')})`, true, '#,##0');
    setCell(wsSettle, `C${r}`, `IF(A${r}="","",${sumMonths('M', `A${r}`, 'SUMIF')})`, true, '#,##0');
    setCell(wsSettle, `D${r}`, `IF(A${r}="","",${countIfTypeMonths(`A${r}`, '수리')})`, true, '#,##0');
    setCell(wsSettle, `E${r}`, `IF(A${r}="","",${countIfTypeMonths(`A${r}`, '교환')})`, true, '#,##0');
    setCell(wsSettle, `F${r}`, `IF(A${r}="","",${countIfTypeMonths(`A${r}`, '시편')})`, true, '#,##0');
    setCell(wsSettle, `G${r}`, `IF(A${r}="","",${sumMonths('I', `A${r}`, 'SUMIF')})`, true, '#,##0.0');
    setCell(wsSettle, `H${r}`, `IF(A${r}="","",${sumMonths('J', `A${r}`, 'SUMIF')})`, true, '#,##0.0');
    setCell(wsSettle, `I${r}`, `IF(A${r}="","",${sumMonths('P', `A${r}`, 'SUMIF')})`, true, '#,##0');
    setCell(wsSettle, `J${r}`, `IF(OR(A${r}="",C${r}=0),"",ROUND(I${r}/C${r},0))`, true, '#,##0');
  }
  setCell(wsSettle, 'A17', '팀 전체 합계');
  for (let c = 1; c <= 8; c++) {
    const col = colLetter(c);
    setCell(wsSettle, `${col}17`, `SUM(${col}2:${col}16)`, true, c === 6 || c === 7 ? '#,##0.0' : '#,##0');
  }
  setCell(wsSettle, 'J17', 'IF(C17=0,0,ROUND(I17/C17,0))', true, '#,##0');

  wsSettle['!cols'] = settleHeaders.map(() => ({ wch: 13 }));
  wsSettle['!pageSetup'] = { orientation: 'landscape', paperSize: 9, fitToWidth: 1, fitToHeight: 1 } as any;
  updateRef(wsSettle, 9, 17);
  XLSX.utils.book_append_sheet(wb, wsSettle, '2027년 작업자별 정산');

  XLSX.writeFile(wb, '차량입고현황_통합관리_2027년_v16.xlsx');
}
