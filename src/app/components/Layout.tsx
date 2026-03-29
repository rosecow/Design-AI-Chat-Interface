import { Outlet, useLocation } from "react-router";
import bgImage from "../../assets/8f561f1b478bb38dc216748e62235c4a32c871cf.png";

export function Layout() {
  const location = useLocation();

  // If we are in settings, we might want to tweak the window chrome
  // but Raycast's main window has no title bar, while settings does.
  // I will just render Outlet and let each page define its own header/chrome.
  
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-zinc-900 bg-cover bg-center antialiased font-sans text-slate-200"
      style={{
        backgroundImage: `url('${bgImage}')`,
      }}
    >
      {/* Main Container with glassmorphism */}
      <div 
        className={`${location.pathname === "/settings" ? "w-[850px] h-[580px]" : "w-[800px] h-[506px]"} flex flex-col rounded-xl overflow-hidden shadow-2xl relative transition-all duration-300`}
        style={{
          backgroundColor: "rgba(28, 28, 28, 0.7)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}
