import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowLeft, Box, Sparkles, User, 
  ChevronDown, ChevronRight, CheckCircle2, Loader2, 
  FileText, Download, AlertTriangle, Check, Terminal, FileCode2,
  RefreshCcw, MessageCircle, Music
} from "lucide-react";

export type PartType = 
  | "text" 
  | "reasoning" 
  | "file" 
  | "tool" 
  | "subtask" 
  | "step_start" 
  | "step_finish" 
  | "snapshot" 
  | "patch" 
  | "agent" 
  | "retry" 
  | "compaction" 
  | "action_prompt" 
  | "table";

export interface Part {
  type: PartType;
  content?: any;
}

export interface Message {
  role: "user" | "ai" | "system";
  parts: Part[];
}

const showcaseMessage: Message = {
  role: "ai",
  parts: [
    { type: "step_start", content: "正在收集系统日志与进程状态..." },
    { type: "tool", content: { name: "分析服务器日志文件", status: "success" } },
    { 
      type: "subtask", 
      content: {
        title: "分析堆栈内存快照",
        tasks: [
          { name: "子任务 01: 解析 OOM 日志文件", status: "success" },
          { name: "子任务 02: 定位未释放的对象引用", status: "pending" }
        ]
      }
    },
    { type: "step_finish", content: "分析系统性能并定位异常发生位置" },
    { 
      type: "reasoning", 
      content: {
        title: "思考过程",
        details: "• 读取系统日志文件，发现大量 OutOfMemoryError。\n• 检查快照对象，发现 UserSession 类的实例占据了 80% 的堆内存。此类情况极为罕见，排查后发现是在会话初始化时分配了无上限的缓存区。\n• 确认原因是 SessionManager 中使用静态 Map 存储导致对象无法被垃圾回收。这不仅阻断了 GC 回收进程，还进一步加剧了系统内存峰值告警频发的问题。"
      }
    },
    { type: "text", content: "根据日志分析结果，系统内存溢出（OOM）主要是由于 `UserSession` 对象在缓存中未被及时释放导致的。以下是内存快照的异常片段：" },
    { type: "snapshot", content: "> [Memory Profile]\n> Leak Detected: UserSession[] allocated 2.4GB dynamically.\n> Status: Awaiting Garbage Collection (Blocked)." },
    { type: "agent", content: "已切换至 Coding Agent 修复问题" },
    { type: "file", content: { name: "OOM_Fix_Report.pdf", size: "142 KB" } },
    { type: "retry", content: "代码生成服务响应超时，已自动触发重试 (1/3)" },
    { type: "compaction", content: "因对话历史过长，已自动执行上下文无损压缩" },
    { type: "text", content: "我已经为您生成了修复补丁，主要将静态 `Map` 替换为 `WeakMap` 以允许系统正常回收会话对象：" },
    { 
      type: "patch", 
      content: { 
        file: "src/services/SessionManager.ts", 
        removed: "- private static sessions = new Map<string, UserSession>();", 
        added: "+ private static sessions = new WeakMap<object, UserSession>();" 
      }
    },
    { type: "text", content: "受此改动影响的相关模块如下：" },
    {
      type: "table",
      content: {
        headers: ["模块名称", "依赖文件", "测试状态"],
        rows: [
          ["认证服务", "AuthService.ts", "需要回归测试"],
          ["网关拦截器", "GatewayFilter.ts", "无直接影响"],
          ["用户中心", "UserController.ts", "正常"]
        ]
      }
    },
    {
      type: "action_prompt",
      content: {
        title: "是否自动执行测试并部署？",
        options: [
          "运行单元测试以验证修复",
          "将修改提交到修复分支",
          "忽略修改，查看其他问题"
        ]
      }
    }
  ]
};

