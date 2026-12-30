// Flow: Define the exact shape of your Supabase rows -> TypeScript catches typos when you read/write in data-service.ts or actions.ts.
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'queued' | 'urgent';
export type AssetStatus = 'available' | 'assigned' | 'maintenance' | 'retired';

export interface Staff {
  id: string; // UUID
  name: string;
  email: string;
  department: string;
  role: string;
  created_at: string;
}

export interface Ticket {
  id: string; 
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  requester_id: string | null; 
  assignee_id: string | null; 
  created_at: string;
  updated_at?: string;
}

export interface Asset {
  id: string; 
  name: string;
  asset_tag: string;
  category: string;
  status: AssetStatus;
  assigned_to: string | null; 
  serial_number?: string;
  purchase_date?: string;
  created_at: string;
}
