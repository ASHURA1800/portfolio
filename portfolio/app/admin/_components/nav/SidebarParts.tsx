'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useSidebar } from './SidebarContext';

export function SidebarGroup({ label, children }: { label?: string; children: ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <div style={{ marginBottom: '0.25rem' }}>
      <AnimatePresence>
        {label && !collapsed && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#9aa3b4',
              padding: '0 0.75rem',
              marginBottom: '0.25rem',
              marginTop: '0.75rem',
            }}
          >
            {label}
          </motion.p>
        )}
      </AnimatePresence>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {children}
      </div>
    </div>
  );
}

export function SidebarItem({
  href,
  label,
  icon: Icon,
  badge,
  exact = false,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  exact?: boolean;
}) {
  const pathname = usePathname();
  const { collapsed, closeMobile } = useSidebar();
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + '/');

  return (
    <Link
      href={href}
      onClick={closeMobile}
      title={collapsed ? label : undefined}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '0.625rem',
        padding: collapsed ? '0.625rem' : '0.625rem 0.75rem',
        borderRadius: '10px',
        color: active ? '#e3350d' : '#6c7791',
        fontWeight: active ? 600 : 500,
        fontSize: '0.9rem',
        textDecoration: 'none',
        justifyContent: collapsed ? 'center' : 'flex-start',
        transition: 'color 0.15s ease, padding 0.25s var(--admin-ease-out)',
        zIndex: 1,
      }}
    >
      {/* Active pill background - uses Pokemon red */}
      {active && (
        <motion.span
          layoutId="sidebar-active-pill"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '10px',
            background: 'rgba(227, 53, 13, 0.12)',
            border: '2px solid rgba(227, 53, 13, 0.25)',
            zIndex: -1,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
        />
      )}

      <Icon
        size={18}
        strokeWidth={active ? 2.2 : 1.8}
        style={{
          flexShrink: 0,
          color: active ? '#e3350d' : '#9aa3b4',
          transition: 'color 0.15s ease',
        }}
      />

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden', whiteSpace: 'nowrap', flex: 1 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      {badge != null && !collapsed && (
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            padding: '0.125rem 0.5rem',
            borderRadius: '999px',
            background: active ? 'rgba(227, 53, 13, 0.2)' : 'rgba(43, 53, 96, 0.1)',
            color: active ? '#e3350d' : '#6c7791',
            lineHeight: 1.4,
            flexShrink: 0,
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

export function SidebarCollapse({
  label,
  icon: Icon,
  children,
  defaultOpen = false,
}: {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const { collapsed } = useSidebar();
  const [open, setOpen] = useState(defaultOpen);

  if (collapsed) return null;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
          padding: '0.625rem 0.75rem',
          borderRadius: '10px',
          color: '#6c7791',
          fontSize: '0.9rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'color 0.15s ease, background 0.15s ease',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(43, 53, 96, 0.06)';
          (e.currentTarget as HTMLButtonElement).style.color = '#2b3560';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = 'none';
          (e.currentTarget as HTMLButtonElement).style.color = '#6c7791';
        }}
        aria-expanded={open}
      >
        <Icon size={18} strokeWidth={1.8} style={{ flexShrink: 0, color: '#9aa3b4' }} />
        <span style={{ flex: 1 }}>{label}</span>
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.18 }}>
          <ChevronRight size={13} style={{ color: '#9aa3b4' }} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden', paddingLeft: '1.75rem' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingTop: '2px' }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
