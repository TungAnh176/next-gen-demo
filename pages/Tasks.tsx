import React, { useState } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { CheckCircle2, Circle, Clock, Filter, Plus, MoreHorizontal, LayoutGrid, List, CalendarRange } from 'lucide-react';
import { Task } from '../types';

type ViewMode = 'list' | 'kanban' | 'gantt';

const Tasks: React.FC = () => {
  const { tasks } = useMeetings();
  const [filter, setFilter] = useState<'all' | 'todo' | 'in-progress' | 'done'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('kanban');

  const filteredTasks = tasks.filter(t => filter === 'all' || t.status === filter);

  // Constants for Gantt View
  const GANTT_START_DATE = new Date('2023-10-20');
  const DAYS_TO_SHOW = 14;

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'done': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'in-progress': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  const getStatusLabel = (status: Task['status']) => {
    switch (status) {
      case 'done': return 'Hoàn thành';
      case 'in-progress': return 'Đang thực hiện';
      case 'todo': return 'Cần làm';
      default: return status;
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-amber-600 bg-amber-50';
      default: return 'text-blue-600 bg-blue-50';
    }
  };

  // --- Render Functions ---

  const renderListView = () => (
    <div className="grid grid-cols-1 gap-4" data-ai-id="task_list_view">
        {filteredTasks.map((task) => (
          <div 
            key={task.id}
            className="bg-white/60 backdrop-blur-xl p-5 rounded-2xl border border-white/60 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-4">
              <button className={`p-1 rounded-full transition-colors ${task.status === 'done' ? 'text-emerald-500' : 'text-slate-300 hover:text-slate-500'}`}>
                {task.status === 'done' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </button>
              <div>
                <h3 className={`font-bold text-slate-900 ${task.status === 'done' ? 'line-through text-slate-400' : ''}`}>
                  {task.title}
                </h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    Người phụ trách: <span className="font-bold text-slate-700">{task.assignee}</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className={`px-1.5 py-0.5 rounded ${getPriorityColor(task.priority)} font-bold text-[10px] uppercase tracking-wide`}>
                    {task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
               <div className="flex items-center gap-2 text-slate-500">
                  <Clock size={14} />
                  <span>Hạn: {new Date(task.dueDate).toLocaleDateString('vi-VN')}</span>
               </div>
               <span className={`px-2.5 py-1 rounded-full text-xs font-bold border shadow-sm ${getStatusColor(task.status)}`}>
                  {getStatusLabel(task.status)}
               </span>
               <button className="p-2 text-slate-300 hover:text-indigo-600 rounded-full hover:bg-white/50 transition-colors">
                  <MoreHorizontal size={16} />
               </button>
            </div>
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-slate-400">Không tìm thấy công việc nào.</p>
          </div>
        )}
    </div>
  );

  const renderKanbanView = () => {
      const columns: {id: Task['status'], label: string}[] = [
          { id: 'todo', label: 'Cần làm' },
          { id: 'in-progress', label: 'Đang thực hiện' },
          { id: 'done', label: 'Hoàn thành' }
      ];

      return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full overflow-x-auto pb-4" data-ai-id="task_kanban_view">
              {columns.map(col => {
                  const colTasks = tasks.filter(t => t.status === col.id);
                  return (
                      <div key={col.id} className="flex flex-col h-full bg-slate-100/50 rounded-3xl p-4 border border-slate-200/60">
                          <div className="flex items-center justify-between mb-4 px-2">
                              <h3 className="font-bold text-slate-700 flex items-center gap-2">
                                  <span className={`w-2 h-2 rounded-full ${col.id === 'done' ? 'bg-emerald-500' : col.id === 'in-progress' ? 'bg-blue-500' : 'bg-slate-400'}`}></span>
                                  {col.label}
                              </h3>
                              <span className="text-xs font-bold bg-white px-2 py-1 rounded-full text-slate-500 shadow-sm">{colTasks.length}</span>
                          </div>
                          <div className="space-y-3 flex-1 overflow-y-auto pr-1 scrollbar-hide">
                              {colTasks.map(task => (
                                  <div key={task.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 cursor-grab active:cursor-grabbing hover:shadow-md transition-all group relative">
                                      <div className="flex justify-between items-start mb-2">
                                          <span className={`px-1.5 py-0.5 rounded ${getPriorityColor(task.priority)} font-bold text-[10px] uppercase tracking-wide`}>
                                              {task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'TB' : 'Thấp'}
                                          </span>
                                          <button className="text-slate-300 hover:text-indigo-600"><MoreHorizontal size={14} /></button>
                                      </div>
                                      <p className="text-sm font-bold text-slate-800 mb-3">{task.title}</p>
                                      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                                          <div className="flex items-center gap-1.5">
                                              <img src={`https://i.pravatar.cc/150?u=${task.assignee}`} className="w-5 h-5 rounded-full" alt="assignee" />
                                              <span className="text-xs text-slate-500 truncate max-w-[80px]">{task.assignee}</span>
                                          </div>
                                          <div className="text-[10px] font-bold text-slate-400 bg-slate-50 px-1.5 py-1 rounded-md">
                                              {new Date(task.dueDate).getDate()}/{new Date(task.dueDate).getMonth() + 1}
                                          </div>
                                      </div>
                                  </div>
                              ))}
                              {colTasks.length === 0 && (
                                  <div className="h-24 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-xs">Trống</div>
                              )}
                          </div>
                          <button className="mt-3 w-full py-2 text-xs font-bold text-slate-500 hover:bg-white hover:text-indigo-600 rounded-xl transition-colors dashed border border-transparent hover:border-slate-200">
                              + Thêm mới
                          </button>
                      </div>
                  )
              })}
          </div>
      )
  };

  const renderGanttView = () => {
      // Create array of days
      const days = Array.from({length: DAYS_TO_SHOW}, (_, i) => {
          const d = new Date(GANTT_START_DATE);
          d.setDate(d.getDate() + i);
          return d;
      });

      return (
          <div className="bg-white/60 backdrop-blur-xl rounded-3xl border border-white/60 shadow-sm overflow-hidden flex flex-col h-[600px]" data-ai-id="task_gantt_view">
               {/* Gantt Header */}
               <div className="flex border-b border-slate-200 bg-white/50">
                   <div className="w-64 p-4 font-bold text-slate-700 text-sm border-r border-slate-100 flex-shrink-0">Công việc</div>
                   <div className="flex-1 overflow-x-auto scrollbar-hide">
                       <div className="flex">
                           {days.map((d, i) => (
                               <div key={i} className="w-16 flex-shrink-0 text-center py-3 border-r border-slate-100 last:border-0">
                                   <div className="text-[10px] font-bold text-slate-400 uppercase">{d.toLocaleDateString('vi-VN', {weekday: 'short'})}</div>
                                   <div className="text-sm font-bold text-slate-800">{d.getDate()}</div>
                               </div>
                           ))}
                       </div>
                   </div>
               </div>

               {/* Gantt Body */}
               <div className="flex-1 overflow-y-auto">
                    {tasks.map(task => {
                        // Calculate simplified position
                        const dueDate = new Date(task.dueDate);
                        const dayDiff = Math.ceil((dueDate.getTime() - GANTT_START_DATE.getTime()) / (1000 * 3600 * 24));
                        const duration = Math.max(2, Math.floor(Math.random() * 5) + 1); // Mock duration
                        
                        let startOffset = dayDiff - duration;
                        if (startOffset < 0) { startOffset = 0; } // Clamp for demo
                        
                        const width = duration * 64; // 64px per day col (w-16)
                        const left = startOffset * 64;

                        return (
                            <div key={task.id} className="flex border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                                <div className="w-64 p-4 border-r border-slate-100 flex-shrink-0 flex items-center justify-between">
                                    <span className="text-sm font-medium text-slate-800 truncate pr-2">{task.title}</span>
                                    <img src={`https://i.pravatar.cc/150?u=${task.assignee}`} className="w-5 h-5 rounded-full" alt="assignee" />
                                </div>
                                <div className="flex-1 relative h-14">
                                    {/* Grid Lines */}
                                    <div className="absolute inset-0 flex pointer-events-none">
                                         {days.map((_, i) => <div key={i} className="w-16 border-r border-slate-50 h-full flex-shrink-0"></div>)}
                                    </div>
                                    
                                    {/* Task Bar */}
                                    <div 
                                        className={`absolute top-1/2 -translate-y-1/2 h-8 rounded-lg shadow-sm flex items-center px-3 text-xs font-bold text-white whitespace-nowrap overflow-hidden transition-all hover:brightness-110 cursor-pointer
                                            ${task.status === 'done' ? 'bg-emerald-500' : task.priority === 'high' ? 'bg-red-400' : 'bg-indigo-500'}
                                        `}
                                        style={{ left: `${left}px`, width: `${width}px` }}
                                    >
                                        {task.status === 'done' && <CheckCircle2 size={12} className="mr-1"/>}
                                        {Math.round(width/64)} ngày
                                    </div>
                                </div>
                            </div>
                        )
                    })}
               </div>
          </div>
      )
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 md:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Quản Lý Công Việc</h1>
          <p className="text-slate-500 mt-1">Theo dõi tiến độ và các đầu việc quan trọng.</p>
        </div>
        <button
          data-ai-id="btn_create_task"
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 text-sm font-medium"
        >
          <Plus size={16} />
          Thêm Công Việc
        </button>
      </div>

      {/* Toolbar & View Switcher */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Tabs / Filter (Only for List view essentially, but keeping for all) */}
          <div className="flex items-center gap-1 bg-slate-200/50 p-1 rounded-xl">
            {['all', 'todo', 'in-progress', 'done'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab as any)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all capitalize ${
                  filter === tab 
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {getStatusLabel(tab as any)}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
               <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}
                title="Danh sách"
               >
                   <List size={18} />
               </button>
               <button 
                onClick={() => setViewMode('kanban')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'kanban' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}
                title="Kanban Board"
               >
                   <LayoutGrid size={18} />
               </button>
               <button 
                onClick={() => setViewMode('gantt')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'gantt' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}
                title="Biểu đồ Gantt"
               >
                   <CalendarRange size={18} />
               </button>
          </div>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[600px]">
          {viewMode === 'list' && renderListView()}
          {viewMode === 'kanban' && renderKanbanView()}
          {viewMode === 'gantt' && renderGanttView()}
      </div>
    </div>
  );
};

export default Tasks;