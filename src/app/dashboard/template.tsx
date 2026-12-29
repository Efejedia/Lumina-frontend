'use client';

import { m as motion } from 'framer-motion';

/**
 * Scoped to /dashboard so only the page content fades between sections.
 * The dashboard layout (sidebar, realtime socket) stays mounted across navigation.
 */
export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {children}
    </motion.div>
  );
}
