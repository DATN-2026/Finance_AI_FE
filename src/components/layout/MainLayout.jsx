import { useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";



const MainLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Reset scroll immediately on route change to avoid pull-up effect.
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
        <main className="app-scrollbar min-h-screen overflow-x-hidden px-4 py-6 sm:px-8">
          <button
            className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl lg:hidden"
            onClick={() => setIsSidebarOpen(true)}
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div className="route-soft-enter w-full max-w-screen-2xl mx-auto" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
