import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Meeting, Task, TranscriptItem, Poll } from '../types';

interface MeetingContextType {
  meetings: Meeting[];
  tasks: Task[];
  activePoll: Poll | null;
  transcripts: Record<string, TranscriptItem[]>;
  meetingSummaries: Record<string, string>;
  pastPolls: Record<string, Poll[]>;
  addMeeting: (meeting: Omit<Meeting, 'id' | 'status'>) => void;
  getMeetingById: (id: string) => Meeting | undefined;
  startMeeting: (id: string) => void;
  endMeeting: (id: string) => void;
  createPoll: (question: string, options: string[]) => void;
  votePoll: (optionId: string) => void;
}

const MeetingContext = createContext<MeetingContextType | undefined>(undefined);

export const useMeetings = () => {
  const context = useContext(MeetingContext);
  if (!context) {
    throw new Error('useMeetings must be used within a MeetingProvider');
  }
  return context;
};

export const MeetingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Mock Meetings
  const [meetings, setMeetings] = useState<Meeting[]>([
    { 
      id: '1', 
      title: 'Đánh giá lộ trình sản phẩm Q3', 
      date: '2023-10-24',
      time: '10:00', 
      participants: 'Alex Designer, Sarah Lead, Mike Eng, CEO', 
      status: 'scheduled',
      description: 'Xem xét các mục tiêu và cột mốc cho quý tới. Cần thống nhất về các tính năng MVP cho ứng dụng di động mới.',
      agenda: '- Xem lại số liệu Q2 (15p)\n- Mục tiêu chiến lược Q3 (20p)\n- Phân bổ nguồn lực (15p)\n- Thảo luận mở (10p)'
    },
    { 
      id: '2', 
      title: 'Họp nhanh hệ thống thiết kế', 
      date: '2023-10-24',
      time: '14:00', 
      participants: 'Team UX/UI', 
      status: 'live',
      description: 'Họp thiết kế hàng tuần để thảo luận về các dự án đang diễn ra và cập nhật thư viện thành phần.',
      agenda: '- Thiết kế lại ứng dụng di động\n- Cập nhật Design System'
    },
    { 
      id: '3', 
      title: 'Triển khai khách hàng: Acme Corp', 
      date: '2023-10-23',
      time: '16:30', 
      participants: 'Alex Designer, Client Success, Acme PM, Acme CTO', 
      status: 'completed',
      description: 'Buổi hướng dẫn ban đầu với các bên liên quan chính từ Acme Corp.',
      agenda: '- Giới thiệu\n- Demo nền tảng\n- Hỏi đáp'
    },
  ]);

  // Mock Tasks
  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', title: 'Chuẩn bị slide Q3', assignee: 'Alex', dueDate: '2023-10-23', status: 'done', priority: 'high', relatedMeetingId: '1' },
    { id: 't2', title: 'Cập nhật Figma Components', assignee: 'Sarah', dueDate: '2023-10-25', status: 'in-progress', priority: 'medium', relatedMeetingId: '2' },
    { id: 't3', title: 'Gửi hợp đồng cho Acme', assignee: 'Mike', dueDate: '2023-10-24', status: 'todo', priority: 'high', relatedMeetingId: '3' },
    { id: 't4', title: 'Lên lịch đào tạo bổ sung', assignee: 'Client Success', dueDate: '2023-10-26', status: 'todo', priority: 'medium', relatedMeetingId: '3' },
    { id: 't5', title: 'Chia sẻ tài liệu API', assignee: 'Alex', dueDate: '2023-10-24', status: 'done', priority: 'high', relatedMeetingId: '3' },
  ]);

  // Mock Transcripts
  const [transcripts, setTranscripts] = useState<Record<string, TranscriptItem[]>>({
    '2': [
      { id: 'tr1', speaker: 'Sarah (Lead)', text: 'Được rồi mọi người, bắt đầu nhé. Mọi người đã xem các thành phần nút mới chưa?', timestamp: '14:02' },
      { id: 'tr2', speaker: 'Alex', text: 'Rồi, tôi nghĩ bo góc hơi quá nhiều trên các nút phụ.', timestamp: '14:03' },
      { id: 'tr3', speaker: 'Sarah (Lead)', text: 'Ghi nhận. Chúng ta có thể điều chỉnh. Còn bảng màu thì sao?', timestamp: '14:03' },
      { id: 'tr4', speaker: 'Mike', text: 'Màu indigo-600 trông rất tuyệt trên chế độ tối.', timestamp: '14:04' },
    ],
    '3': [
      { id: 'tr3-1', speaker: 'Alex', text: 'Chào mừng mọi người đến với buổi triển khai. Chúng tôi rất vui khi được hợp tác cùng Acme Corp.', timestamp: '00:15' },
      { id: 'tr3-2', speaker: 'Acme PM', text: 'Cảm ơn Alex. Chúng tôi mong đợi xem nền tảng xử lý khối lượng dữ liệu của chúng tôi như thế nào.', timestamp: '01:20' },
      { id: 'tr3-3', speaker: 'Alex', text: 'Điểm hay đấy. Để tôi đi thẳng vào module nhập liệu dữ liệu.', timestamp: '02:45' },
      { id: 'tr3-4', speaker: 'Acme CTO', text: 'Nó có hỗ trợ streaming thời gian thực không? Chúng tôi có thiết bị IoT gửi dữ liệu mỗi giây.', timestamp: '05:10' },
      { id: 'tr3-5', speaker: 'Mike (Eng)', text: 'Có, thông qua WebSocket API. Nó tự động mở rộng. Tôi sẽ gửi tài liệu kỹ thuật qua.', timestamp: '05:30' },
      { id: 'tr3-6', speaker: 'Acme PM', text: 'Tuyệt vời. Khi nào chúng ta có thể bắt đầu tích hợp?', timestamp: '12:00' },
      { id: 'tr3-7', speaker: 'Client Success', text: 'Tôi sẽ gửi hợp đồng và API keys ngay sau cuộc gọi này.', timestamp: '14:05' },
    ]
  });

  // Mock Summaries
  const [meetingSummaries] = useState<Record<string, string>>({
    '3': `
# Biên Bản Cuộc Họp: Triển khai Acme Corp
**Ngày:** 23/10/2023  
**Chủ trì:** Alex Designer

## 1. Tóm tắt điều hành
Buổi làm việc với Acme Corp diễn ra rất hiệu quả. Khách hàng bày tỏ sự quan tâm lớn đến việc tích hợp ngay lập tức, đặc biệt tập trung vào khả năng xử lý dữ liệu lớn. Chúng tôi đã demo thành công các tính năng cốt lõi và giải đáp các thắc mắc kỹ thuật về real-time streaming.

## 2. Các điểm thảo luận chính
### Khả năng nhập liệu (Data Ingestion)
Alex đã demo module nhập liệu. Đội ngũ Acme quan tâm đến giới hạn throughput. Chúng tôi xác nhận hạ tầng hiện tại xử lý tốt 50k req/s dự kiến của họ mà không bị trễ.

### Hỗ trợ Real-Time Streaming
Acme CTO đặt câu hỏi quan trọng về payload thiết bị IoT. Mike (Engineering) làm rõ rằng WebSocket API được thiết kế chính xác cho trường hợp này và hỗ trợ auto-scaling.

### Lộ trình tích hợp
Acme sẵn sàng bắt đầu "ngay lập tức". Họ đang chờ thông tin xác thực API và hợp đồng hoàn chỉnh.

## 3. Quyết định
*   **Giao thức:** Sử dụng WebSocket API cho luồng dữ liệu trực tiếp thay vì REST polling.
*   **Xác thực:** Acme sẽ triển khai luồng OAuth2 cho dashboard nội bộ.
*   **Môi trường:** Bắt đầu trên môi trường Sandbox trong 2 tuần trước khi lên Production.

## 4. Hành động tiếp theo
*   [ ] **Mike:** Gửi tài liệu WebSocket API cho Acme CTO (Hạn: 24/10).
*   [ ] **Client Success:** Tạo và gửi API Keys & Hợp đồng (Hạn: Hôm nay).
*   [ ] **Alex:** Lên lịch buổi đào tạo tiếp theo cho các chuyên viên phân tích (Hạn: 26/10).

## 5. Cuộc họp tiếp theo
Dự kiến vào ngày 1/11 để đánh giá tiến độ tích hợp Sandbox.
    `
  });

  // Mock Past Polls
  const [pastPolls] = useState<Record<string, Poll[]>>({
    '3': [
        {
            id: 'p-old-1',
            question: 'Bạn cảm thấy thế nào về API?',
            status: 'closed',
            options: [
                { id: 'o1', text: 'Rất dễ dùng', votes: 1 },
                { id: 'o2', text: 'Khá ổn', votes: 2 },
                { id: 'o3', text: 'Cần đào tạo thêm', votes: 1 }
            ]
        }
    ]
  });

  // Mock Active Poll (Live)
  const [activePoll, setActivePoll] = useState<Poll | null>({
    id: 'p1',
    question: 'Chúng ta có nên chuyển sang font chữ mới không?',
    status: 'active',
    options: [
      { id: 'o1', text: 'Có, ngay lập tức', votes: 3 },
      { id: 'o2', text: 'Không, giữ nguyên', votes: 1 },
      { id: 'o3', text: 'Chờ test người dùng', votes: 0 },
    ]
  });

  const addMeeting = (newMeetingData: Omit<Meeting, 'id' | 'status'>) => {
    const newMeeting: Meeting = {
      ...newMeetingData,
      id: Date.now().toString(),
      status: 'scheduled',
    };
    setMeetings((prev) => [newMeeting, ...prev]);
  };

  const getMeetingById = (id: string) => {
    return meetings.find((m) => m.id === id);
  };

  const startMeeting = (id: string) => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status: 'live' } : m));
  };

  const endMeeting = (id: string) => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status: 'completed' } : m));
  };

  const createPoll = (question: string, options: string[]) => {
    setActivePoll({
      id: Date.now().toString(),
      question,
      status: 'active',
      options: options.map((opt, idx) => ({ id: `opt-${idx}`, text: opt, votes: 0 }))
    });
  };

  const votePoll = (optionId: string) => {
    if (!activePoll) return;
    setActivePoll({
      ...activePoll,
      options: activePoll.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o)
    });
  };

  return (
    <MeetingContext.Provider value={{ 
      meetings, tasks, activePoll, transcripts, meetingSummaries, pastPolls,
      addMeeting, getMeetingById, startMeeting, endMeeting, createPoll, votePoll 
    }}>
      {children}
    </MeetingContext.Provider>
  );
};