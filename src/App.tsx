import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { UIPreferencesProvider } from "@/contexts/UIPreferencesContext";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import Orders from "@/pages/Orders";
import Sales from "@/pages/Sales";
import Tasks from "@/pages/Tasks";
import Announcements from "@/pages/Announcements";
import Cashboxes from "@/pages/finance/Cashboxes";
import Salary from "@/pages/finance/Salary";
import Transactions from "@/pages/finance/Transactions";
import Reports from "@/pages/analytics/Reports";
import Calls from "@/pages/analytics/Calls";
import Ads from "@/pages/analytics/Ads";
import Counterparties from "@/pages/Counterparties";
import Settings from "@/pages/Settings";
import Notifications from "@/pages/Notifications";
import Help from "@/pages/Help";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <UIPreferencesProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/announcements" element={<Announcements />} />
                <Route path="/finance/cashboxes" element={<Cashboxes />} />
                <Route path="/finance/salary" element={<Salary />} />
                <Route path="/finance/transactions" element={<Transactions />} />
                <Route path="/analytics/reports" element={<Reports />} />
                <Route path="/analytics/calls" element={<Calls />} />
                <Route path="/analytics/ads" element={<Ads />} />
                <Route path="/counterparties" element={<Counterparties />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/help" element={<Help />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </UIPreferencesProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
