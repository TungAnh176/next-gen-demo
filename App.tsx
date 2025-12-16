import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Settings as SettingsIcon, Calendar, ListVideo, Zap, User as UserIcon, LogOut, CheckSquare, FolderOpen, PieChart, Bookmark, ChevronDown } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import MeetingDetail from './pages/MeetingDetail';
import Settings from './pages/Settings';
import Meetings from './pages/Meetings';
import Tasks from './pages/Tasks';
import LiveMeeting from './pages/LiveMeeting';
import AIChatWidget from './components/AIChatWidget';
import MeetingModal from './components/MeetingModal';
import { AICommand } from './types';
import { MeetingProvider } from './context/MeetingContext';

// Helper function to trigger driver.js
const triggerDriver = (elementId: string) => {
  if (!elementId || !window.driver) return;

  const driverFn = typeof window.driver === 'function' 
    ? window.driver 
    : window.driver.driver;

  if (typeof driverFn === 'function') {
    const driverObj = driverFn({
      showProgress: false,
      steps: [
        { 
          element: `[data-ai-id="${elementId}"]`, 
          popover: { 
            title: 'Đây rồi!', 
            description: 'AI đã tìm thấy phần tử này cho bạn.',
            side: "left", 
            align: 'start' 
          } 
        }
      ]
    });
    driverObj.drive();
  }
};

// Helper component to handle navigation via commands outside of router context
const CommandDispatcher: React.FC<{ 
  command: AICommand | null, 
  onProcessed: () => void,
  openModal: (data?: any) => void
}> = ({ command, onProcessed, openModal }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingHighlight, setPendingHighlight] = useState<string | null>(null);

  // Effect to handle incoming commands
  useEffect(() => {
    if (!command) return;

    const execute = async () => {
      switch (command.intent) {
        case 'NAVIGATE':
          if (command.targetId && location.pathname !== command.targetId) {
            navigate(command.targetId);
          }
          break;
          
        case 'OPEN_MODAL':
           if (command.targetId === 'meeting_form_modal') {
             openModal(command.payload);
           }
           break;

        case 'HIGHLIGHT':
          const targetPage = command.payload?.page;
          const currentPath = location.pathname;
          
          if (targetPage && targetPage !== currentPath) {
            // Case: Element is on another page. Navigate first.
            setPendingHighlight(command.targetId || null);
            navigate(targetPage);
          } else {
            // Case: Element is on current page. Highlight immediately.
            triggerDriver(command.targetId || '');
          }
          break;
      }
      onProcessed();
    };

    execute();
  }, [command, navigate, location, openModal, onProcessed]);

  // Effect to handle delayed highlighting after navigation
  useEffect(() => {
    if (pendingHighlight) {
      // Small delay to ensure the DOM has updated after navigation
      const timer = setTimeout(() => {
        triggerDriver(pendingHighlight);
        setPendingHighlight(null);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, pendingHighlight]);

  return null;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  
  // Reference style: Active state has a subtle background or bold text
  const isActive = (path: string) => location.pathname === path 
    ? 'text-slate-900 font-bold bg-white shadow-sm' 
    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors font-medium';

  // Do not show sidebar on Live Meeting mode for immersion
  const isLiveMode = location.pathname.includes('/live/');

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 relative overflow-hidden transition-colors duration-500">
       {/* Global Background Mesh Gradients - Updated to match LiveMeeting feel while keeping some dashboard warmth */}
       <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Top Right - Subtle Warmth */}
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-orange-100/40 blur-[150px]" />
          {/* Bottom Left - Cool/Professional */}
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100/40 blur-[120px]" />
          {/* Center/Top - Hint of Purple */}
          <div className="absolute top-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-indigo-100/20 blur-[100px]" />
      </div>

      {/* Sidebar */}
      {!isLiveMode && (
        <aside className="w-64 fixed h-full z-20 hidden md:flex flex-col p-6 overflow-y-auto scrollbar-hide">
          {/* Logo */}
          <div className="mb-10 px-2 flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
               <Zap size={18} fill="currentColor" />
            </div>
            <span className="font-bold text-lg">NextGen Office</span>
          </div>

          <nav className="space-y-8 flex-1">
             {/* Main Menu */}
             <div className="space-y-2">
                <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Menu Chính</p>
                <Link to="/" className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${isActive('/')}`}>
                  <LayoutDashboard size={20} />
                  Tổng quan
                </Link>
                 {/* Sub-items simulation */}
                 {location.pathname === '/' && (
                    <div className="pl-10 space-y-2 text-sm text-slate-400">
                        <p className="hover:text-slate-600 cursor-pointer">Hoạt động</p>
                        <p className="hover:text-slate-600 cursor-pointer">Thống kê</p>
                    </div>
                 )}

                <Link to="/meetings" className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm transition-all ${isActive('/meetings')}`}>
                  <div className="flex items-center gap-3">
                    <ListVideo size={20} />
                    Cuộc họp
                  </div>
                </Link>

                <Link to="/tasks" className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm transition-all ${isActive('/tasks')}`}>
                  <div className="flex items-center gap-3">
                    <CheckSquare size={20} />
                    Công việc
                  </div>
                  <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm shadow-red-200">5</span>
                </Link>

                <div className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors`}>
                  <FolderOpen size={20} />
                  Tài liệu
                </div>
                
                 <div className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors`}>
                  <Bookmark size={20} />
                  Đã lưu
                </div>
             </div>

             {/* Recent Messages */}
             <div className="space-y-4">
                 <div className="flex items-center justify-between px-3">
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tin nhắn gần đây</p>
                     <ChevronDown size={14} className="text-slate-400"/>
                 </div>
                 <div className="space-y-1">
                    {[
                        { name: 'Hoàng Nam', img: 'https://i.pravatar.cc/150?u=erik' },
                        { name: 'Minh Thư', img: 'https://i.pravatar.cc/150?u=arthur' },
                        { name: 'Ngọc Lan', img: 'https://i.pravatar.cc/150?u=emily' }
                    ].map((user, i) => (
                        <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 cursor-pointer transition-colors group">
                             <img src={user.img} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-slate-200 group-hover:border-white transition-colors"/>
                             <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900">{user.name}</span>
                        </div>
                    ))}
                 </div>
             </div>
             
             <div className="pt-4">
                 <Link to="/settings" className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${isActive('/settings')}`}>
                  <SettingsIcon size={20} />
                  Cài đặt
                </Link>
             </div>
          </nav>

        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${!isLiveMode ? 'md:ml-64' : 'p-0'} overflow-x-hidden relative z-10`}>
         {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [activeCommand, setActiveCommand] = useState<AICommand | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState<any>(undefined);

  const handleAICommand = (cmd: AICommand) => {
    setActiveCommand(cmd);
  };

  const openModal = (data?: any) => {
    setModalData(data);
    setIsModalOpen(true);
  };

  return (
    <MeetingProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard onOpenNewMeeting={() => openModal()} />} />
            <Route path="/meetings" element={<Meetings onOpenNewMeeting={() => openModal()} />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/meeting/:id" element={<MeetingDetail />} />
            <Route path="/live/:id" element={<LiveMeeting />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>

          {/* Global Components */}
          <CommandDispatcher 
            command={activeCommand} 
            onProcessed={() => setActiveCommand(null)} 
            openModal={openModal}
          />
          
          <MeetingModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            initialData={modalData}
          />
          
          <AIChatWidget onCommand={handleAICommand} />
        </Layout>
      </HashRouter>
    </MeetingProvider>
  );
};

export default App;