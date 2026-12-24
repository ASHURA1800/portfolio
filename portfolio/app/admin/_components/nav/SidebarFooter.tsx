'use client';

import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useSidebar } from './SidebarContext';

interface SidebarFooterProps {
  userEmail: string;
}

export default function SidebarFooter({ userEmail }: SidebarFooterProps) {
  const { collapsed, toggleCollapse } = useSidebar();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const initials = userEmail.slice(0, 2).toUpperCase();

  return (
    <div
      style={{
        borderTop: '2px solid rgba(43, 53, 96, 0.1)',
        padding: '0.75rem 0.625rem 0.625rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.375rem',
        background: 'linear-gradient(135deg, #fffef7 0%, #f6f8fa 100%)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
          padding: '0.375rem 0.25rem',
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        {/* Pokeball avatar */}
        <span
          style={{
            width: '2rem',
            height: '2rem',
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #e3350d 0%, #e3350d 50%, white 50%, white 100%)',
            border: '2px solid #2b3560',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            position: 'relative',
          }}
          aria-hidden="true"
        >
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '6px',
              height: '6px',
              background: 'white',
              border: '1px solid #2b3560',
              borderRadius: '50%',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: '1px',
              background: '#2b3560',
              transform: 'translateY(-50%)',
            }}
          />
        </span>

        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                fontSize: '0.75rem',
                color: '#6c7791',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                flex: 1,
                minWidth: 0,
                fontWeight: 500,
              }}
            >
              {userEmail}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '0.25rem',
          justifyContent: collapsed ? 'center' : 'space-between',
        }}
      >
        <button
          type="button"
          onClick={handleLogout}
          title="Sign out"
          aria-label="Sign out"
          style={{
            flex: collapsed ? undefined : 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.375rem',
            padding: '0.5rem 0.625rem',
            borderRadius: '10px',
            border: 'none',
            background: 'none',
            color: '#6c7791',
            fontSize: '0.8rem',
            cursor: 'pointer',
            transition: 'color 0.15s, background 0.15s',
            fontWeight: 500,
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.color = '#e3350d';
            el.style.background = 'rgba(227, 53, 13, 0.08)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.color = '#6c7791';
            el.style.background = 'none';
          }}
        >
          <LogOut size={14} />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.18 }}
                style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
              >
                Sign out
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          type="button"
          onClick={toggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden md:flex"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '2rem',
            height: '2rem',
            borderRadius: '10px',
            border: 'none',
            background: 'none',
            color: '#6c7791',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'color 0.15s, background 0.15s',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.color = '#2b3560';
            el.style.background = 'rgba(43, 53, 96, 0.06)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.color = '#6c7791';
            el.style.background = 'none';
          }}
        >
          {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
        </button>
      </div>
    </div>
  );
}
