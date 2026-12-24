'use client';

import { memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from 'motion/react';
import { useSidebar } from './SidebarContext';
import { SidebarGroup, SidebarItem } from './SidebarParts';
import SidebarFooter from './SidebarFooter';
import { NAV_GROUPS, type NavGroupId } from '@/lib/admin/navigation.config';
import { getGroupedNavRoutes } from '@/lib/admin/route-helpers';
import { drawerBackdropAnimation } from '@/lib/motion';

const GROUPED_ROUTES = getGroupedNavRoutes();
const GROUP_ORDER: NavGroupId[] = ['main', 'content', 'writing'];

interface AdminSidebarProps {
  userEmail: string;
}

const SidebarContent = memo(function SidebarContent({ userEmail }: AdminSidebarProps) {
  const { collapsed } = useSidebar();

  return (
    <div
      className="admin-sidebar"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: collapsed ? 'var(--admin-sidebar-w-collapsed)' : 'var(--admin-sidebar-w)',
        transition: 'width 0.25s var(--admin-ease-out)',
        overflow: 'hidden',
        flexShrink: 0,
        background: 'linear-gradient(180deg, #f0f4f8 0%, #e8eef3 100%)',
        borderRight: '3px solid #2b3560',
      }}
    >
      {/* Trainer Card Header */}
      <Link
        href="/admin"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1.25rem 1rem 1rem',
          textDecoration: 'none',
          flexShrink: 0,
          overflow: 'hidden',
          borderBottom: '2px solid rgba(43, 53, 96, 0.1)',
          background: 'linear-gradient(135deg, #fffef7 0%, #f6f8fa 100%)',
        }}
        aria-label="Admin home"
      >
        {/* Pokeball avatar */}
        <span
          style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #e3350d 0%, #e3350d 50%, white 50%, white 100%)',
            border: '2px solid #2b3560',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            position: 'relative',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
          aria-hidden="true"
        >
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '8px',
              height: '8px',
              background: 'white',
              border: '2px solid #2b3560',
              borderRadius: '50%',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: '2px',
              background: '#2b3560',
              transform: 'translateY(-50%)',
            }}
          />
        </span>
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '1rem',
                  color: '#2b3560',
                  letterSpacing: '-0.01em',
                }}
              >
                Pokédex
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: '#6c7791',
                  fontWeight: 500,
                  marginTop: '2px',
                }}
              >
                Trainer Admin
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>

      {/* Nav scroll area */}
      <nav
        className="admin-scroll-thin"
        aria-label="Admin navigation"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: '0.5rem 0.5rem',
        }}
      >
        {GROUP_ORDER.map((groupId) => {
          const routes = GROUPED_ROUTES[groupId];
          if (!routes?.length) return null;
          return (
            <SidebarGroup key={groupId} label={NAV_GROUPS[groupId] || undefined}>
              {routes.map((route) => (
                <SidebarItem
                  key={route.path}
                  href={route.path}
                  label={route.label}
                  icon={route.icon}
                  exact={route.exact}
                />
              ))}
            </SidebarGroup>
          );
        })}
      </nav>

      <SidebarFooter userEmail={userEmail} />
    </div>
  );
});

export default function AdminSidebar({ userEmail }: AdminSidebarProps) {
  const { mobileOpen, closeMobile } = useSidebar();
  const reduceMotion = useReducedMotion();

  const handleDragEnd = (_e: PointerEvent, info: PanInfo) => {
    const draggedFarEnough = info.offset.x < -80;
    const flickedFast = info.velocity.x < -400;
    if (draggedFarEnough || flickedFast) closeMobile();
  };

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex" style={{ height: '100vh', flexShrink: 0 }}>
        <SidebarContent userEmail={userEmail} />
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              variants={reduceMotion ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } } : drawerBackdropAnimation}
              initial="initial"
              animate="animate"
              exit="exit"
              className="admin-sidebar-overlay md:hidden"
              onClick={closeMobile}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              initial={reduceMotion ? { x: 0 } : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={reduceMotion ? { x: 0 } : { x: '-100%' }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 38 }}
              drag={reduceMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0.35, right: 0 }}
              onDragEnd={handleDragEnd}
              className="md:hidden"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                zIndex: 'var(--z-admin-sidebar)' as unknown as number,
                willChange: 'transform',
                touchAction: 'pan-y',
              }}
            >
              <SidebarContent userEmail={userEmail} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
