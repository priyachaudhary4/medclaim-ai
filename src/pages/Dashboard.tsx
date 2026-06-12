import { MainLayout } from '../components/layout/MainLayout';
import { StatCards } from '../components/dashboard/StatCards';
import { AIHealthSummary } from '../components/dashboard/AIHealthSummary';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { QuickActions } from '../components/dashboard/QuickActions';
import { RecommendedDepartments } from '../components/dashboard/RecommendedDepartments';
import { BottomCards } from '../components/dashboard/BottomCards';
import { AIAssistantPanel } from '../components/dashboard/AIAssistantPanel';

export function Dashboard() {
  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 pb-6">
        
        {/* Main Content Area (Left/Center) */}
        <div className="flex-1 flex flex-col min-w-0">
          <StatCards />
          
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4 lg:gap-6 mt-4 lg:mt-6">
            <AIHealthSummary />
            <RecentActivity />
          </div>

          <RecommendedDepartments />
          
          <BottomCards />
        </div>

        {/* AI Assistant Panel (Right Sidebar) */}
        <div className="hidden xl:block w-[320px] 2xl:w-[350px] flex-shrink-0 h-full overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="space-y-4 lg:space-y-6">
            <AIAssistantPanel />
            <QuickActions />
          </div>
        </div>
        
        {/* Show QuickActions below on smaller screens */}
        <div className="xl:hidden mt-6">
          <QuickActions />
        </div>
      </div>
    </MainLayout>
  );
}
