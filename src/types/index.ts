// ─── Auth ─────────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  avatar: string;
  phone: string;
}

// ─── Chat ─────────────────────────────────────────────────────────────────────
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type SenderId = 'me' | string;

export interface Message {
  id: string;
  text: string;
  senderId: SenderId;
  timestamp: string;
  status: MessageStatus;
}

export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  lastSeen?: string;
  lastMessage: string;
  lastTime: string;
  unreadCount: number;
  messages: Message[];
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export interface Tab {
  label: string;
  icon: string;
}
