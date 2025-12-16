import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, Video, FileText, CheckSquare, PlayCircle, BarChart3, Download, Check, Mic2, Star, Play, Pause, Volume2, Paperclip, MoreHorizontal, File as FileIcon, Link as LinkIcon, BookOpen } from 'lucide-react';
import { useMeetings } from '../context/MeetingContext';

const MeetingDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMeetingById, tasks, transcripts, meetingSummaries, pastPolls, meetings } = useMeetings();
  
  // Playback State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(900); // Mock duration: 15 minutes (900 seconds)
  
  // UI State
  const [activeTab, setActiveTab] = useState<'minutes' | 'transcript'>('minutes');
  
  const meeting = id ? getMeetingById(id) : undefined;
  const meetingTasks = tasks.filter(t => t.relatedMeetingId === id);
  const meetingTranscript = (id && transcripts[id]) || [];
  const summary = id ? meetingSummaries[id] : null;
  const polls = (id && pastPolls[id]) || [];
  
  // Mock Artifacts
  const artifacts = [
      { id: 1, name: 'Q3_Roadmap_Draft_v2.pdf', type: 'PDF', size: '2.4 MB' },
      { id: 2, name: 'Design System Figma', type: 'LINK', size: 'External' },
      { id: 3, name: 'Meeting_Notes_Export.docx', type: 'DOC', size: '15 KB' },
  ];

  const relatedMeetings = meetings.filter(m => m.id !== id).slice(0, 2);

  // Audio simulation effect
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => (prev < duration ? prev + 1 : prev));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  if (!meeting) return null;

  const isCompleted = meeting.status === 'completed' || meeting.status === 'cancelled';
  const isLive = meeting.status === 'live';

  // Helper to parse "MM:SS" to seconds
  const parseTime = (timeStr: string) => {
    const [m, s] = timeStr.split(':').map(Number);
    return m * 60 + s;
  };

  const handleSeek = (newTime: number) => {
      setCurrentTime(newTime);
      if(!isPlaying) setIsPlaying(true);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-screen">
      
      {/* Top Navigation */}
      <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-slate-900 transition-colors group font-medium mb-6">
        <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Quay lại
      </button>

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
           <div className="flex items-center gap-3 mb-2">
             <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm
              ${meeting.status === 'cancelled' ? 'bg-red-50 text-red-700 border border-red-100' : 
                meeting.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                meeting.status === 'live' ? 'bg-red-500 text-white animate-pulse shadow-red-500/20' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
              {meeting.status === 'live' ? '● Đang diễn ra' : meeting.status === 'completed' ? 'Đã kết thúc' : 'Sắp tới'}
            </span>
            <span className="text-slate-400 text-sm font-mono">#{meeting.id}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">{meeting.title}</h1>
          <div className="flex flex-wrap items-center gap-6 mt-4 text-slate-600 text-sm font-medium">
            <div className="flex items-center gap-2"><Calendar size={16} className="text-slate-400" />{meeting.date}</div>
            <div className="flex items-center gap-2"><Clock size={16} className="text-slate-400" />{meeting.time}</div>
            <div className="flex items-center gap-2"><Users size={16} className="text-slate-400" />{meeting.participants.split(',').length} người tham dự</div>
          </div>
        </div>

        <div className="flex gap-3">
           {!isCompleted && (
             <button 
              onClick={() => navigate(`/live/${meeting.id}`)}
              className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95 ${
                isLive ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/30' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
              }`}
             >
               {isLive ? <Video size={20} /> : <PlayCircle size={20} />}
               {isLive ? 'Tham gia ngay' : 'Bắt đầu cuộc họp'}
             </button>
           )}
           {isCompleted && (
             <button className="flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-white text-slate-700 border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors">
                <Download size={18} /> Xuất báo cáo
             </button>
           )}
        </div>
      </div>

      {/* --- Two Column Layout for Playback Experience --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
           
           {/* LEFT COLUMN: Sticky Player & Metadata (4 cols) */}
           <div className="lg:col-span-4 space-y-6">
               <div className="sticky top-8 space-y-6">
                    
                    {/* Audio Player Card */}
                    {isCompleted && (
                        <div className="bg-white/80 backdrop-blur-xl rounded-[24px] border border-white/60 shadow-lg shadow-indigo-100/50 p-6 overflow-hidden relative">
                             {/* Mesh bg for player */}
                             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100/50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                             
                             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Nghe lại ghi âm</h3>
                             
                             <div className="flex flex-col items-center mb-6">
                                 <div className="w-24 h-24 rounded-full bg-slate-50 border-4 border-white shadow-md flex items-center justify-center mb-4 relative">
                                     <div className={`absolute inset-0 rounded-full border-2 border-indigo-500 ${isPlaying ? 'animate-ping opacity-20' : 'opacity-0'}`}></div>
                                     <Mic2 size={32} className="text-indigo-500" />
                                 </div>
                                 <div className="text-3xl font-mono font-bold text-slate-800 tabular-nums tracking-tight">
                                     {formatTime(currentTime)}
                                 </div>
                                 <p className="text-xs text-slate-400 font-medium">Thời lượng: {formatTime(duration)}</p>
                             </div>

                             {/* Progress Bar */}
                             <div className="mb-6 relative group cursor-pointer" onClick={(e) => {
                                 const rect = e.currentTarget.getBoundingClientRect();
                                 const percent = (e.clientX - rect.left) / rect.width;
                                 handleSeek(Math.floor(percent * duration));
                             }}>
                                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                     <div className="h-full bg-indigo-500 rounded-full relative transition-all duration-100" style={{ width: `${(currentTime/duration)*100}%` }}></div>
                                 </div>
                                 {/* Scrubber handle (visible on hover) */}
                                 <div 
                                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border border-slate-200 shadow-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                                    style={{ left: `${(currentTime/duration)*100}%`, transform: 'translate(-50%, -50%)' }}
                                 ></div>
                             </div>

                             {/* Controls */}
                             <div className="flex items-center justify-center gap-6">
                                 <button className="p-2 text-slate-400 hover:text-slate-600" onClick={() => handleSeek(Math.max(0, currentTime - 10))}>-10s</button>
                                 <button 
                                    onClick={() => setIsPlaying(!isPlaying)} 
                                    className="w-14 h-14 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-300 hover:bg-indigo-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                                 >
                                    {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                                 </button>
                                 <button className="p-2 text-slate-400 hover:text-slate-600" onClick={() => handleSeek(Math.min(duration, currentTime + 10))}>+10s</button>
                             </div>
                        </div>
                    )}

                    {/* Metadata Box */}
                    <div className="bg-white/70 backdrop-blur-xl rounded-[24px] border border-white/60 shadow-sm p-6 space-y-6">
                         {/* Attendees */}
                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Người tham dự</h3>
                            <div className="flex flex-wrap gap-2">
                                {meeting.participants.split(',').map((p, i) => (
                                    <div key={i} className="flex items-center gap-2 bg-white px-2 py-1.5 rounded-lg border border-slate-100 shadow-sm">
                                        <img src={`https://i.pravatar.cc/150?u=${p.trim()}`} className="w-5 h-5 rounded-full" alt={p} />
                                        <span className="text-xs font-bold text-slate-700">{p.trim()}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Artifacts */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tài liệu đính kèm</h3>
                                <button className="text-[10px] font-bold text-indigo-600 hover:underline">Tải tất cả</button>
                            </div>
                            <div className="space-y-2">
                                {artifacts.map(file => (
                                    <div key={file.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/80 transition-colors cursor-pointer group border border-transparent hover:border-slate-100">
                                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:text-indigo-600 group-hover:shadow-sm transition-all">
                                            {file.type === 'PDF' ? <FileIcon size={14} /> : <LinkIcon size={14} />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-bold text-slate-800 truncate">{file.name}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    {/* Action Items Mini View */}
                    <div className="bg-white/70 backdrop-blur-xl rounded-[24px] border border-white/60 shadow-sm p-6">
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Công việc cần làm</h3>
                       <div className="space-y-2">
                          {meetingTasks.slice(0,3).map(t => (
                              <div key={t.id} className="flex items-center gap-2">
                                   <div className={`w-4 h-4 rounded border flex items-center justify-center ${t.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-300'}`}>
                                       {t.status === 'done' && <Check size={10} strokeWidth={4} />}
                                   </div>
                                   <span className={`text-xs font-medium ${t.status === 'done' ? 'line-through text-slate-400' : 'text-slate-700'}`}>{t.title}</span>
                              </div>
                          ))}
                          {meetingTasks.length === 0 && <p className="text-xs text-slate-400 italic">Không có nhiệm vụ nào</p>}
                       </div>
                    </div>
               </div>
           </div>

           {/* RIGHT COLUMN: Content (Transcript / Minutes) (8 cols) */}
           <div className="lg:col-span-8">
               
               <div className="bg-white/70 backdrop-blur-xl rounded-[32px] border border-white/60 shadow-sm min-h-[800px] flex flex-col">
                   
                   {/* Tabs Header */}
                   <div className="flex items-center border-b border-slate-200/60 px-2 pt-2">
                       <button 
                         onClick={() => setActiveTab('minutes')}
                         className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold transition-all relative ${activeTab === 'minutes' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                       >
                           <BookOpen size={18} /> Biên bản & Tóm tắt
                           {activeTab === 'minutes' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full"></div>}
                       </button>
                       <button 
                         onClick={() => setActiveTab('transcript')}
                         className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold transition-all relative ${activeTab === 'transcript' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                       >
                           <Mic2 size={18} /> Ghi chép đầy đủ
                           {activeTab === 'transcript' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full"></div>}
                       </button>
                   </div>

                   {/* Content Area */}
                   <div className="p-8 flex-1 overflow-y-auto max-h-[1000px]">
                       
                       {activeTab === 'minutes' && (
                           <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-3xl mx-auto">
                               {summary ? (
                                   <article className="prose prose-slate prose-headings:font-bold prose-a:text-indigo-600 max-w-none">
                                       <div className="bg-white p-8 md:p-12 rounded shadow-sm border border-slate-100 min-h-[600px]">
                                            {/* Render simple markdown-like structure for demo */}
                                            {summary.split('\n').map((line, i) => {
                                                if(line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold mb-4 text-slate-900 pb-4 border-b border-slate-100">{line.replace('# ', '')}</h1>
                                                if(line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold mt-8 mb-4 text-slate-800">{line.replace('## ', '')}</h2>
                                                if(line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold mt-6 mb-2 text-slate-800">{line.replace('### ', '')}</h3>
                                                if(line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-slate-600 mb-1">{line.replace('* ', '')}</li>
                                                if(line.trim() === '') return <br key={i}/>
                                                return <p key={i} className="mb-2 text-slate-600 leading-relaxed">{line}</p>
                                            })}
                                       </div>
                                   </article>
                               ) : (
                                   <div className="text-center text-slate-400 py-20">Chưa có tóm tắt nào được tạo.</div>
                               )}
                           </div>
                       )}

                       {activeTab === 'transcript' && (
                           <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-2">
                               <div className="flex items-center justify-between mb-4">
                                   <p className="text-xs text-slate-400 italic">Nhấp vào bất kỳ dòng nào để nghe lại đoạn đó</p>
                                   <div className="flex items-center gap-2">
                                       <input type="text" placeholder="Tìm kiếm nội dung..." className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-1.5 w-48 outline-none focus:border-indigo-500" />
                                   </div>
                               </div>

                               {meetingTranscript.map((t) => {
                                   const timeInSec = parseTime(t.timestamp);
                                   const isActive = currentTime >= timeInSec && currentTime < (timeInSec + 30); // Simple active logic
                                   
                                   return (
                                       <div 
                                        key={t.id} 
                                        onClick={() => handleSeek(timeInSec)}
                                        className={`flex gap-4 p-4 rounded-xl transition-all cursor-pointer border ${isActive ? 'bg-indigo-50 border-indigo-100 shadow-sm' : 'hover:bg-slate-50 border-transparent'}`}
                                       >
                                           <div className={`text-xs font-mono font-bold w-12 text-right mt-0.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                                               {t.timestamp}
                                           </div>
                                           <div className="flex-1">
                                               <p className={`text-xs font-bold mb-1 ${isActive ? 'text-indigo-700' : 'text-slate-700'}`}>{t.speaker}</p>
                                               <p className={`text-sm leading-relaxed ${isActive ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
                                                   {t.text}
                                               </p>
                                           </div>
                                       </div>
                                   )
                               })}
                               {meetingTranscript.length === 0 && <div className="text-center text-slate-400 py-20">Chưa có nội dung ghi chép.</div>}
                           </div>
                       )}
                   </div>
               </div>

                {/* Related Meetings (Bottom of content) */}
               <div className="mt-8">
                   <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Các phiên liên quan</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {relatedMeetings.map(rm => (
                           <div key={rm.id} onClick={() => navigate(`/meeting/${rm.id}`)} className="bg-white/60 p-4 rounded-2xl border border-white/60 hover:bg-white hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex flex-col items-center justify-center border border-slate-200">
                                    <span className="text-[9px] font-bold uppercase">{new Date(rm.date).toLocaleDateString('vi-VN', {month:'short'})}</span>
                                    <span className="text-base font-bold">{new Date(rm.date).getDate()}</span>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">{rm.title}</p>
                                    <p className="text-xs text-slate-500 truncate mt-0.5">{rm.participants}</p>
                                </div>
                           </div>
                       ))}
                   </div>
               </div>
           </div>
      </div>
    </div>
  );
};

export default MeetingDetail;