import React, { useState, useEffect } from 'react';
import { Search, MoreVertical, Plus, UserCog, UserX } from 'lucide-react';
import { mockAdminUsers } from '@/lib/mock-data';
import { AdminUser } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function AdminUsers() {
  const [data, setData] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockAdminUsers);
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const filteredData = data.filter(user => {
    if (filter === 'all') return true;
    return user.status.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Users</h1>
          <p className="text-muted-foreground mt-1">Manage personnel access across tenants.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add User
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-4 rounded-xl border border-border/50 shadow-sm">
        <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All Users</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="inactive">Inactive</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-9 w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-48 bg-card rounded-xl border border-border/50 animate-pulse"></div>
          ))
        ) : (
          filteredData.map(user => (
            <div key={user.id} className="bg-card rounded-xl border border-border/50 p-5 shadow-sm hover-elevate transition-all flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <Avatar className="w-12 h-12 border-2 border-background">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.fullName.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="-mr-2 -mt-2 text-muted-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem><UserCog className="w-4 h-4 mr-2" /> Edit Role</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className={user.status === 'Active' ? 'text-amber-600' : 'text-emerald-600'}>
                      <UserX className="w-4 h-4 mr-2" /> {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <div className="mb-4 flex-1">
                <h3 className="font-semibold text-lg">{user.fullName}</h3>
                <p className="text-sm text-muted-foreground mb-2">{user.tenant}</p>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="font-normal text-xs">{user.role}</Badge>
                  <Badge variant="outline" className={`font-normal text-xs ${user.status === 'Active' ? 'text-emerald-500 border-emerald-200' : 'text-slate-500 border-slate-200'}`}>
                    {user.status}
                  </Badge>
                </div>
              </div>
              
              <div className="text-xs text-muted-foreground pt-4 border-t border-border/50 flex justify-between">
                <span>Last login:</span>
                <span>{new Date(user.lastLogin).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}