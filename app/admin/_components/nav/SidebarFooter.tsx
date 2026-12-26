'use client';

import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useSidebar } from './SidebarContext';

/** Sidebar footer — only holds the collapse toggle. Account email, profile,
 *  password, and sign out live once in the topbar user menu. */
export default function SidebarFooter({ userEmail }: { userEmail: string }) {
  void userEmail;
  const { collapsed, toggleCollapse } = useSidebar();

  return (
    <div
      style={{
        borderTop: '2px solid rgba(43, 53, 96, 0.1)',
        padding: '0.5rem 0.625rem',
        display: 'flex',
        justifyContent: collapsed ? 'center' : 'flex-end',
        background: 'linear-gradient(135deg, #fffef7 0%, #f6f8fa 100%)',
      }}
    >
      <button
        type="button"
        onClick={toggleCollapse}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="hidden md:flex"
        style={{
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
  );
}
