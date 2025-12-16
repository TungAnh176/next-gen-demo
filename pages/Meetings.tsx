import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMeetings } from '../context/MeetingContext';
import { Calendar, Clock, Users, MoreHorizontal, Plus, Search, Filter } from 'lucide-react';

interface MeetingsPageProps {
  onOpenNewMeeting: () => void;
}

const Meetings: React.FC<MeetingsPageProps> = ({ onOpenNewMeeting }) => {
  const navigate = useNavigate();
  const { meetings } = useMeetings();

  return (
    <div className="max-w-6xl mx-auto p-8 lg:p-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Danh sách cuộc họp</h1>
          <p className="text-slate-500 mt-1">Quản lý lịch trình và ghi chú của nhóm.</p>
        </div>
        <button
          onClick={onOpenNewMeeting}
          data-ai-id="btn_create_meeting_list"
          data-ai-label="Create New Meeting Button (List View)"
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 text-sm font-medium"
        >
          <Plus size={16} />
          Tạo cuộc họp mới
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên hoặc người tham dự..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-sm placeholder:text-slate-400"
            data-ai-id="input_search_meetings"
          />
        </div>
        <button className="p-2.5 bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl text-slate-600 hover:text-indigo-600 transition-all shadow-sm">
             <Filter size={16} />
        </button>
      </div>

      {/* List */}
      <div className="space-y-3" data-ai-id="all_meetings_list">
        {meetings.map((meeting) => (
            <div 
            key={meeting.id} 
            onClick={() => navigate(`/meeting/${meeting.id}`)}
            className="group bg-white/60 backdrop-blur-xl p-4 rounded-2xl border border-white/60 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
            <div className="flex items-start md:items-center gap-4">
                {/* Date Badge */}
                <div className="flex-shrink-0 flex flex-col items-center justify-center w-12 h-12 bg-white rounded-xl border border-white/60 text-slate-600 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{new Date(meeting.date).toLocaleDateString('vi-VN', { month: 'short' })}</span>
                    <span className="text-base font-bold">{new Date(meeting.date).getDate()}</span>
                </div>

                <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{meeting.title}</h3>
                    <p className="text-sm text-slate-500 truncate max-w-xs">{meeting.description || 'Chưa có mô tả.'}</p>
                </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-500 md:ml-auto">
                <div className="flex items-center gap-2 min-w-[80px]">
                    <Clock size={14} className="text-slate-400" />
                    <span>{meeting.time}</span>
                </div>
                <div className="flex items-center gap-2 min-w-[120px] hidden sm:flex">
                    <Users size={14} className="text-slate-400" />
                    <span className="truncate max-w-[120px]">{meeting.participants}</span>
                </div>
                
                 <span className={`px-2.5 py-1 rounded-full text-xs font-bold border shadow-sm
                    ${meeting.status === 'scheduled' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 
                      meeting.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                    {meeting.status}
                  </span>
            </div>

             <div className="hidden md:block pl-2 text-slate-300">
                <MoreHorizontal size={18} />
             </div>
            </div>
        ))}
        {meetings.length === 0 && (
            <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-2xl">
                <p className="text-slate-500">Chưa có cuộc họp nào.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Meetings;