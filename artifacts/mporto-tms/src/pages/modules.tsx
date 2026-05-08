import React, { useState, useEffect } from 'react';
import { Plus, Search, ChevronRight, ChevronDown } from 'lucide-react';
import { mockModules } from '@/lib/mock-data';
import { Module } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { AddModuleDialog } from '@/components/add-module-dialog';

function ModuleRow({ module, depth = 0 }: { module: Module, depth?: number }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = module.children && module.children.length > 0;

  return (
    <>
      <tr className={`border-b border-border/50 hover:bg-muted/50 transition-colors ${depth > 0 ? 'bg-muted/10' : ''}`}>
        <td className="px-6 py-4">
          <div className="flex items-center" style={{ paddingLeft: `${depth * 1.5}rem` }}>
            {hasChildren ? (
              <button 
                onClick={() => setExpanded(!expanded)} 
                className="mr-2 p-1 rounded-md hover:bg-secondary text-muted-foreground"
              >
                {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ) : (
              <div className="w-6 mr-2"></div>
            )}
            <span className={`font-medium ${depth > 0 ? 'text-muted-foreground' : ''}`}>{module.name}</span>
          </div>
        </td>
        <td className="px-6 py-4 text-muted-foreground font-mono text-sm">{module.code}</td>
        <td className="px-6 py-4 text-muted-foreground">{module.description}</td>
        <td className="px-6 py-4">
          <Badge variant={module.status === 'Active' ? 'default' : 'secondary'} 
                 className={module.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 hover:bg-emerald-200' : ''}>
            {module.status}
          </Badge>
        </td>
        <td className="px-6 py-4 text-right">
          <Switch checked={module.status === 'Active'} />
        </td>
      </tr>
      {expanded && module.children?.map(child => (
        <ModuleRow key={child.id} module={child} depth={depth + 1} />
      ))}
    </>
  );
}

export default function Modules() {
  const [data, setData] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockModules);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Modules</h1>
          <p className="text-muted-foreground mt-1">Manage system features and components available to tenants.</p>
        </div>
        <Button className="gap-2" onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4" /> Add Module
        </Button>
      </div>

      <div className="flex gap-4 items-center bg-card p-4 rounded-xl border border-border/50 shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search modules..." className="pl-9" />
        </div>
      </div>

      <div className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary/50 text-muted-foreground border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-medium">Module Name</th>
                <th className="px-6 py-4 font-medium">Code</th>
                <th className="px-6 py-4 font-medium">Description</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Toggle</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="border-b border-border/50">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className="px-6 py-4"><Skeleton className="h-5 w-full" /></td>
                    ))}
                  </tr>
                ))
              ) : data.length ? (
                data.map(module => <ModuleRow key={module.id} module={module} />)
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                    No modules found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <AddModuleDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}