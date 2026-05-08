export interface Address {
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isPrimary: boolean;
}

export interface Contact {
  name: string;
  email: string;
  phone: string;
  role: string;
}

export interface Tenant {
  id: string;
  name: string;
  key: string;
  plan: 'Basic' | 'Standard' | 'Premium';
  timezone: string;
  status: 'Active' | 'Inactive' | 'Terminated';
  createdAt: string;
  address: Address;
  contact: Contact;
}

export interface Module {
  id: string;
  name: string;
  code: string;
  description: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt: string;
  children?: Module[];
}

export interface Plan {
  id: string;
  name: 'Basic' | 'Standard' | 'Premium' | 'Enterprise';
  priceMonthly: number | null;
  priceYearly: number | null;
  features: string[];
  isPopular: boolean;
}

export interface AdminUser {
  id: string;
  fullName: string;
  role: string;
  tenant: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  createdAt: string;
  avatar: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  adminUser: string;
  tenant: string;
  action: string;
  entityType: string;
  entity: string;
  details: string;
  severity: 'info' | 'warning' | 'error';
}