function ReasoningRenderer({ content }: { content: any }) {
  const [isOpen, setIsOpen] = useState(true);
  const paragraphs = content.details.split('\n').filter((p: string) => p.trim());

  return (
    <div className="flex flex-col w-full my-1">
      <div 
        className="flex items-center space-x-1.5 cursor-pointer select-none text-gray-400 hover:text-gray-300 w-fit mb-3 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-[14px]">{isOpen ? "已完成思考" : "思考过程"}</span>
        <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? "" : "-rotate-90"}`} />
      </div>

      {isOpen && (
        <div className="flex flex-col">
          {paragraphs.map((p: string, idx: number) => {
            const text = p.replace(/^•\s*/, '').trim();
            return (
              <div key={idx} className="flex">
                <div className="flex flex-col items-center mr-5 w-[15px] shrink-0">
                  <div className="w-[5px] h-[5px] rounded-full bg-gray-500 mt-[10.5px] shrink-0" />
                  <div className="w-[1px] bg-white/10 flex-1 mt-[10px]" />
                </div>
                <div className="text-gray-400 leading-[1.8] text-[14px] pb-3.5 flex-1">
                  {text}
                </div>
              </div>
            );
          })}
          <div className="flex items-center mt-0.5">
            <div className="flex flex-col items-center mr-5 w-[15px] shrink-0">
              <CheckCircle2 size={15} className="text-gray-500 shrink-0" />
            </div>
            <div className="text-gray-400 text-[14px]">
              已完成
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PartRenderer({ part }: { part: Part }) {
  switch (part.type) {
    case "text":
      return <div className="text-gray-300 leading-relaxed text-[14px] tracking-wide mt-1">{part.content}</div>;
    case "reasoning":
      return <ReasoningRenderer content={part.content} />;
    case "tool":
      return (
        <div className="flex items-center space-x-2 bg-white/5 border border-white/5 rounded px-2.5 py-1.5 w-fit">
          <CheckCircle2 size={14} className="text-green-500" />
          <span className="text-xs text-gray-300">{part.content.name}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-400 cursor-pointer hover:bg-white/20 ml-2">查看详情</span>
        </div>
      );
    case "subtask":
      return (
        <div className="space-y-2.5 bg-white/[0.02] border border-white/5 p-3 rounded-lg w-full max-w-md">
          <div className="flex items-center space-x-2">
            <CheckCircle2 size={14} className="text-green-500" />
            <span className="text-[13px] text-gray-300 font-medium">{part.content.title}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-400 cursor-pointer hover:bg-white/20 ml-auto">查看文件</span>
          </div>
          <div className="pl-6 space-y-2">
            {part.content.tasks.map((t: any, idx: number) => (
              <div key={idx} className="flex items-center space-x-2">
                {t.status === "success" ? <Check size={12} className="text-green-500" /> : <Loader2 size={12} className="text-blue-400 animate-spin" />}
                <span className="text-xs text-gray-400">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "step_start":
      return (
        <div className="flex items-center space-x-2 text-gray-400">
          <Loader2 size={14} className="animate-spin" />
          <span className="text-[13px] italic">{part.content}</span>
        </div>
      );
    case "step_finish":
      return (
        <div className="flex items-center space-x-2">
          <CheckCircle2 size={14} className="text-green-500" />
          <span className="text-[13px] text-gray-300">{part.content}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-400 ml-2 cursor-pointer hover:bg-white/20">查看详情</span>
        </div>
      );
    case "snapshot":
      return (
        <div className="bg-[#111] border border-white/10 rounded-lg p-3 font-mono text-xs text-gray-400 whitespace-pre overflow-x-auto">
          {part.content}
        </div>
      );
    case "agent":
      return (
        <div className="flex items-center justify-center space-x-3 my-6">
          <div className="h-px bg-white/10 flex-1"></div>
          <span className="text-[11px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">{part.content}</span>
          <div className="h-px bg-white/10 flex-1"></div>
        </div>
      );
    case "retry":
      return (
        <div className="flex items-center space-x-2 text-yellow-500/90 bg-yellow-500/10 px-3 py-2 rounded-lg text-xs w-fit border border-yellow-500/20">
          <AlertTriangle size={14} />
          <span>{part.content}</span>
        </div>
      );
    case "compaction":
      return (
        <div className="flex items-center justify-center space-x-3 my-6">
          <div className="h-px border-t border-dashed border-[#555]/50 flex-1"></div>
          <span className="text-[12px] text-[#888]">{part.content}</span>
          <div className="h-px border-t border-dashed border-[#555]/50 flex-1"></div>
        </div>
      );
    case "file":
      return (
        <div className="flex items-center space-x-4 bg-white/[0.03] border border-white/10 rounded-lg p-3 hover:bg-white/[0.06] cursor-pointer transition-colors w-fit pr-6">
          <div className="w-10 h-10 rounded bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
            <FileText size={20} />
          </div>
          <div className="flex flex-col mr-6">
            <span className="text-[13px] text-gray-200 font-medium mb-0.5">{part.content.name}</span>
            <span className="text-[11px] text-gray-500">文件大小: {part.content.size}</span>
          </div>
          <div className="pl-4 border-l border-white/10 flex items-center h-full">
            <span className="text-xs text-blue-400 hover:text-blue-300 flex items-center space-x-1">
              <span>下载</span>
              <Download size={12} />
            </span>
          </div>
        </div>
      );
    case "action_prompt":
      return (
        <div className="rounded-xl bg-black/40 w-full max-w-4xl py-2 mt-1 shadow-sm border border-white/[0.05]">
          <div className="flex flex-col">
            {part.content.options.map((opt: string, idx: number) => {
              const isActive = idx === 0;
              return (
                <div key={idx} className={`py-1.5 text-[14px] flex items-start cursor-pointer transition-colors ${isActive ? 'px-4 text-gray-200 space-x-3' : 'pr-4 pl-9 text-gray-500 hover:text-gray-300'}`}>
                  {isActive && (
                    <div className="w-2 flex-shrink-0 pt-[2px] flex justify-end">
                      <span className="text-[#007aff] font-mono font-bold leading-none">{'>'}</span>
                    </div>
                  )}
                  <span className="flex-1 tracking-wide leading-snug">{opt}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    case "table":
      return (
        <div className="border border-white/10 rounded-lg overflow-hidden w-full overflow-x-auto mt-2">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-white/5 text-gray-400">
              <tr>
                {part.content.headers.map((h: string, idx: number) => (
                  <th key={idx} className="px-4 py-2 font-medium border-b border-white/10 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {part.content.rows.map((row: string[], rIdx: number) => (
                <tr key={rIdx} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  {row.map((cell: string, cIdx: number) => (
                    <td key={cIdx} className="px-4 py-2.5">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "patch":
      return (
        <div className="border border-white/10 rounded-lg overflow-hidden font-mono text-xs w-full mt-2 shadow-sm">
          <div className="px-3 py-2 bg-white/[0.04] text-gray-400 border-b border-white/10 flex items-center space-x-2">
            <FileCode2 size={14} />
            <span>{part.content.file}</span>
          </div>
          <div className="flex flex-col bg-[#0d0d0d]">
            <div className="px-4 py-1.5 bg-red-500/10 text-red-400 flex">
              <span className="w-6 text-red-500/50 select-none">-</span>
              {part.content.removed.replace(/^- /, "")}
            </div>
            <div className="px-4 py-1.5 bg-green-500/10 text-green-400 flex">
              <span className="w-6 text-green-500/50 select-none">+</span>
              {part.content.added.replace(/^\+ /, "")}
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function AI() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  // Start with chatting mode active to show the 14 styles immediately
  const [isChatting, setIsChatting] = useState(true);
  
  // Prepopulate with a rich conversation showing all 14 parts
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "user", 
      parts: [{ type: "text", content: "帮我整理一下文件" }] 
    },
    {
      role: "ai",
      parts: [
        { type: "text", content: "好的，请告诉我需要整理的范围。你可以通过以下三种方式定位：" },
        { type: "action_prompt", content: {
            options: [
              "唤起系统文件夹选择器（按 Enter）",
              "直接粘贴完整路径（Cmd+V）",
              "输入大致位置（如：桌面、D 盘下载目录）"
            ]
        }}
      ]
    },
    { 
      role: "user", 
      parts: [{ type: "text", content: "帮我分析系统内存溢出的问题，并提供修复方案。展示你所有的 AI 样式能力。" }] 
    },
    showcaseMessage
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        navigate("/");
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [navigate]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && query.trim()) {
      setIsChatting(true);
      const newMessages = [...messages, { role: "user" as const, parts: [{ type: "text" as const, content: query }] }];
      setMessages(newMessages);
      setQuery("");
      
      // Mock simple text response for subsequent queries
      setTimeout(() => {
        setMessages(prev => [
          ...prev, 
          { 
            role: "ai", 
            parts: [{ type: "text", content: "收到你的新指令。我将继续为你提供支持。" }]
          }
        ]);
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col h-full text-white bg-black/40">
      {/* Header / Search Input */}
      <div className="flex items-center px-4 h-14 border-b border-white/[0.08] shrink-0 bg-black/20">
        <button 
          onClick={() => navigate("/")}
          className="mr-3 p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex-shrink-0"
        >
          <ArrowLeft size={18} />
        </button>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isChatting ? "发送消息给 AI..." : "向 AI 询问任何问题..."}
          className="flex-1 bg-transparent border-none outline-none text-lg placeholder-gray-500 text-white font-medium"
          autoFocus
        />
        <div 
          className="flex items-center space-x-2 text-sm text-gray-400 cursor-pointer hover:text-white transition-colors"
          onClick={() => navigate("/")}
        >
          <span>退出对话</span>
          <kbd className="font-sans px-1.5 py-0.5 border border-white/20 rounded bg-white/5 text-[10px] leading-none text-gray-400 shadow-sm">esc</kbd>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {!isChatting ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <h1 className="text-3xl font-bold mb-2 tracking-tight text-[#f1f1f1]">问任何问题</h1>
            <p className="text-gray-400 mb-8 text-sm">输入 @ 使用 AI 扩展</p>

            <div className="flex items-center justify-center space-x-3 gap-y-3 flex-wrap max-w-[400px]">
              <div className="w-10 h-10 rounded-xl bg-[#006A4E]/30 flex items-center justify-center text-[#00E5FF] shadow-inner ring-1 ring-white/10 hover:ring-white/30 cursor-pointer transition-all">
                <RefreshCcw size={20} />
              </div>
              <div className="w-10 h-10 rounded-xl bg-white flex flex-col items-center justify-center shadow-inner cursor-pointer hover:opacity-80 transition-all text-black leading-none">
                <span className="text-[8px] font-bold tracking-widest text-gray-500">FEB</span>
                <span className="text-sm font-bold mt-0.5">26</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F0353F] flex items-center justify-center text-white shadow-inner ring-1 ring-white/10 cursor-pointer hover:ring-white/30 transition-all">
                <span className="font-serif font-bold text-xl">T</span>
              </div>
              
              <div className="w-12 h-12 rounded-2xl bg-[#FF003C]/20 border border-[#FF003C]/50 flex items-center justify-center shadow-[0_0_20px_rgba(255,0,60,0.3)] cursor-pointer hover:bg-[#FF003C]/30 transition-all relative group overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#FF003C] to-transparent opacity-20 group-hover:opacity-40 transition-opacity"></div>
                 <Sparkles className="text-[#FF003C] drop-shadow-[0_0_8px_rgba(255,0,60,0.8)]" size={24} />
              </div>

              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-inner ring-1 ring-white/10 cursor-pointer hover:opacity-80 transition-all">
                <MessageCircle className="text-black" size={20} />
              </div>
              <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white shadow-inner ring-1 ring-white/10 cursor-pointer hover:ring-white/30 transition-all relative overflow-hidden">
                 <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,rgba(255,255,255,0.1)_2px,rgba(255,255,255,0.1)_4px)]"></div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#1DB954]/20 flex items-center justify-center text-[#1DB954] shadow-inner ring-1 ring-white/10 hover:ring-white/30 cursor-pointer transition-all">
                <Music size={20} />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-8 hide-scrollbar pb-12">
            {messages.map((msg, i) => (
              <div key={i} className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`flex flex-col w-full max-w-4xl ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  
                  {/* Content Parts without Avatars */}
                  {msg.role === "user" ? (
                    <div className="py-2.5 px-4 rounded-xl text-[14px] leading-relaxed bg-white/[0.1] text-gray-100 border border-white/[0.05] shadow-sm inline-block max-w-[80%]">
                      {msg.parts.map(p => p.content).join(" ")}
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-3 w-full text-gray-200">
                      {msg.parts.map((part, idx) => (
                        <PartRenderer key={idx} part={part} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="h-10 border-t border-white/[0.08] flex items-center px-4 justify-between bg-black/40 shrink-0 text-xs text-gray-400">
        <div className="flex items-center space-x-2 cursor-pointer hover:text-white transition-colors">
          <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
            <User size={12} className="text-gray-400" />
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5">
            <span className="font-medium text-gray-300">发送消息</span>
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