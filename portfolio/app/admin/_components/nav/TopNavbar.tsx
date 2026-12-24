'use client';

import { useCallback } from 'react';
import { motion } from 'motion/react';
import { PanelLeft } from 'lucide-react';
import { useSidebar } from './SidebarContext';
import Breadcrumb from './Breadcrumb';
import ProfileDropdown from './ProfileDropdown';
import CommandPalette from './CommandPalette';
import QuickActions from './QuickActions';
import { ThemeToggle } from './ThemeToggle';
import { useScrolled } from './useScrolled';

interface TopNavbarProps {
  userEmail: string;
}

export default function TopNavbar({ userEmail }: TopNavbarProps) {
  const { openMobile } = useSidebar();
  const scrolled = useScrolled('main-content');

  return (
    <header
      className="admin-topbar"
      data-scrolled={scrolled}
      style={{ justifyContent: 'space-between' }}
      aria-label="Admin top navigation"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
        <motion.button
          type="button"
          onClick={openMobile}
          aria-label="Open navigation"
          className="md:hidden"
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.1 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '2.75rem',
            height: '2.75rem',
            margin: '-0.375rem',
            borderRadius: '10px',
            border: 'none',
            background: 'none',
            color: '#6c7791',
            cursor: 'pointer',
            flexShrink: 0,
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <PanelLeft size={18} />
        </motion.button>

        <Breadcrumb />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
        <div className="hidden sm:block">
          <CommandPalette />
        </div>

        <QuickActions />

        <ThemeToggle />

        <ProfileDropdown userEmail={userEmail} />
      </div>
    </header>
  );
}
