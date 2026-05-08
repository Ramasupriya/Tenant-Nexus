import { Tenant, Module, Plan, AdminUser, AuditLog } from './types';

export const mockTenants: Tenant[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `tnt_${i + 1}`,
  name: `Tenant ${i + 1} Corp`,
  key: `TNT${i + 1}`,
  plan: ['Basic', 'Standard', 'Premium'][i % 3] as 'Basic' | 'Standard' | 'Premium',
  timezone: 'America/New_York',
  status: i % 5 === 0 ? 'Inactive' : (i % 7 === 0 ? 'Terminated' : 'Active'),
  createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
  address: {
    label: 'HQ',
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'USA',
    isPrimary: true,
  },
  contact: {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '555-123-4567',
    role: 'Admin',
  },
}));

export const mockModules: Module[] = [
  {
    id: 'mod_1',
    name: 'Driver App',
    code: 'DRV',
    description: 'Mobile application for drivers',
    status: 'Active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    children: [
      {
        id: 'mod_1_1',
        name: 'Navigation & Routing',
        code: 'DRV-NAV',
        description: 'In-app navigation',
        status: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'mod_1_2',
        name: 'Real-time Tracking',
        code: 'DRV-TRK',
        description: 'GPS tracking',
        status: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: 'mod_2',
    name: 'Dock Management',
    code: 'DCK',
    description: 'Manage warehouse docks',
    status: 'Active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    children: [
      {
        id: 'mod_2_1',
        name: 'Appointment Scheduling',
        code: 'DCK-APP',
        description: 'Dock appointments',
        status: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: 'mod_3',
    name: 'Dock Scheduling',
    code: 'D-SCH',
    description: 'Advanced scheduling for carriers',
    status: 'Inactive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mod_4',
    name: 'Operation Analytics',
    code: 'OPS-ANL',
    description: 'Analytics dashboards',
    status: 'Active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const mockPlans: Plan[] = [
  {
    id: 'pln_1',
    name: 'Basic',
    priceMonthly: 29,
    priceYearly: 29 * 12 * 0.8,
    features: ['Up to 5 Users', 'Basic Modules', 'Email Support'],
    isPopular: false,
  },
  {
    id: 'pln_2',
    name: 'Standard',
    priceMonthly: 79,
    priceYearly: 79 * 12 * 0.8,
    features: ['Up to 20 Users', 'All Standard Modules', 'Priority Email Support', 'Custom Reporting'],
    isPopular: true,
  },
  {
    id: 'pln_3',
    name: 'Premium',
    priceMonthly: 149,
    priceYearly: 149 * 12 * 0.8,
    features: ['Unlimited Users', 'All Modules', '24/7 Phone Support', 'Dedicated Account Manager', 'API Access'],
    isPopular: false,
  },
  {
    id: 'pln_4',
    name: 'Enterprise',
    priceMonthly: null,
    priceYearly: null,
    features: ['Custom Deployments', 'White Labeling', 'SLA Guarantee', 'On-premise Options'],
    isPopular: false,
  }
];

export const mockAdminUsers: AdminUser[] = Array.from({ length: 8 }).map((_, i) => ({
  id: `usr_${i + 1}`,
  fullName: `Admin User ${i + 1}`,
  role: i === 0 ? 'Super Admin' : 'Admin',
  tenant: i === 0 ? 'MPORTO Internal' : `Tenant ${i} Corp`,
  status: i === 3 ? 'Inactive' : 'Active',
  lastLogin: new Date(Date.now() - Math.random() * 10000000).toISOString(),
  createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
  avatar: `https://i.pravatar.cc/150?u=${i}`,
}));

export const mockAuditLogs: AuditLog[] = Array.from({ length: 25 }).map((_, i) => ({
  id: `log_${i + 1}`,
  timestamp: new Date(Date.now() - Math.random() * 100000000).toISOString(),
  adminUser: `Admin User ${(i % 8) + 1}`,
  tenant: `Tenant ${(i % 15) + 1} Corp`,
  action: ['Create', 'Update', 'Delete', 'Login'][i % 4],
  entityType: ['Tenant', 'User', 'Module', 'Settings'][i % 4],
  entity: `Entity_${i + 1}`,
  details: `Performed action ${['Create', 'Update', 'Delete', 'Login'][i % 4]} on ${['Tenant', 'User', 'Module', 'Settings'][i % 4]}`,
  severity: i % 10 === 0 ? 'error' : (i % 5 === 0 ? 'warning' : 'info'),
}));
