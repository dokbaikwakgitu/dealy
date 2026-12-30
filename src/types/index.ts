// Flow: Define the exact shape of your Supabase rows -> TypeScript catches typos when you read/write in data-service.ts or actions.ts.
export type TicketStatus = 'Queued' | 'Ticketed' | 'Resolved';
export type TicketPriority = 'queued' | 'urgent';
export type TicketChannel = 'Slack' | 'Email' | 'Walk-up';
export type StaffRole = 'Requester' | 'IT Specialist';
export type AssetStatus = 'In' | 'Out';

export interface Staff {
  id: string; // UUID
  staff_id: string; // e.g. NG-2084
  full_name: string;
  email: string;
  role: StaffRole;
  created_at: string;
}

export interface Ticket {
  id: string;
  msg_code: string; // e.g. MSG-401
  ticket_code: string | null; // e.g. TKT-1088
  channel: TicketChannel;
  subject: string;
  body: string;
  priority: TicketPriority;
  status: TicketStatus;
  requester_id: string; // staff UUID
  assignee_id: string | null; // staff UUID
  created_at: string;
}

export interface Asset {
  id: string;
  asset_tag: string; // e.g. AST-4012
  name: string;
  serial_number: string;
  status: AssetStatus;
  custodian_note: string;
  assigned_staff_id: string | null; // staff UUID
  last_audited: string;
  created_at: string;
}
