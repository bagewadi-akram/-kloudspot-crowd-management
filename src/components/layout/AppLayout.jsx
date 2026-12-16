import { useEffect, useState } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout({
  children,
  sites,
  selectedSite,
  onSiteChange,
  loadingSites,
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((previous) => !previous);
  };

  useEffect(() => {
    if (!isSidebarOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSidebarOpen]);

  return (
    <div className="dashboard-layout">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {isSidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
        />
      )}

      <main className="dashboard-main">
        <Header
          sites={sites}
          selectedSite={selectedSite}
          onSiteChange={onSiteChange}
          loadingSites={loadingSites}
          onMenuClick={toggleSidebar}
        />

        <div className="dashboard-content">
          {children}
        </div>
      </main>
    </div>
  );
}