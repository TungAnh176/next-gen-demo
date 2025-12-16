import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, Video, Monitor, PhoneOff, Users, Pause, Circle, Send, MessageSquare, LayoutGrid, ChevronRight, MoreHorizontal, X, StopCircle } from 'lucide-react';
import { useMeetings } from '../context/MeetingContext';

const LiveMeeting: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMeetingById, transcripts, activePoll, votePoll, createPoll, endMeeting } = useMeetings();
  
  const meeting = id ? getMeetingById(id) : undefined;
  const transcriptList = (id && transcripts[id]) || [];

  const [isRecording, setIsRecording] = useState(true);
  const [activeTab, setActiveTab] = useState<'transcript' | 'polls'>('transcript');
  const [timer, setTimer] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar state

  // Soundwave animation
  const [bars, setBars] = useState<number[]>(new Array(24).fill(10));

  useEffect(() => {
    if (!meeting) return;
    
    // Timer interval
    const interval = setInterval(() => {
      setTimer(t => t + 1);
    }, 1000);

    // Soundwave interval
    const soundInterval = setInterval(() => {
        if(isRecording) {
            setBars(prev => prev.map(() => Math.floor(Math.random() * 40) + 10));
        } else {
            setBars(new Array(24).fill(4));
        }
    }, 100);

    return () => {
        clearInterval(interval);
        clearInterval(soundInterval);
    }
  }, [meeting, isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndMeeting = () => {
      if(id) endMeeting(id);
      navigate(`/meeting/${id}`);
  };

  if (!meeting) return null;

  return (
    <div className="h-screen w-full overflow-hidden bg-slate-50 relative selection:bg-indigo-100 selection:text-indigo-900 font-sans text-slate-800">
      
      {/* --- Ambient Mesh Gradients (Matching Dashboard) --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-orange-100/40 blur-[150px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100/40 blur-[120px]" />
          <div className="absolute top-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-indigo-100/20 blur-[100px]" />
      </div>

      {/* --- Header --- */}
      <header className="absolute top-4 left-4 right-4 h-16 px-6 z-20 flex items-center justify-between bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors flex-shrink-0">
             <ChevronRight className="rotate-180" size={20} />
          </button>
          <div className="min-w-0 flex flex-col">
             <h1 className="font-bold text-slate-900 leading-tight truncate text-sm md:text-base">{meeting.title}</h1>
             <div className="flex items-center gap-2 text-xs font-medium text-slate-500 truncate mt-0.5">
                <span className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="hidden xs:inline text-red-600 font-bold uppercase tracking-wider text-[10px]">Trực tiếp</span>
                </span>
                <span className="text-slate-300">|</span>
                <span className="truncate">{meeting.participants.split(',').length} Thành viên</span>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
             <div className="bg-slate-100/50 border border-white/50 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-inner">
                 <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-400'}`}></div>
                 <span className="text-sm font-mono font-bold text-slate-700">{formatTime(timer)}</span>
             </div>
             
             <div className="hidden md:flex -space-x-2">
                 {meeting.participants.split(',').slice(0, 3).map((p, i) => (
                     <div key={i} className="w-9 h-9 rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center text-xs font-bold text-slate-600 bg-gradient-to-br from-slate-50 to-slate-200" title={p}>
                         {p.trim()[0]}
                     </div>
                 ))}
                 {meeting.participants.split(',').length > 3 && (
                     <div className="w-9 h-9 rounded-full bg-indigo-50 border-2 border-white shadow-sm flex items-center justify-center text-xs font-bold text-indigo-600">
                         +{meeting.participants.split(',').length - 3}
                     </div>
                 )}
             </div>
        </div>
      </header>

      {/* --- Main Layout --- */}
      <div className="flex h-full pt-24 pb-4 px-4 gap-4 z-10 relative">
        
        {/* Left: Agenda (Hidden on Mobile/Tablet) */}
        <aside className="w-80 bg-white/70 backdrop-blur-xl border border-white/60 rounded-[32px] flex flex-col hidden lg:flex shadow-sm">
            <div className="p-6">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
                    <LayoutGrid size={14} /> Chương trình
                </h3>
                <div className="space-y-4 relative">
                     {/* Connector Line */}
                     <div className="absolute left-[11px] top-3 bottom-3 w-px bg-slate-200/60 -z-10"></div>
                     
                    {meeting.agenda?.split('\n').map((item, idx) => (
                        <div key={idx} className="group flex items-start gap-3">
                            <div className={`mt-1.5 relative z-10 w-6 h-6 rounded-full flex items-center justify-center border-[3px] transition-all duration-300
                                ${idx === 0 
                                    ? 'bg-white border-indigo-500 shadow-md scale-110' 
                                    : 'bg-slate-100 border-slate-200 group-hover:border-slate-300'}`}>
                                {idx === 0 && <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>}
                            </div>
                            <div className={`flex-1 p-3 rounded-2xl text-sm font-medium transition-all duration-300
                                ${idx === 0 
                                    ? 'bg-white shadow-sm text-slate-900 border border-white/60' 
                                    : 'text-slate-500 hover:bg-white/40'}`}>
                                {item.replace(/^- /, '')}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="mt-auto p-6">
                <div className="bg-indigo-50/80 backdrop-blur-sm rounded-2xl p-4 border border-indigo-100 text-indigo-900">
                    <p className="text-xs font-bold mb-1 flex items-center gap-1"><Monitor size={12}/> AI Insight</p>
                    <p className="text-xs opacity-80 leading-relaxed">
                        Chủ đề "Design System" đang lố 5 phút. Đề xuất chuyển sang mục tiếp theo.
                    </p>
                </div>
            </div>
        </aside>

        {/* Center: Stage */}
        <main className="flex-1 flex flex-col relative overflow-hidden bg-white/40 backdrop-blur-md rounded-[32px] border border-white/40 shadow-sm">
            
            {/* Visualizer Area */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 pb-32 overflow-y-auto">
                 
                 {/* Speaker Avatar with Gradient Ring */}
                 <div className="mb-10 relative">
                     <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-300 to-purple-300 blur-2xl opacity-50 animate-pulse"></div>
                     <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-white to-slate-50 p-1.5 shadow-2xl ring-1 ring-white/60">
                         <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center text-3xl font-bold text-slate-700 relative overflow-hidden">
                             <span className="relative z-10">SD</span>
                         </div>
                         
                         <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 backdrop-blur-xl px-4 py-1.5 rounded-full text-xs font-bold text-slate-800 shadow-lg border border-white/60 flex items-center gap-2">
                             <Mic size={12} className="text-indigo-500" />
                             Sarah (Đang nói)
                         </div>
                     </div>
                 </div>

                 {/* Modern Soundwave */}
                 <div className="flex items-center gap-1.5 h-16">
                    {bars.map((height, i) => (
                        <div 
                            key={i} 
                            style={{ 
                                height: `${height * (window.innerWidth < 768 ? 1 : 1.5)}px`,
                                opacity: Math.max(0.3, height / 50) 
                            }} 
                            className="w-1.5 rounded-full bg-slate-800 transition-all duration-150 ease-out"
                        ></div>
                    ))}
                 </div>
                 
                 {/* Live Transcript Bubble */}
                 <div className="mt-12 w-full max-w-xl mx-auto px-4">
                    <div className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-sm rounded-3xl p-6 text-center transition-all duration-500">
                         {transcriptList.length > 0 ? (
                             <div className="animate-in fade-in slide-in-from-bottom-2">
                                 <p className="text-lg font-medium text-slate-800 leading-relaxed">
                                     "{transcriptList[transcriptList.length-1].text}"
                                 </p>
                                 <p className="mt-3 text-xs font-bold text-indigo-500 uppercase tracking-widest opacity-80">
                                    {transcriptList[transcriptList.length-1].speaker}
                                 </p>
                             </div>
                         ) : (
                             <div className="flex flex-col items-center gap-3 text-slate-400">
                                <div className="flex gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wide">Đang lắng nghe...</span>
                             </div>
                         )}
                    </div>
                 </div>
            </div>

            {/* Floating Dock Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 w-[90%] md:w-auto max-w-lg">
                <div className="flex items-center justify-between md:justify-center gap-3 p-2.5 bg-white/90 backdrop-blur-2xl border border-white/60 shadow-[0_20px_40px_rgba(0,0,0,0.1)] rounded-full transition-all">
                    <button className="p-4 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-800 hover:text-white transition-colors">
                        <Mic size={20}/>
                    </button>
                    <button className="p-4 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-800 hover:text-white transition-colors">
                        <Video size={20}/>
                    </button>
                    <button className="p-4 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-800 hover:text-white transition-colors hidden sm:block">
                        <Monitor size={20}/>
                    </button>
                    
                    <div className="w-px h-8 bg-slate-200 mx-2 hidden md:block"></div>
                    
                    <button 
                      onClick={() => setIsRecording(!isRecording)}
                      className={`p-4 rounded-full transition-all duration-300 flex items-center justify-center ${isRecording ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                      data-ai-id="btn_record_toggle"
                    >
                        {isRecording ? <Pause size={20} fill="currentColor"/> : <Circle size={20}/>}
                    </button>

                     {/* Mobile Chat Toggle */}
                     <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className={`p-4 rounded-full lg:hidden transition-colors ${isSidebarOpen ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}
                    >
                        <MessageSquare size={20}/>
                    </button>
                    
                    <button 
                      onClick={handleEndMeeting}
                      className="px-6 py-4 rounded-full bg-red-500 text-white font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30 flex items-center gap-2 ml-1"
                    >
                        <PhoneOff size={18} /> <span className="hidden sm:inline">Kết thúc</span>
                    </button>
                </div>
            </div>
        </main>

        {/* Right Sidebar: Interactive (Mobile Overlay / Desktop Sidebar) */}
        <aside className={`
            fixed inset-0 top-20 bottom-4 right-4 z-40 bg-white/95 backdrop-blur-2xl flex flex-col transition-all duration-300 rounded-[32px] border border-white/60 shadow-2xl lg:shadow-sm
            lg:static lg:w-80 lg:bg-white/70 lg:z-auto
            ${isSidebarOpen ? 'translate-x-0 left-4' : 'translate-x-[110%] lg:translate-x-0'}
        `}>
            
            {/* Mobile Sidebar Header */}
            <div className="lg:hidden flex justify-between items-center p-6 pb-2">
                <h3 className="font-bold text-slate-900">Chi tiết cuộc họp</h3>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-500">
                    <X size={20}/>
                </button>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-6 pb-2">
                <div className="flex p-1.5 bg-slate-100/80 rounded-xl border border-white/50">
                    <button 
                        onClick={() => setActiveTab('transcript')}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'transcript' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Ghi chép
                    </button>
                    <button 
                        onClick={() => setActiveTab('polls')}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'polls' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Bình chọn
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-4 space-y-4 scrollbar-hide">
                {activeTab === 'transcript' ? (
                    <div className="space-y-6 pt-4">
                        {transcriptList.map(item => (
                            <div key={item.id} className="animate-in fade-in slide-in-from-right-4 duration-500 group">
                                <div className="flex items-center gap-2 mb-1.5 ml-1">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{item.timestamp}</span>
                                    <span className="text-xs font-bold text-indigo-600">{item.speaker}</span>
                                </div>
                                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm text-sm text-slate-700 leading-relaxed group-hover:border-indigo-100 transition-colors">
                                    {item.text}
                                </div>
                            </div>
                        ))}
                        {/* Placeholder for future text */}
                        <div className="opacity-50 blur-[1px] select-none">
                             <div className="flex items-center gap-2 mb-1.5 ml-1">
                                <span className="text-[10px] font-bold text-slate-300">14:05</span>
                                <span className="text-xs font-bold text-slate-400">Mike</span>
                            </div>
                            <div className="bg-slate-50/50 p-4 rounded-2xl rounded-tl-none border border-slate-100 text-sm text-slate-400">
                                (Đang nhập...)
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6 pt-4">
                        {activePoll ? (
                            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{activePoll.question}</h3>
                                    <span className="bg-red-50 text-red-600 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full border border-red-100 animate-pulse">Live</span>
                                </div>
                                <div className="space-y-3">
                                    {activePoll.options.map(opt => (
                                        <button 
                                            key={opt.id}
                                            onClick={() => votePoll(opt.id)}
                                            className="w-full relative h-11 bg-slate-50 rounded-xl overflow-hidden group border border-slate-100 hover:border-indigo-300 transition-all active:scale-[0.98]"
                                        >
                                            <div 
                                                className="absolute left-0 top-0 bottom-0 bg-indigo-100 transition-all duration-700 ease-out" 
                                                style={{ width: `${(opt.votes / 5) * 100}%` }} 
                                            ></div>
                                            <div className="absolute inset-0 flex items-center justify-between px-4">
                                                <span className="text-sm font-medium text-slate-700 z-10">{opt.text}</span>
                                                <span className="text-xs font-bold text-indigo-600 z-10 bg-white/60 px-2 py-0.5 rounded-md backdrop-blur-sm">{opt.votes}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                                    <span>Tổng phiếu: {activePoll.options.reduce((a,b) => a + b.votes, 0)}</span>
                                    <span>Kết thúc trong 2p</span>
                                </div>
                            </div>
                        ) : (
                             <div className="text-center py-12 px-4 border-2 border-dashed border-slate-200 rounded-3xl">
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                                     <MessageSquare size={20} />
                                </div>
                                <p className="text-sm text-slate-500 font-medium">Không có bình chọn nào</p>
                                <button 
                                    onClick={() => createPoll("Bình chọn nhanh?", ["Option A", "Option B"])}
                                    className="mt-3 text-xs text-indigo-600 font-bold hover:underline"
                                >
                                    Tạo bình chọn mới
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            {/* Input area */}
            <div className="p-4 bg-white/50 backdrop-blur-md rounded-b-[32px]">
                <div className="relative group">
                    <input 
                        type="text" 
                        placeholder="Nhập tin nhắn..." 
                        className="w-full bg-white border border-slate-200 shadow-sm rounded-full py-3 pl-5 pr-12 text-sm text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 outline-none transition-all"
                    />
                    <button className="absolute right-1.5 top-1.5 p-2 bg-indigo-600 rounded-full text-white hover:bg-indigo-700 shadow-md transition-transform active:scale-90">
                        <Send size={14} />
                    </button>
                </div>
            </div>
        </aside>
      </div>
    </div>
  );
};

export default LiveMeeting;