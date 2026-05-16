import { useEffect, useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import AIAdvisor from "../user/AIAdvisor";

const MainLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  // Floating AI Assistant state
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isAssistantExpanded, setIsAssistantExpanded] = useState(false);

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setIsVisible(true);
  }

  // Smart Header Logic: Hide on Scroll Down, Show on Scroll Up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show if scrolling up or at the very top
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true);
      }
      // Hide if scrolling down and passed a threshold
      else if (currentScrollY > lastScrollY && currentScrollY > 70) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Reset scroll and visibility on route change
  useLayoutEffect(() => {
    const htmlElement = document.documentElement;
    const previousScrollBehavior = htmlElement.style.scrollBehavior;

    htmlElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);

    return () => {
      htmlElement.style.scrollBehavior = previousScrollBehavior;
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="min-h-screen lg:pl-64">
        {/* Mobile-only Smart Header */}
        <header
          className={[
            "sticky top-0 z-30 flex items-center border-b border-outline-variant/10 bg-surface/80 px-4 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden",
            !isVisible || isSidebarOpen ? "-translate-y-full" : "translate-y-0",
          ].join(" ")}
        >
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-low"
            onClick={() => setIsSidebarOpen(true)}
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <span className="ml-3 text-sm font-bold tracking-tight text-primary">
            The Private Vault
          </span>
        </header>

        <main className="app-scrollbar min-h-screen overflow-x-hidden px-4 py-6 sm:px-8 relative">
          <div className="route-soft-enter mx-auto w-full max-w-screen-2xl" key={location.pathname}>
            <Outlet />
          </div>

          {/* Floating AI Assistant Button */}
          {!isAssistantOpen && (
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="fixed bottom-6 right-6 md:bottom-8 md:right-8 text-white px-5 py-3.5 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 font-bold z-40 ai-gradient"
            >
              <span className="material-symbols-outlined">smart_toy</span>
              <span className="hidden sm:inline">AI Assistant</span>
            </button>
          )}

          {/* AI Assistant Popup */}
          {isAssistantOpen && (
            <div
              className={`fixed z-50 pointer-events-none transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
                isAssistantExpanded
                  ? "inset-4 md:top-8 md:right-8 md:bottom-8 md:left-[320px]"
                  : "inset-4 md:top-32 md:right-8 md:bottom-8 md:left-[calc(100%-482px)]"
              }`}
            >
              <div
                className={`h-full rounded-3xl shadow-2xl ai-popup-enter pointer-events-auto flex flex-col transition-all duration-500 ${
                  isAssistantExpanded ? "w-full" : "w-full md:w-[450px]"
                }`}
              >
                <AIAdvisor
                  onClose={() => setIsAssistantOpen(false)}
                  onExpand={() => setIsAssistantExpanded(!isAssistantExpanded)}
                  isExpanded={isAssistantExpanded}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
