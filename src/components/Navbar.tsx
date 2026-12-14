import React, { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck, LogIn, Menu, Users, X } from 'lucide-react';
import { AppSection, NotificationItem, UserAccount } from '../types/publix';
import { PlatformIcon } from './PlatformIcon';
import { PublixLogo } from './PublixLogo';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSelectNotification: (notif: NotificationItem) => void;
  currentUser: UserAccount | null;
  teamCount: number;
  onOpenAuthModal: () => void;
}

const NAV_ITEMS: Array<{ id: AppSection; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'idea-pop', label: 'IDEA POP' },
  { id: 'magic-studio', label: 'MAGIC STUDIO' },
  { id: 'post-plan', label: 'POST & PLAN' },
  { id: 'creative-box', label: 'MY CREATIVE BOX' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  notifications,
  onMarkAllRead,
  onSelectNotification,
  currentUser,
  teamCount,
  onOpenAuthModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (section: AppSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-zinc-200/90 bg-white shadow-sm'
          : 'border-b border-zinc-200/40 bg-white/92'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand Zone: Custom PUBLIX Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="flex shrink-0 items-center rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
          aria-label="PUBLIX Beranda"
        >
          <PublixLogo size="md" />
        </button>

        {/* Center Navigation Links */}
        <nav
          aria-label="Navigasi utama PUBLIX"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                  isActive
                    ? 'text-zinc-950'
                    : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-3 bottom-0.5 left-3 h-[2.5px] rounded-full bg-zinc-900" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Notifications & Plain Auth / Logged-In Profile */}
        <div className="flex shrink-0 items-center gap-2.5">
          {/* Notification Popover */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label={`Notifikasi (${unreadCount} belum dibaca)`}
              aria-expanded={notifOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <Bell className="h-4.5 w-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#F2B8C6] px-1 font-mono-num text-[10px] font-bold text-zinc-950 ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="fixed inset-x-3 top-[68px] z-50 flex max-h-[calc(100vh-88px)] flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-2 publix-shadow-elevated sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-84">
                <div className="flex shrink-0 items-center justify-between px-3 py-2">
                  <span className="font-display text-sm font-bold text-zinc-900">
                    Pengingat Konten
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Tandai dibaca
                    </button>
                  )}
                </div>
                <div className="space-y-1 overflow-y-auto overscroll-contain pr-0.5">
                  {notifications.length === 0 ? (
                    <div className="px-3 py-6 text-center">
                      <p className="text-xs font-semibold text-zinc-700">
                        Belum ada notifikasi pengingat
                      </p>
                      <p className="mt-1 text-[11px] text-zinc-500">
                        {currentUser
                          ? 'Pengingat akan muncul saat Anda menambahkan jadwal konten baru.'
                          : 'Masuk ke profil Anda dan buat jadwal konten terlebih dahulu.'}
                      </p>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <button
                        key={notif.id}
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          onSelectNotification(notif);
                        }}
                        className={`flex w-full items-start gap-2.5 rounded-xl p-2.5 text-left transition-colors hover:bg-zinc-100 ${
                          notif.read ? 'opacity-75' : 'bg-[#9BCBF0]/20'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {notif.platform ? (
                            <PlatformIcon platform={notif.platform} size={18} />
                          ) : (
                            <span className="block h-4 w-4 rounded-full bg-[#F5D76E]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-zinc-900">{notif.title}</p>
                          <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-600">
                            {notif.detail}
                          </p>
                          <p className="mt-1 text-[10px] font-semibold text-zinc-500">
                            {notif.timeAgo} · Klik untuk buka konten
                          </p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Auth / Profile Trigger */}
          {currentUser ? (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-white py-1 pr-3 pl-1.5 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-extrabold text-zinc-950"
                style={{ backgroundColor: currentUser.avatarColor }}
              >
                {currentUser.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="hidden sm:inline max-w-[110px] truncate text-xs font-bold text-zinc-900">
                {currentUser.name}
              </span>
              <span className="hidden md:inline-flex items-center gap-1 rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold text-zinc-600">
                <Users className="h-3 w-3" />
                {teamCount + 1}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5 text-[#F5D76E]" />
              <span>Masuk / Buat Akun</span>
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-white text-zinc-800 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile PUBLIX"
          className="border-t border-zinc-200/80 bg-white px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => handleNavClick('hero')}
              className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                activeSection === 'hero'
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              Beranda PUBLIX
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
