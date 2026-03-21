import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, Organization, Location, AppRole, RBACPermissions } from '@/types';
import { ROLE_PERMISSIONS } from '@/types';
import { mockUsers, mockOrganization, mockLocations } from '@/data/mock-data';

interface AuthContextType {
  currentUser: User;
  organization: Organization;
  locations: Location[];
  currentLocationId: string | 'all';
  setCurrentLocationId: (id: string | 'all') => void;
  switchUser: (userId: string) => void;
  permissions: RBACPermissions;
  hasModule: (module: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

function mergePermissions(roles: AppRole[]): RBACPermissions {
  const merged: RBACPermissions = {
    modules: [], can_create_orders: false, can_edit_orders: false, can_delete_orders: false,
    can_change_status: false, can_view_finance: false, can_manage_finance: false,
    can_view_salary: false, can_manage_salary: false, can_view_reports: false,
    can_manage_settings: false, can_manage_users: false, can_view_all_locations: false,
  };
  const moduleSet = new Set<string>();
  for (const role of roles) {
    const p = ROLE_PERMISSIONS[role];
    p.modules.forEach(m => moduleSet.add(m));
    for (const key of Object.keys(p) as (keyof RBACPermissions)[]) {
      if (key === 'modules') continue;
      if ((p as any)[key] === true) (merged as any)[key] = true;
    }
  }
  merged.modules = Array.from(moduleSet);
  return merged;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUserId, setCurrentUserId] = useState('u-1');
  const [currentLocationId, setCurrentLocationId] = useState<string | 'all'>('all');

  const currentUser = mockUsers.find(u => u.id === currentUserId) || mockUsers[0];
  const permissions = mergePermissions(currentUser.roles);

  return (
    <AuthContext.Provider value={{
      currentUser,
      organization: mockOrganization,
      locations: mockLocations,
      currentLocationId,
      setCurrentLocationId,
      switchUser: setCurrentUserId,
      permissions,
      hasModule: (m: string) => permissions.modules.includes(m),
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
