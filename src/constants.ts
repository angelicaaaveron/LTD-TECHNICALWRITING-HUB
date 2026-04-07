import { Document, Email, Party, Template } from "./types";

export const MOCK_TEMPLATES: Template[] = [
  {
    id: 't1',
    name: 'Technical Report Template',
    category: 'Technical',
    description: 'Standard format for technical reports including headers and routing slips.',
    content: 'LTD TECHNICAL REPORT\n\nTO: [Recipient]\nFROM: [Sender]\nDATE: [Date]\nSUBJECT: [Subject]\n\n1. INTRODUCTION\n[Content]\n\n2. TECHNICAL SPECIFICATIONS\n[Content]\n\n3. RECOMMENDATIONS\n[Content]'
  },
  {
    id: 't2',
    name: 'Internal Memo Template',
    category: 'Administrative',
    description: 'Standard memo format for internal communications.',
    content: 'LTD MEMORANDUM\n\nFOR: [All Personnel]\nFROM: [Department Head]\nDATE: [Date]\nSUBJECT: [Subject]\n\n[Message Content]'
  },
  {
    id: 't3',
    name: 'Project Alpha Routing Slip',
    category: 'Project Alpha',
    description: 'Specific routing slip for Project Alpha documents.',
    content: 'LTD PROJECT ALPHA ROUTING SLIP\n\nDOC NO: [Doc Number]\nORIGINATOR: [Originator]\n\n[ ] FOR APPROVAL\n[ ] FOR REVIEW\n[ ] FOR INFORMATION'
  },
  {
    id: 't4',
    name: 'Minutes of the Meeting',
    category: 'Administrative',
    description: 'Standard format for recording meeting minutes.',
    content: 'LTD MINUTES OF THE MEETING\n\nPROJECT: [Project Name]\nDATE: [Date]\nTIME: [Time]\nLOCATION: [Location]\n\nATTENDEES:\n1. [Name]\n2. [Name]\n\nAGENDA:\n[Agenda Items]\n\nDISCUSSION:\n[Discussion Points]\n\nACTION ITEMS:\n[Action Items]'
  }
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: '1',
    docNumber: 'LTD-2026-001',
    sender: 'Engr. John Doe',
    title: 'Project Alpha Technical Specifications',
    shortDescription: 'Technical specs for the new Alpha project.',
    date: '2026-03-01',
    status: 'In Progress',
    isUrgent: true,
    tags: ['#ProjectAlpha', '#TechnicalReport'],
    content: 'The technical specifications for Project Alpha are as follows...',
    folder: 'Technical',
    comments: [
      { id: 'c1', author: 'Angelica', text: 'Please check the load calculations.', date: '2026-03-02' }
    ]
  },
  {
    id: '2',
    docNumber: 'LTD-2026-002',
    sender: 'HR Department',
    title: 'New Safety Protocols Memo',
    shortDescription: 'Updated safety protocols for the office.',
    date: '2026-03-05',
    status: 'Pending',
    isUrgent: false,
    tags: ['#Memo', '#Safety'],
    content: 'Please be advised of the new safety protocols...',
    folder: 'Memos',
    comments: []
  },
  {
    id: '3',
    docNumber: 'LTD-2026-003',
    sender: 'OGM Director',
    title: 'Quarterly Progress Review Q1',
    shortDescription: 'Q1 progress review for the OGM department.',
    date: '2026-03-10',
    status: 'Completed',
    isUrgent: false,
    tags: ['#ProgressReview', '#Q1'],
    content: 'The quarterly progress review for Q1 2026 shows significant improvement...',
    folder: 'Reports',
    comments: []
  },
  {
    id: '4',
    docNumber: 'LTD-2026-004',
    sender: 'Maintenance Team',
    title: 'Monthly Equipment Maintenance Log',
    shortDescription: 'Maintenance log for the month of March.',
    date: '2026-03-12',
    status: 'For Approval',
    isUrgent: true,
    tags: ['#Maintenance', '#Log'],
    content: 'The monthly maintenance log for heavy equipment has been completed...',
    folder: 'Maintenance',
    comments: []
  }
];

export const MOCK_EMAILS: Email[] = [
  {
    id: 'e1',
    from: 'admin@ltd.com',
    subject: 'New Document for Review',
    preview: 'Please review the attached technical report for Project Beta...',
    date: '10:30 AM',
    isRead: false
  },
  {
    id: 'e2',
    from: 'director@ltd.com',
    subject: 'Meeting Minutes - Technical Writing Sync',
    preview: 'Attached are the minutes from our sync meeting yesterday...',
    date: 'Yesterday',
    isRead: true
  },
  {
    id: 'e3',
    from: 'external-client@example.com',
    subject: 'Inquiry: Technical Specs for Project Gamma',
    preview: 'We are requesting the technical specifications for Project Gamma...',
    date: 'Mar 23',
    isRead: true
  }
];

export const MOCK_PARTIES: Party[] = [
  {
    id: 'r1',
    name: 'Juan Dela Cruz',
    designation: 'Project Manager',
    organization: 'BuildRight Construction',
    isAuthorized: true,
    associatedLetters: ['LTD-2026-001', 'LTD-2026-003']
  },
  {
    id: 'r2',
    name: 'Maria Santos',
    designation: 'Technical Consultant',
    organization: 'TechFlow Solutions',
    isAuthorized: true,
    associatedLetters: ['LTD-2026-001']
  },
  {
    id: 'r3',
    name: 'Pedro Penduko',
    designation: 'Sub-contractor',
    organization: 'Unknown Corp',
    isAuthorized: false,
    associatedLetters: []
  }
];

export const ANALYTICS_DATA = [
  { name: 'Mon', completed: 4, inProgress: 2 },
  { name: 'Tue', completed: 3, inProgress: 5 },
  { name: 'Wed', completed: 6, inProgress: 3 },
  { name: 'Thu', completed: 2, inProgress: 4 },
  { name: 'Fri', completed: 7, inProgress: 1 },
];
