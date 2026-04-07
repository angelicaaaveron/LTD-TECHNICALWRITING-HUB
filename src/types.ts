export type Status = 'Pending' | 'In Progress' | 'For Approval' | 'Completed';

export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  content: string;
}

export interface Document {
  id: string;
  docNumber: string;
  sender: string;
  date: string; // User requested "date"
  title: string; // User requested "docs title"
  shortDescription: string; // User requested "short description"
  status: Status;
  isUrgent: boolean;
  tags: string[];
  content?: string;
  folder?: string;
  comments?: { id: string; author: string; text: string; date: string }[];
}

export interface Party {
  id: string;
  name: string;
  designation: string;
  organization: string;
  isAuthorized: boolean;
  associatedLetters?: string[]; // Array of document numbers
}

export interface Email {
  id: string;
  from: string;
  subject: string;
  preview: string;
  date: string;
  isRead: boolean;
}
