'use client';

import { useGetClientsQuery } from '@/src/services/api';
import { 
  Users, 
  TrendingUp, 
  UserCheck, 
  ArrowUpRight,
  Activity,
  Plus
} from 'lucide-react';
import { Skeleton } from '@/src/components/ui/skeleton';

import { useTranslations } from 'next-intl';

export default function DashboardSummary() {
  const { data, isLoading } = useGetClientsQuery();
  const t = useTranslations('Dashboard');

  const stats = [
    { name: t('totalClients'), value: '1,284', icon: Users, color: 'blue', change: '+12%' },
    { name: t('activeProjects'), value: '42', icon: Activity, color: 'green', change: '+5%' },
    { name: t('newLeads'), value: '156', icon: UserCheck, color: 'purple', change: '+18%' },
    { name: t('revenue'), value: '$45,210', icon: TrendingUp, color: 'orange', change: '+24%' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('overview')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('welcome')}</p>
        </div>
        <div className="flex gap-3">
          <button className="h-10 px-4 rounded-xl bg-background border border-gray-200 dark:border-gray-800 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-foreground">
            {t('exportReport')}
          </button>
          <button className="h-10 px-4 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
            <Plus size={18} />
            {t('newDeal')}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-background p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 dark:text-${stat.color}-400 group-hover:bg-${stat.color}-600 group-hover:text-white transition-all`}>
                  <Icon size={24} />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 dark:text-${stat.color}-400`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</h3>
              <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Clients List */}
        <div className="lg:col-span-2 bg-background rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b dark:border-gray-800 flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">{t('recentClients')}</h2>
            <button className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
              {t('viewAll')} <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="divide-y dark:divide-gray-800">
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <div key={i} className="p-4 flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full dark:bg-gray-800" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-3 w-1/4 dark:bg-gray-800" />
                    <Skeleton className="h-2 w-1/3 dark:bg-gray-800" />
                  </div>
                </div>
              ))
            ) : (
              data?.users.slice(0, 5).map((client) => (
                <div key={client.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold overflow-hidden border dark:border-blue-800/30">
                      <img src={client.avatar} alt="" className="object-cover h-full w-full" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{client.fullName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{client.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-foreground">{t('active')}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">2 {t('minsAgo')}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-background rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">{t('activityFeed')}</h2>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="relative flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-blue-600 ring-4 ring-blue-50 dark:ring-blue-900/20" />
                  {i !== 4 && <div className="w-0.5 flex-1 bg-gray-100 dark:bg-gray-800 my-1" />}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-bold text-foreground">{t('addedNewClient')}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">System processed a new user from DummyJSON</p>
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold mt-2">12:45 PM</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
