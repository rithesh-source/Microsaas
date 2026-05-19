// PestPilot domain types — expanded as features are built

export interface Customer {
  id: string;
  created_at: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
}

export interface Job {
  id: string;
  created_at: string;
  customer_id: string;
  scheduled_at: string;
  completed_at: string | null;
  status: "scheduled" | "in_progress" | "completed" | "cancelled";
  service_type: string;
  technician_id: string | null;
  notes: string | null;
}

export interface ChemicalLog {
  id: string;
  created_at: string;
  job_id: string;
  chemical_name: string;
  epa_reg_number: string | null;
  amount_applied: number;
  unit: string;
  target_pest: string | null;
  application_method: string | null;
}

export interface Invoice {
  id: string;
  created_at: string;
  job_id: string;
  customer_id: string;
  amount_cents: number;
  status: "draft" | "sent" | "paid" | "void";
  due_date: string | null;
  paid_at: string | null;
  stripe_invoice_id: string | null;
}
