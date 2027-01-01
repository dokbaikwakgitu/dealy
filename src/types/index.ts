// Flow: Define the exact shape of your Supabase rows -> TypeScript catches typos when you read/write in data-service.ts or actions.ts.
export type TicketStatus = 'message' | 'ticketed' | 'resolved';
export type NewTicketStatus = 'message' | 'ticketed';
export type TicketPriority = 'queued' | 'urgent';
export type TicketChannel = 'Slack' | 'Email' | 'Walk-up';
export type StaffRole = 'Requester' | 'IT Specialist';
export type AssetStatus = 'In' | 'Out';

export interface Staff {
  id: string; 
  staff_id: string; 
  full_name: string;
  email: string;
  role: StaffRole;
  department: string;
  created_at: string;
}

export interface StaffDirectoryEntry extends Staff {
  assigned_assets: string[];
}

export interface Ticket {
  id: string;
  msg_code: string; 
  ticket_code: string | null; 
  channel: TicketChannel;
  subject: string;
  body: string;
  priority: TicketPriority;
  status: TicketStatus;
  requester_id: string; 
  assignee_id: string | null; 
  created_at: string;
}

export interface TicketStaffSummary {
  id: string;
  staff_id: string;
  full_name: string;
  email: string;
}

export interface TicketWithStaff extends Ticket {
  requester: TicketStaffSummary | null;
  assignee: TicketStaffSummary | null;
}

export interface Asset {
  id: string;
  asset_tag: string; 
  name: string;
  serial_number: string;
  status: AssetStatus;
  custodian_note: string;
  assigned_staff_id: string | null;
  last_audited: string;
  created_at: string;
}
