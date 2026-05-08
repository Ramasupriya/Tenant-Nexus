import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Users, Server, HardDrive, Activity, TrendingUp, Building2, Blocks, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTenants, mockModules, mockPlans, mockAuditLogs } from '@/lib/mock-data';

const areaData = [
  { name: 'Jan', registrations: 4 },
  { name: 'Feb', registrations: 7 },
  { name: 'Mar', registrations: 5 },
  { name: 'Apr', registrations: 12 },
  { name: 'May', registrations: 18 },
  { name: 'Jun', registrations: 15 },
];

const pieData = [
  { name: 'Basic', value: mockTenants.filter(t => t.plan === 'Basic').length, color: 'hsl(var(--chart-1))' },
  { name: 'Standard', value: mockTenants.filter(t => t.plan === 'Standard').length, color: 'hsl(var(--chart-2))' },
  { name: 'Premium', value: mockTenants.filter(t => t.plan === 'Premium').length, color: 'hsl(var(--chart-3))' },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const kpis = [
    { title: 'Total Tenants', value: mockTenants.length, icon: Building2, trend: '+12%', trendUp: true, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { title: 'Active Tenants', value: mockTenants.filter(t => t.status === 'Active').length, icon: Users, trend: '+5%', trendUp: true, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Total Modules', value: mockModules.length, icon: Blocks, trend: '0%', trendUp: true, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { title: 'Active Plans', value: mockPlans.length, icon: CreditCard, trend: '+1', trendUp: true, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  ];

  if (loading) {
    return <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1,2,3,4].map(i => <div key={i} className="h-32 bg-card rounded-xl border border-border/50"></div>)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-96 bg-card rounded-xl border border-border/50"></div>
        <div className="h-96 bg-card rounded-xl border border-border/50"></div>
      </div>
    </div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your MPORTO instance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <Card key={i} className="relative overflow-hidden hover-elevate transition-all border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                  <p className="text-3xl font-bold tracking-tighter">{kpi.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${kpi.bg}`}>
                  <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm">
                <TrendingUp className={`w-4 h-4 ${kpi.trendUp ? 'text-emerald-500' : 'text-red-500'}`} />
                <span className={kpi.trendUp ? 'text-emerald-500 font-medium' : 'text-red-500 font-medium'}>{kpi.trend}</span>
                <span className="text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Monthly Tenant Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="registrations" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorReg)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Plan Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Health & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Server className="w-4 h-4 text-primary" /> Server Uptime
                </div>
                <span className="text-sm text-emerald-500 font-medium">99.99%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '99.99%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <HardDrive className="w-4 h-4 text-cyan-500" /> Storage Capacity
                </div>
                <span className="text-sm font-medium">64%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '64%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Activity className="w-4 h-4 text-violet-500" /> API Requests (Last 24h)
                </div>
                <span className="text-sm font-medium">1.2M / 2M</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-violet-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Latest Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {mockAuditLogs.slice(0, 4).map((log, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== 3 && <div className="absolute left-[11px] top-8 bottom-[-24px] w-0.5 bg-border/50"></div>}
                  <div className="relative z-10 w-6 h-6 rounded-full bg-primary/10 border-2 border-background flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">{log.adminUser}</span> {log.details}
                    </p>
                    <p className="text-xs text-muted-foreground">{new Date(log.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}