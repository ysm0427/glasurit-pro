import React, { useState } from 'react';
import { LogOut, Shield, Trash2 } from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onLogoutAdmin: () => void;
  allRawUsers: any[];
  boardPosts: any[];
  chatMessages: any[];
  onDeleteUser: (user: any) => Promise<void>;
  onDeletePost: (postId: string | number) => Promise<void>;
  onDeleteChatMsg: (msgId: string | number) => Promise<void>;
}

export default function AdminPanel({
  isOpen,
  onClose,
  onLogoutAdmin,
  allRawUsers,
  boardPosts,
  chatMessages,
  onDeleteUser,
  onDeletePost,
  onDeleteChatMsg,
}: AdminPanelProps) {
  const [adminTab, setAdminTab] = useState<'users' | 'posts' | 'chats'>('users');
  const [branchFilter, setBranchFilter] = useState<string>('전체');

  if (!isOpen) return null;

  const nonAdminUsers = allRawUsers.filter((u) => !u.isAdmin && !u.stealth && u.role !== '관리자');
  const activeUsers = nonAdminUsers.filter((u) => u.isActive);

  const countByDev = (arr: any[]) => ({
    pc: arr.filter((u) => u.device === 'PC').length,
    mobile: arr.filter((u) => u.device === '모바일' || u.device === 'Mobile').length,
    pad: arr.filter((u) => u.device === '패드').length,
  });
  const actDev = countByDev(activeUsers);
  const totDev = countByDev(nonAdminUsers);

  const branchMap = new Map<string, { total: number; active: number; users: any[] }>();
  nonAdminUsers.forEach((u) => {
    const b = u.branch || '미지정';
    const cur = branchMap.get(b) || { total: 0, active: 0, users: [] };
    cur.total += 1;
    if (u.isActive) cur.active += 1;
    cur.users.push(u);
    branchMap.set(b, cur);
  });

  const filteredUsers =
    branchFilter === '전체' ? nonAdminUsers : nonAdminUsers.filter((u) => (u.branch || '미지정') === branchFilter);
  const filteredPosts =
    branchFilter === '전체' ? boardPosts : boardPosts.filter((p) => (p.branch || '미지정') === branchFilter);
  const filteredChats =
    branchFilter === '전체' ? chatMessages : chatMessages.filter((m) => (m.branch || '미지정') === branchFilter);

  return (
    <div className="fixed inset-0 bg-slate-950/85 z-[3500] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl w-[940px] max-w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border-2 border-amber-500">
        <div className="p-4 bg-slate-900 flex flex-wrap justify-between items-center gap-2 text-white shrink-0">
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-amber-400" />
            <div>
              <h3 className="font-black text-sm sm:text-base">
                관리자 최고 제어 대시보드 (스텔스 비공개 모니터링)
              </h3>
              <p className="text-[11px] text-amber-300 font-bold">
                일반 사용자 목록·접속자 수·로그에 관리자 접속 기록이 일절 노출되지 않습니다.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogoutAdmin}
              className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
            >
              <LogOut size={13} /> 관리자 모드 해제
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-black"
            >
              [닫기]
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto flex-1 bg-slate-50 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <div className="text-xs font-bold text-emerald-700">🟢 실시간 실제 사용 중 (Active)</div>
              <div className="text-2xl font-black text-emerald-900 mt-1">{activeUsers.length}명</div>
              <div className="text-xs font-bold text-emerald-700 mt-1">
                PC {actDev.pc} · 모바일 {actDev.mobile} · 패드 {actDev.pad}
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="text-xs font-bold text-blue-700">📊 누적 등록 인원 (전체)</div>
              <div className="text-2xl font-black text-blue-900 mt-1">{nonAdminUsers.length}명</div>
              <div className="text-xs font-bold text-blue-700 mt-1">
                PC {totDev.pc} · 모바일 {totDev.mobile} · 패드 {totDev.pad}
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-black text-slate-800">
                🏢 전체 지점별 팀 방 현황 ({branchMap.size}개 지점 · 클릭하여 지점 필터)
              </h4>
              {branchFilter !== '전체' && (
                <button
                  type="button"
                  onClick={() => setBranchFilter('전체')}
                  className="text-[11px] font-bold text-blue-600 hover:underline"
                >
                  전체 지점 보기
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {Array.from(branchMap.entries()).map(([bName, info]) => (
                <button
                  key={bName}
                  type="button"
                  onClick={() => setBranchFilter((prev) => (prev === bName ? '전체' : bName))}
                  className={`text-left border rounded-lg p-2.5 transition-all ${
                    branchFilter === bName
                      ? 'bg-amber-50 border-amber-400 ring-1 ring-amber-400'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="font-black text-xs text-slate-800 truncate">{bName}</div>
                  <div className="text-[11px] font-bold text-emerald-600 mt-1">
                    실시간 {info.active}명 / 누적 {info.total}명
                  </div>
                </button>
              ))}
              {branchMap.size === 0 && (
                <div className="text-xs text-slate-400 col-span-full">등록된 지점 데이터가 없습니다.</div>
              )}
            </div>
          </div>

          {/* 제어 탭 */}
          <div className="flex gap-2 border-b border-slate-200 pb-2">
            <button
              type="button"
              onClick={() => setAdminTab('users')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                adminTab === 'users' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              👥 작업자 접속 로그 ({filteredUsers.length})
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('posts')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                adminTab === 'posts' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              🗂️ 전체 시편 게시판 ({filteredPosts.length})
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('chats')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                adminTab === 'chats' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              💬 전체 단톡방 내역 ({filteredChats.length})
            </button>
          </div>

          {adminTab === 'users' && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 overflow-x-auto">
              <h4 className="text-xs font-black text-slate-800 mb-3">📋 작업자별 누적 접속 로그 & 제어</h4>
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
                    <th className="p-2 text-center">제어</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u, idx) => (
                    <tr key={u.id || idx} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-2 font-black">{u.isActive ? '🟢 실접속중' : '⚪ 대기'}</td>
                      <td className="p-2 font-bold">{u.branch}</td>
                      <td className="p-2 font-black text-slate-900">{u.name}</td>
                      <td className="p-2 text-slate-600">{u.mainPaint}</td>
                      <td className="p-2">{u.device}</td>
                      <td className="p-2 font-black text-blue-700">{u.loginCount}회</td>
                      <td className="p-2 text-slate-500">{u.lastLoginKor}</td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => onDeleteUser(u)}
                          className="text-red-500 hover:text-white hover:bg-red-600 px-2 py-1 rounded text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                        >
                          <Trash2 size={12} /> 삭제
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={8} className="p-4 text-center text-slate-400">
                        해당 조건의 작업자 기록이 없습니다.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'posts' && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              {filteredPosts.map((p: any) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-slate-800 truncate">
                      [{p.branch || '지점미상'}] {p.brand} · {p.code}{' '}
                      {p.vehicleNumber ? `(${p.vehicleNumber})` : ''}
                    </div>
                    <div className="text-slate-500 truncate">
                      {p.author} · {p.date} · {p.spec}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeletePost(p.id)}
                    className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 px-2.5 py-1 rounded-lg font-bold text-[11px] shrink-0"
                  >
                    영구 삭제
                  </button>
                </div>
              ))}
              {filteredPosts.length === 0 && (
                <div className="text-center py-6 text-xs text-slate-400">등록된 시편 게시글이 없습니다.</div>
              )}
            </div>
          )}

          {adminTab === 'chats' && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              {filteredChats.map((m: any) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-slate-800">
                      [{m.branch || '지점미상'}] {m.sender}{' '}
                      <span className="text-slate-400 font-normal ml-1">{m.time}</span>
                    </div>
                    <div className="text-slate-700 break-words mt-0.5">{m.text}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteChatMsg(m.id)}
                    className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 px-2.5 py-1 rounded-lg font-bold text-[11px] shrink-0"
                  >
                    영구 삭제
                  </button>
                </div>
              ))}
              {filteredChats.length === 0 && (
                <div className="text-center py-6 text-xs text-slate-400">채팅 내역이 없습니다.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
