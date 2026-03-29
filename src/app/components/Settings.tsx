import { useState, useRef, useEffect } from "react";
import {
  Settings as SettingsIcon,
  CreditCard,
  Wrench,
  FolderOpen,
  Aperture,
  Search,
  Folder,
  Video,
  ChevronDown,
  Filter,
  Plus,
  Settings2,
  RotateCcw,
  Trash2,
  ChevronRight,
  Check,
  ArrowLeft,
  MoreHorizontal,
  Edit,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Frame1Logo from "../../imports/Frame_1.svg";
import NewAboutLogo from "../../assets/1f5e15f416c7f9585528ca387a5502acee52b8f8.png";
import SearchCategoryIcon from "../../imports/搜索.svg";
import FolderCategoryIcon from "../../imports/文件夹整理.svg";
import FormCategoryIcon from "../../imports/填表格.svg";
import DefaultAgentIcon from "../../assets/60887386bbbc27c0c38ee771c2205d2cda0fc93e.png";
import SettingsMenuIcon from "../../imports/设置.svg";
import ShortcutsMenuIcon from "../../imports/快捷键.svg";
import AdvancedMenuIcon from "../../imports/高级.svg";
import FilesMenuIcon from "../../imports/文件.svg";
import AboutMenuIcon from "../../assets/8b72a6e714cf6d1a2cb75a20a7e3ee82a93f2ab2.png";

type Tab =
  | "general"
  | "shortcuts"
  | "files"
  | "advanced"
  | "about";

export function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>("general");
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex h-full text-[#ebebeb] bg-[#1c1c1c]/90 select-none relative font-sans">
      {/* Header Title & Traffic lights over everything */}
      <div className="absolute top-0 left-0 right-0 h-10 flex items-center drag-region z-10">
        <div className="absolute left-4 flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/20"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/20"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/20"></div>
        </div>
        <div className="w-full text-center text-[12px] font-medium text-gray-400">
          设置
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-[200px] pt-12 pb-4 flex flex-col border-r border-white/[0.08] shrink-0 bg-transparent">
        <div className="px-3 space-y-0.5">
          <SidebarItem
            icon={
              <img
                src={SettingsMenuIcon}
                alt="基础设置"
                className="w-[20px] h-[20px]"
              />
            }
            label="基础设置"
            active={activeTab === "general"}
            onClick={() => setActiveTab("general")}
          />
          <SidebarItem
            icon={
              <img
                src={ShortcutsMenuIcon}
                alt="快捷设置"
                className="w-[20px] h-[20px]"
              />
            }
            label="快捷设置"
            active={activeTab === "shortcuts"}
            onClick={() => setActiveTab("shortcuts")}
          />
          <SidebarItem
            icon={
              <img
                src={AdvancedMenuIcon}
                alt="高级设置"
                className="w-[20px] h-[20px]"
              />
            }
            label="高级设置"
            active={activeTab === "advanced"}
            onClick={() => setActiveTab("advanced")}
          />
          <SidebarItem
            icon={
              <img
                src={FilesMenuIcon}
                alt="文件管理"
                className="w-[20px] h-[20px]"
              />
            }
            label="文件管理"
            active={activeTab === "files"}
            onClick={() => setActiveTab("files")}
          />
          <SidebarItem
            icon={
              <img
                src={AboutMenuIcon}
                alt="关于"
                className="w-[20px] h-[20px]"
              />
            }
            label="关于"
            active={activeTab === "about"}
            onClick={() => setActiveTab("about")}
          />
        </div>

        <div className="mt-8 px-3 space-y-0.5">
          <SidebarItem
            icon={
              <img
                src={SearchCategoryIcon}
                alt="搜资料"
                className="w-[20px] h-[20px]"
              />
            }
            label="搜资料"
          />
          <SidebarItem
            icon={
              <img
                src={FolderCategoryIcon}
                alt="文件夹整理"
                className="w-[20px] h-[20px]"
              />
            }
            label="文件夹整理"
          />
          <SidebarItem
            icon={
              <img
                src={FormCategoryIcon}
                alt="填表格"
                className="w-[20px] h-[20px]"
              />
            }
            label="填表格"
          />
          <SidebarItem
            icon={
              <img
                src={DefaultAgentIcon}
                alt="默认智能体"
                className="w-[20px] h-[20px]"
              />
            }
            label="默认智能体"
          />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 pt-12 pb-4 px-8 overflow-y-auto relative bg-transparent">
        {activeTab === "general" && <GeneralTab />}
        {activeTab === "shortcuts" && (
          <ShortcutsTab
            onOpenModal={() => setShowModal(true)}
          />
        )}
        {activeTab === "files" && <FilesTab />}
        {activeTab === "advanced" && <AdvancedTab />}
        {activeTab === "about" && <AboutTab />}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 transition-opacity">
          <div className="w-[500px] bg-[#222222] border border-white/[0.08] rounded-xl shadow-2xl flex flex-col overflow-hidden">
            <div className="h-10 border-b border-white/[0.08] flex items-center px-4 bg-[#282828]">
              <button
                className="w-6 h-6 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-colors"
                onClick={() => setShowModal(false)}
              >
                <ArrowLeft size={14} />
              </button>
            </div>
            <div className="p-8 space-y-5">
              <div className="flex items-start">
                <div className="w-20 text-[13px] text-gray-300 pt-2">
                  名称
                </div>
                <input
                  className="flex-1 bg-transparent border border-white/[0.08] rounded-md px-3 py-2 text-[13px] text-white focus:outline-none focus:border-white/20"
                  placeholder="请输入提示词名称"
                  autoFocus
                />
              </div>
              <div className="flex items-start">
                <div className="w-20 text-[13px] text-gray-300 pt-2">
                  提示词
                </div>
                <textarea
                  className="flex-1 bg-transparent border border-white/[0.08] rounded-md px-3 py-2 text-[13px] text-white focus:outline-none focus:border-white/20 h-32 resize-none"
                  placeholder="请输入提示词"
                />
              </div>
            </div>
            <div className="h-12 border-t border-white/[0.08] flex items-center justify-end px-4 text-xs text-gray-400 bg-[#282828]">
              <span>保存提示词</span>
              <kbd className="ml-2 bg-white/10 px-1.5 py-0.5 rounded font-sans tracking-widest text-[10px] text-gray-300 border border-white/5">
                ⌘ K
              </kbd>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg cursor-pointer transition-colors text-[13px] ${
        active
          ? "bg-white/10 text-white font-medium"
          : "text-gray-300 hover:bg-white/5"
      }`}
    >
      <div
        className={`flex items-center justify-center shrink-0 w-5 h-5 ${active ? "text-gray-200" : "text-gray-400"}`}
      >
        {icon}
      </div>
      <span className="leading-none mt-[1px]">{label}</span>
    </div>
  );
}

function Switch({
  checked,
  color = "blue",
}: {
  checked: boolean;
  color?: "blue" | "default";
}) {
  const [isOn, setIsOn] = useState(checked);
  return (
    <div
      onClick={() => setIsOn(!isOn)}
      className={`w-9 h-5 rounded-full p-[2px] cursor-pointer transition-colors ${
        isOn
          ? color === "blue"
            ? "bg-[#007AFF]"
            : "bg-[#007AFF]"
          : "bg-gray-600"
      }`}
    >
      <div
        className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
          isOn ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </div>
  );
}

function SettingRow({
  label,
  subLabel,
  right,
  border = true,
  children,
}: {
  label: string;
  subLabel?: string;
  right?: React.ReactNode;
  border?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`p-4 flex items-center justify-between hover:bg-white/[0.02] ${border ? "border-b border-white/[0.05]" : ""}`}
    >
      <div>
        <div className="text-gray-200">{label}</div>
        {subLabel && (
          <div className="text-[11px] text-gray-500 mt-0.5">
            {subLabel}
          </div>
        )}
      </div>
      <div>{right || children}</div>
    </div>
  );
}

function ShortcutRecorder({
  initialValue,
}: {
  initialValue: string;
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [value, setValue] = useState(initialValue);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsRecording(false);
      }
    }

    if (isRecording) {
      document.addEventListener(
        "mousedown",
        handleClickOutside,
      );
    }
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, [isRecording]);

  return (
    <div
      className="relative flex items-center"
      ref={containerRef}
    >
      <kbd
        onClick={() => setIsRecording(true)}
        className={`px-2 py-1 rounded text-[11px] font-sans tracking-widest border cursor-pointer transition-colors ${
          isRecording
            ? "bg-[#007AFF]/20 text-[#007AFF] border-[#007AFF]/30"
            : "bg-white/[0.08] text-gray-300 border-white/5 hover:bg-white/[0.12]"
        }`}
      >
        {value}
      </kbd>

      {isRecording && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+8px)] px-3 py-1.5 bg-[#1e1e1e]/70 backdrop-blur-xl border border-white/10 rounded-md shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200 origin-bottom whitespace-nowrap">
          <div className="text-gray-200 text-xs font-medium tracking-wide">
            Recording...
          </div>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1e1e1e]/70 backdrop-blur-xl border-b border-r border-white/10 rotate-45 overflow-hidden"></div>
        </div>
      )}
    </div>
  );
}

function GeneralTab() {
  return (
    <div className="text-[13px]">
      <div className="bg-white/[0.03] rounded-lg [&>*:first-child]:rounded-t-lg [&>*:last-child]:rounded-b-lg">
        <SettingRow label="开机启动">
          <Switch checked={true} />
        </SettingRow>
        <SettingRow label="在菜单栏显示图标">
          <Switch checked={true} />
        </SettingRow>
        <SettingRow label="显示/隐藏窗口" border={false}>
          <div className="flex items-center space-x-2">
            <ShortcutRecorder initialValue="Alt ⌘ A" />
            <button className="w-6 h-6 rounded bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <RotateCcw size={12} className="text-gray-400" />
            </button>
          </div>
        </SettingRow>
      </div>
    </div>
  );
}

function ShortcutsTab({
  onOpenModal,
}: {
  onOpenModal: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 gap-4">
        <div className="relative flex-1 max-w-[256px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="按名称或别名搜索"
            className="bg-[#1e1e1e] border border-white/[0.08] rounded-md pl-8 pr-4 py-1.5 text-xs text-gray-300 w-full focus:outline-none focus:border-white/20"
          />
        </div>
        <div className="flex items-center space-x-1.5 text-[12px] whitespace-nowrap shrink-0">
          <span className="px-3 py-1 rounded-full bg-white/[0.12] text-gray-200 cursor-pointer">
            全部
          </span>
          <span className="px-3 py-1 rounded-full text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">
            智能体
          </span>
          <span className="px-3 py-1 rounded-full text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">
            提示词
          </span>
          <span className="px-3 py-1 rounded-full text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">
            应用程序
          </span>
          <div className="w-px h-3 bg-white/10 mx-2"></div>
          <Filter
            size={14}
            className="text-gray-400 cursor-pointer hover:text-white mx-1"
          />
          <ChevronDown
            size={14}
            className="text-gray-400 cursor-pointer hover:text-white mx-1"
          />
          <button
            className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 ml-2 transition-colors"
            onClick={onOpenModal}
          >
            <Plus size={14} className="text-gray-300" />
          </button>
        </div>
      </div>

      <div className="text-[12px] flex-1 overflow-auto hide-scrollbar">
        <div className="flex items-center text-gray-500 border-b border-white/[0.08] pb-2 mb-2 px-2 font-medium">
          <div className="w-[180px]">名称</div>
          <div className="w-[100px]">类别</div>
          <div className="w-[100px]">别名</div>
          <div className="flex-1">快捷键</div>
          <div className="w-[40px] text-center">启用</div>
        </div>

        {/* Tree Items */}
        <div className="space-y-1">
          <TreeRow
            icon={
              <div className="w-5 h-5 rounded flex items-center justify-center bg-[#07C160] text-white">
                <Search size={10} className="opacity-0" />
              </div>
            }
            label="微信"
            category="应用程序"
          />
          <TreeRow
            icon={
              <div className="w-5 h-5 rounded flex items-center justify-center bg-[#FF453A] text-white">
                <Search size={10} />
              </div>
            }
            label="文件搜索"
            category="智能体"
            expanded
            hasChildren
          />
          <div className="pl-[10px] space-y-1">
            <TreeRow
              icon={
                <div className="w-5 h-5 rounded flex items-center justify-center bg-[#FF453A] text-white">
                  <Search size={10} />
                </div>
              }
              label="搜文件"
              category="快捷指令"
            />
            <TreeRow
              icon={
                <div className="w-5 h-5 rounded flex items-center justify-center bg-[#FF453A] text-white">
                  <Search size={10} />
                </div>
              }
              label="搜资料"
              category="快捷指令"
            />
          </div>

          <TreeRow
            icon={
              <div className="w-5 h-5 rounded flex items-center justify-center bg-[#0A84FF] text-white">
                <Aperture size={10} />
              </div>
            }
            label="预设提示词"
            category="提示词"
            expanded
            hasChildren
          />
          <div className="pl-[10px] space-y-1">
            <TreeRow
              icon={
                <div className="w-5 h-5 rounded flex items-center justify-center bg-[#0A84FF] text-white">
                  <Aperture size={10} />
                </div>
              }
              label="写文档"
              category="提示词"
              showMoreAction
            />
            <TreeRow
              icon={
                <div className="w-5 h-5 rounded flex items-center justify-center bg-[#0A84FF] text-white">
                  <Aperture size={10} />
                </div>
              }
              label="写资料"
              category="提示词"
              showMoreAction
            />
            <TreeRow
              icon={
                <div className="w-5 h-5 rounded flex items-center justify-center bg-[#0A84FF] text-white">
                  <Aperture size={10} />
                </div>
              }
              label="写论文"
              category="提示词"
              showMoreAction
            />
          </div>

          <TreeRow
            icon={
              <div className="w-5 h-5 rounded flex items-center justify-center bg-[#BF5AF2] text-white">
                <Video size={10} />
              </div>
            }
            label="会议录制"
            category="智能体"
            hasChildren
          />
          <TreeRow
            icon={
              <div className="w-5 h-5 rounded flex items-center justify-center bg-[#0A84FF] text-white">
                <Search size={10} className="opacity-0" />
              </div>
            }
            label="腾讯会议"
            category="应用程序"
          />
          <TreeRow
            icon={
              <div className="w-5 h-5 rounded flex items-center justify-center bg-gray-200 text-[#12B7F5]">
                <Search size={10} className="opacity-0" />
              </div>
            }
            label="QQ"
            category="应用程序"
          />
        </div>
      </div>
    </div>
  );
}

function TreeRow({
  icon,
  label,
  category,
  expanded = false,
  hasChildren = false,
  isHovered = false,
  showMoreAction = false,
}: {
  icon: React.ReactNode;
  label: string;
  category: string;
  expanded?: boolean;
  hasChildren?: boolean;
  isHovered?: boolean;
  showMoreAction?: boolean;
}) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
      }
    }
    if (showMenu) {
      document.addEventListener(
        "mousedown",
        handleClickOutside,
      );
    }
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, [showMenu]);

  return (
    <div
      className={`group flex items-center px-2 py-1.5 rounded-lg cursor-pointer relative ${isHovered ? "bg-white/[0.05]" : "hover:bg-white/[0.05]"}`}
    >
      <div className="w-[180px] flex items-center">
        <div className="flex items-center space-x-2">
          {hasChildren ? (
            expanded ? (
              <ChevronDown
                size={14}
                className="text-gray-400 shrink-0"
              />
            ) : (
              <ChevronRight
                size={14}
                className="text-gray-400 shrink-0"
              />
            )
          ) : showMoreAction ? (
            <div
              className="relative flex items-center justify-center shrink-0 w-3.5"
              ref={menuRef}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(!showMenu);
                }}
                className={`opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-gray-400 hover:text-white ${showMenu ? "opacity-100" : ""}`}
              >
                <MoreHorizontal size={14} />
              </button>

              {showMenu && (
                <div className="absolute left-0 top-full mt-1 w-24 bg-[#2a2a2a] border border-white/10 rounded-md shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150 origin-top-left">
                  <button className="w-full px-3 py-1.5 text-left text-xs text-gray-200 hover:bg-[#007AFF] hover:text-white flex items-center space-x-2">
                    <Edit size={12} />
                    <span>编辑</span>
                  </button>
                  <button className="w-full px-3 py-1.5 text-left text-xs text-[#FF453A] hover:bg-[#FF453A] hover:text-white flex items-center space-x-2">
                    <Trash2 size={12} />
                    <span>删除</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="w-3.5 shrink-0" />
          )}
          {icon}
        </div>
        <span className="ml-2 text-gray-200 truncate">
          {label}
        </span>
      </div>
      <div className="w-[100px] text-gray-400 truncate">
        {category}
      </div>
      <div className="w-[100px] text-gray-500 truncate">
        {hasChildren ? "-" : "添加别名"}
      </div>
      <div className="flex-1 text-gray-500 flex items-center justify-between pr-4">
        <span className="truncate">
          {hasChildren ? "-" : "录制快捷键"}
        </span>
      </div>
      <div className="w-[40px] flex justify-center shrink-0">
        <div className="w-3.5 h-3.5 rounded border border-white/20 bg-white/10 flex items-center justify-center">
          <Check size={10} className="text-gray-200" />
        </div>
      </div>
    </div>
  );
}

function AdvancedTab() {
  return (
    <div className="text-[13px]">
      <div className="mb-2 text-gray-400 px-2">AI 模型</div>
      <div className="bg-white/[0.03] rounded-lg overflow-hidden mb-6">
        <SettingRow
          label="内置模型"
          right={
            <div className="flex items-center space-x-2 text-gray-300 text-[12px] cursor-pointer hover:text-white bg-white/5 px-2 py-1 rounded">
              <Settings2 size={12} />
              <span>GPT-4o mini</span>
              <ChevronDown size={14} />
            </div>
          }
          border={false}
        />
      </div>

      <div className="mb-2 text-gray-400 px-2">网络连接</div>
      <div className="bg-white/[0.03] rounded-lg overflow-hidden mb-6">
        <SettingRow
          label="使用系统网络设置"
          subLabel="自动使用计算机的代理/配置进行网络连接"
          right={<Switch checked={true} />}
        />
        <SettingRow
          label="联网使用"
          subLabel="关闭后将无法使用微信登录、版本更新、资源加载与同步及更多模型服务。"
          right={<Switch checked={true} color="blue" />}
        />

        <div className="p-4 flex items-center justify-between bg-white/[0.01]">
          <div>
            <div className="text-gray-200">
              附加证书颁发机构
            </div>
            <div className="text-[11px] text-gray-500 mt-0.5">
              覆上代证书与对应密钥文件，用于解决安全连接警告、连接失败问题。
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-b border-white/[0.05] flex items-center justify-between hover:bg-white/[0.03] cursor-pointer transition-colors">
          <div>
            <div className="text-gray-200">
              上传 CRT 证书文件
            </div>
            <div className="text-[11px] text-gray-500 mt-0.5">
              支持格式: .crt, .cer
            </div>
          </div>
          <button className="bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1.5 rounded-md text-[12px] transition-colors flex items-center space-x-1 border border-white/5">
            <Plus size={12} />
            <span>选择文件</span>
          </button>
        </div>
        <div className="p-4 flex items-center justify-between hover:bg-white/[0.03] cursor-pointer transition-colors">
          <div>
            <div className="text-gray-200">
              上传 KEY 密钥文件
            </div>
            <div className="text-[11px] text-gray-500 mt-0.5">
              支持格式: .key
            </div>
          </div>
          <button className="bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1.5 rounded-md text-[12px] transition-colors flex items-center space-x-1 border border-white/5">
            <Plus size={12} />
            <span>选择文件</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function FilesTab() {
  return (
    <div className="text-[13px]">
      <div className="mb-2 text-gray-400 px-2">文件下载</div>
      <div className="bg-white/[0.03] rounded-lg overflow-hidden mb-6">
        <div className="p-4 flex items-center justify-between">
          <div>
            <div className="text-gray-200 mb-1">默认文件夹</div>
            <div className="text-[11px] text-gray-500">
              /Users/Admin/Documents/AIAgent_Workspace
            </div>
          </div>
          <button className="bg-white/10 hover:bg-white/20 text-gray-300 px-4 py-1.5 rounded-md text-[12px] transition-colors border border-white/5">
            更改
          </button>
        </div>
      </div>

      <div className="mb-2 text-gray-400 px-2">文件同步</div>
      <div className="bg-white/[0.03] rounded-lg overflow-hidden mb-6">
        <div className="p-4 border-b border-white/[0.05] flex items-center justify-between bg-white/[0.01]">
          <div>
            <div className="text-gray-200 mb-1">同步知识库</div>
            <div className="text-[11px] text-gray-500">
              点击立即同步后会将文件夹里的内容同步到默认知识库中
            </div>
          </div>
          <button className="bg-white/10 hover:bg-white/20 text-gray-300 px-4 py-1.5 rounded-md text-[12px] transition-colors border border-white/5">
            新增
          </button>
        </div>
        <div className="p-4 border-b border-white/[0.05] flex items-center justify-between group hover:bg-white/[0.02]">
          <div className="flex items-center space-x-2 text-gray-300">
            <Folder size={14} className="text-gray-400" />
            <span className="text-[12px]">
              /Users/Admin/Documents/AIAgent_Workspace
            </span>
          </div>
          <button className="w-6 h-6 rounded flex items-center justify-center bg-white/5 hover:bg-white/10 text-gray-400 transition-colors">
            <Trash2 size={12} />
          </button>
        </div>
        <div className="p-4 border-b border-white/[0.05] flex items-center justify-between group hover:bg-white/[0.02]">
          <div className="flex items-center space-x-2 text-gray-300">
            <Folder size={14} className="text-gray-400" />
            <span className="text-[12px]">
              /Users/Admin/Documents/AIAgent
            </span>
          </div>
          <button className="w-6 h-6 rounded flex items-center justify-center bg-white/5 hover:bg-white/10 text-gray-400 transition-colors">
            <Trash2 size={12} />
          </button>
        </div>
        <div className="p-4 flex items-center justify-between bg-black/20">
          <div className="text-[11px] text-gray-500">
            上次同步: 今天 09:30
          </div>
          <button className="bg-white/10 hover:bg-white/20 text-gray-300 px-4 py-1.5 rounded-md text-[12px] transition-colors border border-white/5">
            立即同步
          </button>
        </div>
      </div>
    </div>
  );
}

function AboutTab() {
  return (
    <div className="text-[13px] max-w-2xl mx-auto">
      <div className="flex flex-col items-center justify-center pt-8 pb-12">
        <div className="mb-4 flex justify-center items-center">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <ImageWithFallback
              src={NewAboutLogo}
              alt="App Logo"
              className="w-full h-full object-contain drop-shadow-lg"
            />
            <div className="absolute inset-0 bg-[#41E1BA] blur-2xl opacity-10"></div>
          </div>
        </div>
        <div className="text-xl font-medium text-white mb-1.5 tracking-wide">
          玄鉴·AI助理
        </div>
        <div className="text-[12px] text-gray-400 mb-4">
          v0.10.0.0
        </div>
        <div className="text-[11px] text-gray-600 text-center leading-relaxed">
          ©Technologies Ltd.
          <br />
          2019-2026. All Rights Reserved.
        </div>
      </div>

      <div className="bg-white/[0.03] rounded-lg overflow-hidden mb-6">
        <SettingRow
          label="系统更新"
          right={
            <div className="flex items-center space-x-4">
              <span className="text-gray-500 text-[12px]">
                已是最新版
              </span>
              <button className="bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded text-[12px] border border-white/5">
                检查更新
              </button>
            </div>
          }
        />
        <SettingRow
          label="智能硬件更新"
          right={
            <div className="flex items-center space-x-4">
              <span className="text-gray-500 text-[12px]">
                当前硬件: Spark1
              </span>
              <button className="bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded text-[12px] border border-white/5">
                立即更新
              </button>
            </div>
          }
        />
        <div className="border-b border-white/[0.05]">
          <div className="p-4 flex items-center justify-between hover:bg-white/[0.02] cursor-pointer transition-colors">
            <div className="flex items-center space-x-2 text-gray-200">
              <span>智能体模型管理</span>
              <ChevronDown
                size={14}
                className="text-gray-500"
              />
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-[12px]">
                有 1 个待更新
              </span>
              <button className="bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded text-[12px] border border-white/5">
                全部更新
              </button>
            </div>
          </div>
          <div className="bg-black/20 pl-4 pr-4 py-2 space-y-1 border-t border-white/5">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 rounded bg-[#FF453A]/20 flex items-center justify-center text-[#FF453A]">
                  <Search size={12} />
                </div>
                <span className="text-gray-300 text-[12px]">
                  文件搜索
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-500 text-[11px]">
                  发现新版本: v1.3.1
                </span>
                <button className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded text-[11px] border border-white/5 transition-colors">
                  立即更新
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 rounded bg-[#BF5AF2]/20 flex items-center justify-center text-[#BF5AF2]">
                  <Video size={12} />
                </div>
                <span className="text-gray-300 text-[12px]">
                  会议录制
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600 text-[11px]">
                  已是最新版本
                </span>
                <button className="bg-white/5 text-gray-600 px-3 py-1 rounded text-[11px] cursor-not-allowed border border-white/5">
                  立即更新
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}