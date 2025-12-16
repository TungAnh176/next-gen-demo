import React, { useEffect, useState } from 'react';
import { X, Calendar, Clock, Type, AlignLeft, List, Users } from 'lucide-react';
import { useMeetings } from '../context/MeetingContext';

interface MeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    title?: string;
    date?: string;
    time?: string;
    description?: string;
    agenda?: string;
    participants?: string;
  };
}

const MeetingModal: React.FC<MeetingModalProps> = ({ isOpen, onClose, initialData }) => {
  const { addMeeting } = useMeetings();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    description: '',
    agenda: '',
    participants: ''
  });

  useEffect(() => {
    if (initialData && isOpen) {
      setFormData(prev => ({ 
        ...prev, 
        title: initialData.title || '',
        date: initialData.date || '',
        time: initialData.time || '',
        description: initialData.description || '',
        agenda: initialData.agenda || '',
        participants: initialData.participants || ''
      }));
    } else if (isOpen && !initialData) {
      // Reset form when opening without data
      setFormData({
        title: '',
        date: '',
        time: '',
        description: '',
        agenda: '',
        participants: ''
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addMeeting({
      title: formData.title,
      date: formData.date,
      time: formData.time,
      participants: formData.participants,
      description: formData.description,
      agenda: formData.agenda
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 transition-all">
      <div 
        className="bg-white/95 backdrop-blur-3xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 border border-white/50 ring-1 ring-black/5"
        data-ai-id="meeting_form_modal"
        data-ai-label="Create Meeting Modal Window"
      >
        <div className="px-8 py-6 flex justify-between items-center sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <div>
              <h2 className="text-xl font-bold text-slate-900">Lên lịch cuộc họp</h2>
              <p className="text-xs text-slate-500 font-medium">Tạo sự kiện mới</p>
          </div>
          <button onClick={onClose} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tiêu đề</label>
            <input
                type="text"
                data-ai-id="input_title"
                data-ai-label="Meeting Title Input"
                className="w-full py-2 bg-transparent border-b-2 border-slate-200 focus:border-indigo-600 outline-none text-xl font-bold text-slate-800 placeholder:text-slate-300 transition-colors"
                placeholder="VD: Họp giao ban tuần"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
                autoFocus
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ngày</label>
              <div className="relative">
                <input
                  type="date"
                  data-ai-id="input_date"
                  data-ai-label="Meeting Date Input"
                  className="w-full py-2 bg-transparent border-b border-slate-200 focus:border-indigo-600 outline-none text-sm font-medium text-slate-800"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Giờ</label>
              <div className="relative">
                <input
                  type="time"
                  data-ai-id="input_time"
                  data-ai-label="Meeting Time Input"
                  className="w-full py-2 bg-transparent border-b border-slate-200 focus:border-indigo-600 outline-none text-sm font-medium text-slate-800"
                  value={formData.time}
                  onChange={e => setFormData({ ...formData, time: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Participants */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Người tham gia</label>
            <div className="relative">
              <input
                type="text"
                data-ai-id="input_participants"
                data-ai-label="Meeting Participants Input"
                className="w-full py-2 bg-transparent border-b border-slate-200 focus:border-indigo-600 outline-none text-sm font-medium text-slate-800 placeholder:text-slate-300"
                placeholder="Thêm người..."
                value={formData.participants}
                onChange={e => setFormData({ ...formData, participants: e.target.value })}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mô tả</label>
            <textarea
                data-ai-id="input_description"
                data-ai-label="Meeting Description Textarea"
                className="w-full p-4 bg-slate-50/50 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-100 focus:bg-white outline-none resize-none h-24 text-sm text-slate-700 shadow-sm transition-all"
                placeholder="Nội dung cuộc họp về vấn đề gì?"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Agenda */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chương trình họp (Agenda)</label>
            <textarea
                data-ai-id="input_agenda"
                data-ai-label="Meeting Agenda Textarea"
                className="w-full p-4 bg-slate-50/50 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-100 focus:bg-white outline-none resize-none h-24 text-sm text-slate-700 font-mono shadow-sm transition-all"
                placeholder="- Mục 1&#10;- Mục 2"
                value={formData.agenda}
                onChange={e => setFormData({ ...formData, agenda: e.target.value })}
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              data-ai-id="btn_submit_meeting"
              data-ai-label="Button to confirm meeting creation"
              className="w-full bg-indigo-600 text-white py-4 px-6 rounded-full hover:bg-indigo-700 font-bold transition-transform active:scale-[0.99] shadow-lg shadow-indigo-200 text-sm"
            >
              Lên lịch ngay
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MeetingModal;