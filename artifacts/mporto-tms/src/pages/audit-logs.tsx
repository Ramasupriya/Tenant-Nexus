import React, { useState, useEffect } from 'react';
import { Search, Filter, ShieldAlert, Info, AlertTriangle, AlertCircle } from 'lucide-react';
import { mockAuditLogs } from '@/lib/mock-data';
import { AuditLog } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export default function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLogs(mockAuditLogs);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const getSeverityIcon = (severity: string) => {
    switch(severity) {
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getActionColor = (action: string) => {
    switch(action.toLowerCase()) {
      case 'create': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'update': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'delete': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
          <p className="text-muted-foreground mt-1">System-wide activity trail and security events.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" /> Filters
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search events, users, or entities..." className="pl-9 bg-card" />
      </div>

      <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6 relative">
        <div className="absolute left-[44px] top-6 bottom-6 w-0.5 bg-border/50 hidden sm:block"></div>
        
        <div className="space-y-8">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex gap-4 relative z-10">
                <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                <div className="space-y-2 flex-1 pt-1">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))
          ) : (
            logs.map((log) => (
              <div key={log.id} className="flex flex-col sm:flex-row gap-4 relative z-10 group">
                <div className="w-10 h-10 rounded-full bg-background border-2 border-border/50 flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-colors">
                  {getSeverityIcon(log.severity)}
                </div>
                
                <div className="flex-1 bg-muted/30 p-4 rounded-lg border border-transparent group-hover:border-border/50 group-hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className={`font-medium ${getActionColor(log.action)}`}>
                        {log.action}
                      </Badge>
                      <span className="text-sm font-semibold">{log.adminUser}</span>
                      <span className="text-sm text-muted-foreground">on</span>
                      <span className="text-sm font-medium">{log.entityType}</span>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                  
                  <p className="text-sm text-foreground/90">{log.details}</p>
                  
                  <div className="mt-3 flex gap-2">
                    <Badge variant="secondary" className="text-xs font-normal">Tenant: {log.tenant}</Badge>
                    <Badge variant="secondary" className="text-xs font-normal">ID: {log.entity}</Badge>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}