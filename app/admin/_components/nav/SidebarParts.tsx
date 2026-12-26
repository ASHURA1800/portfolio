'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSidebar } from './SidebarContext';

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
