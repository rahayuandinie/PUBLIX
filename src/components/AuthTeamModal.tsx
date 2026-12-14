import React, { useState } from 'react';
import {
  LogOut,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { TeamMember, TeamRole, UserAccount } from '../types/publix';

interface AuthTeamModalProps {
  open: boolean;
  onClose: () => void;
  currentUser: UserAccount | null;
  savedAccounts: UserAccount[];
  teamMembers: TeamMember[];
  onRegisterAccount: (account: UserAccount) => void;
  onLoginAccount: (emailOrHandle: string) => boolean;
  onLogout: () => void;
  onAddTeamMember: (member: TeamMember) => void;
  onUpdateMemberRole: (memberId: string, role: TeamRole) => void;
  onRemoveTeamMember: (memberId: string) => void;
}

const AVATAR_COLORS = ['#F2B8C6', '#F5D76E', '#9BCBF0', '#A7B77B', '#CFAE8D'];

export const AuthTeamModal: React.FC<AuthTeamModalProps> = ({
  open,
  onClose,
  currentUser,
  savedAccounts,
  teamMembers,
  onRegisterAccount,
  onLoginAccount,
  onLogout,
  onAddTeamMember,
  onUpdateMemberRole,
  onRemoveTeamMember,
}) => {
  const [authTab, setAuthTab] = useState<'register' | 'login'>(
    savedAccounts.length > 0 ? 'login' : 'register'
  );
  const [fullName, setFullName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [jobTitle, setJobTitle] = useState('Content Creator');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Team invite form
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberRole, setMemberRole] = useState<TeamRole>('Editor');
  const [teamSuccess, setTeamSuccess] = useState<string | null>(null);

  if (!open) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!fullName.trim() || !email.trim()) {
      setAuthError('Nama lengkap dan email wajib diisi.');
      return;
    }

    const normalizedHandle = (
      handle.trim() || fullName.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
    ).replace(/^@/, '');

    const account: UserAccount = {
      id: `user-${Date.now()}`,
      name: fullName.trim(),
      handle: `@${normalizedHandle || 'kreator'}`,
      email: email.trim().toLowerCase(),
      role: jobTitle.trim() || 'Content Creator',
      avatarColor: AVATAR_COLORS[savedAccounts.length % AVATAR_COLORS.length],
      createdAt: new Date().toLocaleDateString('id-ID'),
    };
    onRegisterAccount(account);
    setFullName('');
    setHandle('');
    setEmail('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!loginIdentifier.trim()) {
      setAuthError('Masukkan email atau username akunmu.');
      return;
    }
    const ok = onLoginAccount(loginIdentifier.trim());
    if (!ok) {
      setAuthError('Akun belum ditemukan. Silakan buat akun baru terlebih dahulu.');
    }
  };

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim() || !memberEmail.trim()) return;
    onAddTeamMember({
      id: `member-${Date.now()}`,
      name: memberName.trim(),
      email: memberEmail.trim().toLowerCase(),
      role: memberRole,
      addedAt: 'Baru saja',
    });
    setMemberName('');
    setMemberEmail('');
    setTeamSuccess(`${memberName.trim()} berhasil diberi akses ke workspace!`);
    window.setTimeout(() => setTeamSuccess(null), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/55 p-4"
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center py-6">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-xl rounded-3xl border border-zinc-200 bg-white p-6 publix-shadow-elevated"
        >
          <div className="mb-5 flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-zinc-950">
                {currentUser ? 'Profil & Akses Tim PUBLIX' : 'Masuk atau Buat Akun PUBLIX'}
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                {currentUser
                  ? 'Kelola identitas akunmu dan undang anggota tim untuk berkolaborasi.'
                  : 'Buat akun atau masuk untuk memunculkan profilmu dan mengelola akses tim.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal akun"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {!currentUser ? (
            <div>
              {/* Tabs: Buat Akun vs Masuk */}
              <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl bg-zinc-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setAuthError(null);
                  }}
                  className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                    authTab === 'register'
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Buat Akun Baru
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setAuthError(null);
                  }}
                  className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                    authTab === 'login'
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Masuk Akun ({savedAccounts.length})
                </button>
              </div>

              {authTab === 'register' ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-800">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Masukkan namamu"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-800">
                        Username / Handle
                      </label>
                      <input
                        type="text"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="@brandkamu"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-800">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-800">
                        Peran di Workspace
                      </label>
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="Contoh: Social Media Lead"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {authError && (
                    <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-xs font-bold text-white hover:bg-zinc-800"
                  >
                    <UserPlus className="h-4 w-4 text-[#F5D76E]" />
                    <span>Buat Akun &amp; Tampilkan Profil</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <form onSubmit={handleLogin} className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-800">
                        Email atau Handle Akun
                      </label>
                      <input
                        type="text"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder="contoh@email.com atau @handle"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                      />
                    </div>
                    {authError && (
                      <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                        {authError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-xs font-bold text-white hover:bg-zinc-800"
                    >
                      <UserCheck className="h-4 w-4 text-[#9BCBF0]" />
                      <span>Masuk ke Workspace</span>
                    </button>
                  </form>

                  {savedAccounts.length > 0 && (
                    <div className="border-t border-zinc-100 pt-3">
                      <p className="mb-2 text-[11px] font-bold text-zinc-500">
                        Akun tersimpan di perangkat ini:
                      </p>
                      <div className="space-y-1.5">
                        {savedAccounts.map((acc) => (
                          <button
                            key={acc.id}
                            type="button"
                            onClick={() => onLoginAccount(acc.email)}
                            className="flex w-full items-center justify-between rounded-xl border border-zinc-200 p-2.5 text-left hover:bg-zinc-50"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-zinc-950"
                                style={{ backgroundColor: acc.avatarColor }}
                              >
                                {acc.name.slice(0, 2).toUpperCase()}
                              </span>
                              <div>
                                <p className="text-xs font-bold text-zinc-900">{acc.name}</p>
                                <p className="text-[11px] text-zinc-500">
                                  {acc.handle} · {acc.email}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-zinc-900">Masuk</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Active User Profile Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-[#FAF9F7] p-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white font-display text-base font-extrabold text-zinc-950 shadow-xs"
                    style={{ backgroundColor: currentUser.avatarColor }}
                  >
                    {currentUser.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <p className="font-display text-base font-extrabold text-zinc-950">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-zinc-600">
                      {currentUser.handle} · {currentUser.role} · {currentUser.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Keluar</span>
                </button>
              </div>

              {/* Team Access Invite Form */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Users className="h-4 w-4 text-zinc-900" />
                  <h3 className="font-display text-sm font-extrabold text-zinc-950">
                    Tambahkan Tim yang Bisa Mengakses Akun
                  </h3>
                </div>

                <form
                  onSubmit={handleInviteMember}
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    required
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="Nama anggota tim"
                    className="sm:col-span-4 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    placeholder="email@tim.com"
                    className="sm:col-span-4 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                  />
                  <select
                    value={memberRole}
                    onChange={(e) => setMemberRole(e.target.value as TeamRole)}
                    className="sm:col-span-2 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Editor">Editor</option>
                    <option value="Reviewer">Reviewer</option>
                  </select>
                  <button
                    type="submit"
                    className="sm:col-span-2 rounded-xl bg-zinc-950 px-3 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                  >
                    Undang
                  </button>
                </form>

                {teamSuccess && (
                  <p className="mt-2 rounded-xl bg-[#A7B77B]/30 px-3 py-2 text-xs font-semibold text-zinc-900">
                    {teamSuccess}
                  </p>
                )}
              </div>

              {/* Team Members List */}
              <div>
                <p className="mb-2 text-xs font-bold text-zinc-500">
                  Anggota dengan akses ({teamMembers.length + 1})
                </p>
                <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                  <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-zinc-900" />
                      <div>
                        <p className="text-xs font-bold text-zinc-900">
                          {currentUser.name} (Kamu)
                        </p>
                        <p className="text-[11px] text-zinc-500">{currentUser.email}</p>
                      </div>
                    </div>
                    <span className="rounded-lg bg-[#F5D76E]/55 px-2.5 py-1 text-[11px] font-bold text-zinc-950">
                      Owner
                    </span>
                  </div>

                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-zinc-900">
                          {member.name}
                        </p>
                        <p className="truncate text-[11px] text-zinc-500">
                          {member.email} · {member.addedAt}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <select
                          aria-label={`Ubah akses ${member.name}`}
                          value={member.role}
                          onChange={(e) =>
                            onUpdateMemberRole(member.id, e.target.value as TeamRole)
                          }
                          className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] font-bold text-zinc-800"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Editor">Editor</option>
                          <option value="Reviewer">Reviewer</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => onRemoveTeamMember(member.id)}
                          aria-label={`Hapus akses ${member.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
