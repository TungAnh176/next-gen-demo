export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  participants: string; 
  description?: string;
  agenda?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  relatedMeetingId?: string;
}

export interface TranscriptItem {
  id: string;
  speaker: string;
  text: string;
  timestamp: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  status: 'active' | 'closed';
}

export interface UIElementContext {
  id: string; // data-ai-id
  label: string; // data-ai-label or innerText
  state: 'enabled' | 'disabled';
  value?: string;
  page: string;
}

export interface AICommand {
  intent: 'OPEN_MODAL' | 'NAVIGATE' | 'HIGHLIGHT' | 'NONE';
  targetId?: string;
  payload?: any;
}

export interface AIResponse {
  reply: string;
  command: AICommand;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

declare global {
  interface Window {
    driver: any;
  }
}