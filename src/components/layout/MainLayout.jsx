import { useEffect, useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";

const MainLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [prevPathname, setPrevPathname] = useState(location.pathname);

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
            !isVisible || isSidebarOpen ? "-translate-y-full" : "translate-y-0"
          ].join(" ")}
        >
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-low"
            onClick={() => setIsSidebarOpen(true)}
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <span className="ml-3 text-sm font-bold tracking-tight text-primary">The Private Vault</span>
        </header>

        <main className="app-scrollbar min-h-screen overflow-x-hidden px-4 py-6 sm:px-8">
          <div className="route-soft-enter mx-auto w-full max-w-screen-2xl" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
