import { useNavigate } from "react-router";
import { Search, Compass, Search as SearchIcon, FileDigit, Speech, Store, Image as ImageIcon, Clipboard, Globe, Command, Layers } from "lucide-react";
import { useState, useEffect } from "react";

export function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  // Handle Tab key to go to AI
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        navigate("/ai");
      }
      if ((e.metaKey || e.ctrlKey) && e.key === ",") {
        e.preventDefault();
        navigate("/settings");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  return (
    <div className="flex flex-col h-full text-[#ebebeb] bg-black/40">
      {/* Header / Search Input */}
      <div className="flex items-center px-4 h-14 border-b border-white/[0.08] shrink-0 bg-black/20">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索应用和命令..."
          className="flex-1 bg-transparent border-none outline-none text-xl placeholder-gray-500 text-white font-medium"
          autoFocus
        />
        <div 
          className="flex items-center space-x-2 text-sm text-gray-400 cursor-pointer hover:text-white transition-colors"
          onClick={() => navigate("/ai")}
        >
          <span>询问 AI</span>
          <kbd className="font-sans px-1.5 py-0.5 border border-white/20 rounded bg-white/5 text-[10px] leading-none text-gray-400 shadow-sm">Tab</kbd>
        </div>
      </div>

      {/* Main List Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-2 hide-scrollbar">
        {/* Section: Welcome to Raycast */}
        <div className="mb-4">
          <div className="px-2 py-1.5 text-xs font-semibold text-gray-400">欢迎使用 Raycast</div>
          <div className="px-2 py-2.5 bg-white/10 rounded-lg flex items-center group cursor-pointer hover:bg-white/20 transition-colors">
            <div className="w-6 h-6 rounded flex items-center justify-center bg-rose-500/20 text-rose-400 mr-3">
              <Compass size={14} className="transform rotate-45" />
            </div>
            <span className="flex-1 text-sm font-medium">开始提升你的生产力</span>
            <span className="text-gray-400 text-sm ml-2">已完成 9%</span>
            <span className="text-gray-500 text-xs ml-auto">入门指南</span>
          </div>
        </div>

        {/* Section: Recent */}
        <div className="mb-4">
          <div className="px-2 py-1.5 text-xs font-semibold text-gray-400">最近使用</div>
          <ListItem icon={<SearchIcon size={14} className="text-white" />} title="搜索文件" subtitle="文件搜索" type="命令" />
          <ListItem icon={<div className="w-5 h-5 rounded bg-blue-500 flex items-center justify-center"><Speech size={12} className="text-white" /></div>} title="语音控制" subtitle="辅助功能" type="系统设置" />
        </div>

        {/* Section: Suggestions */}
        <div className="mb-4">
          <div className="px-2 py-1.5 text-xs font-semibold text-gray-400">建议</div>
          <ListItem icon={<SearchIcon size={14} className="text-white" />} title="搜索文件" subtitle="文件搜索" type="命令" />
          <ListItem icon={<div className="w-5 h-5 rounded bg-blue-500 flex items-center justify-center"><Speech size={12} className="text-white" /></div>} title="语音控制" subtitle="辅助功能" type="系统设置" />
          <ListItem icon={<div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center"><Store size={12} className="text-white" /></div>} title="商店" subtitle="Raycast" type="命令" />
          <ListItem icon={<div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center"><ImageIcon size={12} className="text-white" /></div>} title="询问 Flux Kontext Pro" subtitle="@flux-kontext" type="AI 扩展" />
          <ListItem icon={<div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center"><Clipboard size={12} className="text-white" /></div>} title="剪贴板历史" subtitle="Raycast" type="命令" />
        </div>

        {/* Section: Commands */}
        <div>
          <div className="px-2 py-1.5 text-xs font-semibold text-gray-400">命令</div>
          <ListItem icon={<div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center"><Globe size={12} className="text-white" /></div>} title="询问浏览器" subtitle="@browser" type="AI 扩展" />
          <ListItem icon={<div className="w-5 h-5 rounded bg-purple-500 flex items-center justify-center"><Command size={12} className="text-white" /></div>} title="我的片段" subtitle="片段" type="命令" />
        </div>
      </div>

      {/* Footer */}
      <div className="h-10 border-t border-white/[0.08] flex items-center px-4 justify-between bg-black/40 shrink-0 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <Layers size={14} className="text-gray-500" />
          <span 
            className="hover:text-white cursor-pointer hover:underline"
            onClick={() => navigate("/settings")}
          >设置 (⌘,)</span>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5">
            <span className="font-medium text-gray-300">打开入门指南</span>
            <kbd className="font-sans px-1 py-0.5 rounded bg-white/10 text-[10px] text-gray-400">↵</kbd>
          </div>
          <div className="w-px h-3 bg-white/10"></div>
          <div className="flex items-center space-x-1.5">
            <span className="font-medium text-gray-300">操作</span>
            <div className="flex space-x-0.5">
              <kbd className="font-sans px-1 py-0.5 rounded bg-white/10 text-[10px] text-gray-400">⌘</kbd>
              <kbd className="font-sans px-1 py-0.5 rounded bg-white/10 text-[10px] text-gray-400">K</kbd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ListItem({ icon, title, subtitle, type }: { icon: React.ReactNode, title: string, subtitle: string, type: string }) {
  return (
    <div className="px-2 py-2 rounded-lg flex items-center group cursor-pointer hover:bg-white/10 transition-colors">
      <div className="w-6 h-6 flex items-center justify-center mr-3">
        {icon}
      </div>
      <span className="text-sm font-medium mr-2">{title}</span>
      <span className="text-gray-400 text-sm">{subtitle}</span>
      <span className="text-gray-500 text-xs ml-auto">{type}</span>
    </div>
  );
}
