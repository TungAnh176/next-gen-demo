import React from 'react';
import { Calendar, Users, Clock, Plus, Search, Bell, ChevronRight, MoreHorizontal, FileText, ArrowUpRight, ArrowDownRight, Paperclip } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMeetings } from '../context/MeetingContext';

interface DashboardProps {
  onOpenNewMeeting: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onOpenNewMeeting }) => {
  const navigate = useNavigate();
  const { meetings, tasks } = useMeetings();

  // Basic stats logic
  const upcomingCount = meetings.filter(m => m.status === 'scheduled').length;

  return (
    <div className="p-4 md:p-8 lg:pr-12 min-h-screen">
      
      {/* Top Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Tìm kiếm..." 
              className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-sm focus:ring-2 focus:ring-orange-200 outline-none text-sm placeholder:text-slate-400 transition-all"
            />
         </div>
         
         <div className="flex items-center gap-6 ml-auto">
             <div className="relative cursor-pointer">
                 <Bell size={20} className="text-slate-500 hover:text-slate-800 transition-colors" />
                 <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
             </div>
             <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                 <div className="text-right hidden md:block">
                     <p className="text-sm font-bold text-slate-900">Alex Designer</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Trưởng nhóm sản phẩm</p>
                 </div>
                 <img src="https://i.pravatar.cc/150?u=alex" alt="Profile" className="w-10 h-10 rounded-xl border-2 border-white shadow-sm" />
             </div>
         </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* --- Main Center Column --- */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
            
            {/* Stats Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Hello Card */}
                <div className="p-6 rounded-3xl bg-[#FFEDD5] relative overflow-hidden flex flex-col justify-between min-h-[160px] group shadow-sm shadow-orange-100/50">
                     <div className="relative z-10">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-4 text-orange-500 font-bold shadow-sm">
                            AD
                        </div>
                        <h2 className="text-xl font-bold text-slate-900">Xin chào Alex</h2>
                        <p className="text-slate-600 text-sm mt-1">Bạn có {upcomingCount} cuộc họp sắp tới</p>
                     </div>
                     <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-orange-300/20 rounded-full blur-2xl group-hover:bg-orange-300/30 transition-colors"></div>
                </div>

                {/* Stat 1 */}
                <div className="p-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/60 flex flex-col justify-between shadow-sm min-h-[160px]">
                    <div>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Tổng giờ họp</p>
                         <div className="flex items-end gap-3 mt-2">
                             <span className="text-3xl font-bold text-slate-900">104</span>
                             <div className="flex items-center text-emerald-500 text-xs font-bold mb-1.5">
                                 <ArrowUpRight size={14} />
                                 <span>+14.88%</span>
                             </div>
                         </div>
                         <p className="text-xs text-slate-400 mt-1">Xu hướng tháng trước</p>
                    </div>
                    {/* Fake Sparkline */}
                    <div className="h-12 w-full flex items-end gap-1 opacity-50">
                        {[40, 60, 45, 70, 50, 80, 65].map((h, i) => (
                            <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-emerald-100 rounded-t-sm relative group cursor-pointer">
                                <div className="absolute bottom-0 w-full bg-emerald-400 h-full rounded-t-sm transition-all duration-300 group-hover:bg-emerald-500"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stat 2 */}
                <div className="p-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/60 flex flex-col justify-between shadow-sm min-h-[160px]">
                     <div>
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Công việc hoàn thành</p>
                         <div className="flex items-end gap-3 mt-2">
                             <span className="text-3xl font-bold text-slate-900">34</span>
                             <div className="flex items-center text-red-500 text-xs font-bold mb-1.5">
                                 <ArrowDownRight size={14} />
                                 <span>-5.67%</span>
                             </div>
                         </div>
                          <p className="text-xs text-slate-400 mt-1">Xu hướng tháng trước</p>
                    </div>
                     {/* Fake Sparkline */}
                    <svg className="w-full h-12 text-red-400 overflow-visible" viewBox="0 0 100 40">
                         <path d="M0 30 Q 20 10, 40 25 T 80 15 T 100 35" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            {/* Upcoming Meetings List (Table Style) */}
            <div className="space-y-4">
                 <div className="flex items-center justify-between">
                     <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cuộc họp sắp tới</h3>
                     <button onClick={() => navigate('/meetings')} className="text-xs font-bold text-slate-900 hover:text-indigo-600 flex items-center gap-1 transition-colors">
                         Xem tất cả <ChevronRight size={14} />
                     </button>
                 </div>
                 
                 <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-sm overflow-hidden border border-white/60">
                     <table className="w-full text-left text-sm">
                         <thead className="bg-slate-50/50 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
                             <tr>
                                 <th className="px-6 py-4 font-bold">Tên cuộc họp</th>
                                 <th className="px-6 py-4 font-bold">Thời gian</th>
                                 <th className="px-6 py-4 font-bold">Mức độ</th>
                                 <th className="px-6 py-4 font-bold">Tài liệu</th>
                                 <th className="px-6 py-4 font-bold">Thành viên</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-50">
                             {meetings.slice(0, 4).map((m, i) => (
                                 <tr key={m.id} className="hover:bg-slate-50/80 transition-colors cursor-pointer group" onClick={() => navigate(`/meeting/${m.id}`)}>
                                     <td className="px-6 py-4 font-bold text-slate-900">
                                         <div className="flex items-center gap-3">
                                            {/* Selection box simulation */}
                                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${i === 0 ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300'}`}>
                                                {i === 0 && <div className="w-1.5 h-1.5 bg-white rounded-[1px]"></div>}
                                            </div>
                                            {m.title}
                                         </div>
                                     </td>
                                     <td className="px-6 py-4 text-slate-500 font-medium">{m.time} • {new Date(m.date).toLocaleDateString('vi-VN', {month:'numeric', day:'numeric'})}</td>
                                     <td className="px-6 py-4">
                                         <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border
                                            ${m.status === 'live' ? 'bg-red-50 text-red-600 border-red-100' : 
                                              m.status === 'scheduled' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-500 border-slate-200'}
                                         `}>
                                            {m.status === 'live' ? 'Cao' : 'Bình thường'}
                                         </span>
                                     </td>
                                     <td className="px-6 py-4 text-slate-400">
                                         <div className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                                            <Paperclip size={14} />
                                            <span className="text-xs font-medium">Brief.pdf</span>
                                         </div>
                                     </td>
                                     <td className="px-6 py-4">
                                         <div className="flex -space-x-2">
                                             {m.participants.split(',').slice(0,3).map((p, idx) => (
                                                 <div key={idx} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500" title={p}>
                                                     {p.trim()[0]}
                                                 </div>
                                             ))}
                                              {m.participants.split(',').length > 3 && (
                                                 <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600">
                                                     +{m.participants.split(',').length - 3}
                                                 </div>
                                             )}
                                         </div>
                                     </td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
            </div>

            {/* Bottom Section: Communication & Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Communication Activity Chart */}
                <div className="p-6 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/60 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                         <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Trao đổi (7 ngày qua)</h3>
                         <button className="text-xs font-bold text-indigo-600">Xem hết</button>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="flex gap-4">
                             <div className="mt-1">
                                <img src="https://i.pravatar.cc/150?u=sarah" className="w-10 h-10 rounded-xl" />
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-slate-900">Sarah Connor</p>
                                 <p className="text-xs text-slate-500 line-clamp-2 mt-1">Chào Alex, liên quan đến slide roadmap Q3, tôi đã thêm các số liệu mới.</p>
                                 <p className="text-[10px] font-bold text-red-500 mt-2">2 ngày trước • Ưu tiên cao</p>
                             </div>
                        </div>
                         <div className="flex gap-4">
                             <div className="mt-1">
                                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">LD</div>
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-slate-900">Lê Dũng</p>
                                 <p className="text-xs text-slate-500 line-clamp-2 mt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                                 <p className="text-[10px] font-bold text-slate-400 mt-2">5 ngày trước</p>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Case Type Breakdown (Visual) */}
                <div className="p-6 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/60 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                         <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Loại cuộc họp</h3>
                         <button className="text-xs font-bold text-indigo-600">Báo cáo đầy đủ</button>
                    </div>

                    <div className="flex gap-6">
                        {/* Bar Chart Simulation */}
                        <div className="flex items-end gap-3 h-32 border-b border-slate-100 pb-2 w-1/3">
                             <div className="w-3 bg-orange-400 h-[80%] rounded-t-sm"></div>
                             <div className="w-3 bg-indigo-500 h-[50%] rounded-t-sm"></div>
                             <div className="w-3 bg-purple-400 h-[20%] rounded-t-sm"></div>
                             <div className="w-3 bg-emerald-400 h-[10%] rounded-t-sm"></div>
                        </div>

                        {/* Legend */}
                        <div className="flex-1 space-y-3">
                            {[
                                { label: 'Chiến lược', count: 76, color: 'bg-orange-400' },
                                { label: 'Họp Design', count: 48, color: 'bg-indigo-500' },
                                { label: 'Khách hàng', count: 16, color: 'bg-purple-400' },
                                { label: 'Review', count: 8, color: 'bg-emerald-400' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                                        <span className="text-slate-600 font-medium">{item.label}</span>
                                    </div>
                                    <span className="font-bold text-slate-900">{item.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>

        {/* --- Right Sidebar Column (Unified Glass Card) --- */}
        <div className="col-span-12 lg:col-span-4 h-full">
            <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-[40px] p-6 md:p-8 h-full flex flex-col gap-8 shadow-[0_8px_32px_rgba(0,0,0,0.02)]">
                
                {/* My Calendar */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Lịch của tôi</h3>
                        <button onClick={onOpenNewMeeting} className="w-8 h-8 bg-orange-400 text-white rounded-full flex items-center justify-center shadow-md hover:bg-orange-500 transition-colors shadow-orange-200">
                            <Plus size={16} />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Day Group */}
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Hôm nay, 24/10</p>
                            <div className="space-y-4 relative pl-4 border-l border-slate-200">
                                {/* Timeline Items */}
                                {meetings.filter(m => m.status !== 'completed').slice(0,2).map(m => (
                                    <div key={m.id} className="relative cursor-pointer group" onClick={() => navigate(`/meeting/${m.id}`)}>
                                        <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ring-1 ring-slate-200 ${m.status === 'live' ? 'bg-red-500 ring-red-200' : 'bg-emerald-500 ring-emerald-200'}`}></div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{m.title}</p>
                                            <p className="text-xs text-slate-500 font-medium mt-0.5">{m.time}</p>
                                        </div>
                                    </div>
                                ))}
                                {/* Empty slot */}
                                <div className="relative">
                                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white bg-slate-300"></div>
                                    <p className="text-sm font-medium text-slate-400">16:00 - 17:00</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Thứ Ba, 25/10</p>
                            <div className="space-y-4 relative pl-4 border-l border-slate-200">
                                <div className="relative">
                                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white bg-orange-400"></div>
                                    <p className="text-sm font-bold text-slate-900">Sprint Planning</p>
                                    <p className="text-xs text-slate-500 font-medium mt-0.5">09:00 - 10:30</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tasks Lists (Nested Card) */}
                <div className="bg-[#FFF8F3]/80 rounded-3xl p-6 border border-orange-50/50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Công việc của tôi</h3>
                        <div className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-200 transition-colors">
                            <Plus size={12} />
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        {tasks.slice(0, 3).map(t => (
                            <div key={t.id} className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${t.priority === 'high' ? 'bg-red-500' : t.priority === 'medium' ? 'bg-orange-400' : 'bg-blue-400'}`}></div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-slate-800 truncate">{t.title}</p>
                                    <p className="text-[10px] text-slate-400">{new Date(t.dueDate).toLocaleDateString('vi-VN')}</p>
                                </div>
                                <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center cursor-pointer hover:border-indigo-500 hover:text-indigo-500 bg-white">
                                    {t.status === 'done' && <div className="w-3 h-3 bg-indigo-500 rounded-[1px]"></div>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Assigned to Others */}
                <div className="pt-2">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Giao cho người khác</h3>
                         <div className="w-6 h-6 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-slate-200 transition-colors">
                            <Plus size={12} />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-slate-800 truncate">Review Design System</p>
                                    <p className="text-[10px] text-slate-400">Sarah</p>
                                </div>
                        </div>
                            <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-slate-800 truncate">Chốt báo cáo Q3</p>
                                    <p className="text-[10px] text-slate-400">Mike</p>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;