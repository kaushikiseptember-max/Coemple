import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { timeAgo } from '../../lib/utils';
import { Bell, Flame, FileText, AlertTriangle, UserPlus, CheckCheck, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'hot_lead':
        return <Flame className="w-4 h-4 text-[#8F7CFF]" />;
      case 'proposal_activity':
      case 'report_ready':
        return <FileText className="w-4 h-4 text-[#5475D6]" />;
      case 'workload_alert':
        return <AlertTriangle className="w-4 h-4 text-[#D99727]" />;
      case 'hiring_match':
        return <UserPlus className="w-4 h-4 text-[#2D9B68]" />;
      default:
        return <Bell className="w-4 h-4 text-[#71717A]" />;
    }
  };

  const handleOpenNotif = (id: string, linkRoute?: string) => {
    markNotificationRead(id);
    if (linkRoute) navigate(linkRoute);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Notification Center
          </h1>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Real-time workspace triggers, buyer intent detections and team alerts.
          </p>
        </div>

        <Button
          size="xs"
          variant="outline"
          onClick={markAllNotificationsRead}
          leftIcon={<CheckCheck className="w-3.5 h-3.5" />}
        >
          Mark all as read
        </Button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            hoverable
            onClick={() => handleOpenNotif(notif.id, notif.linkRoute)}
            className={cn(
              'p-4 flex items-start gap-4 transition-all',
              notif.read ? 'opacity-80' : 'border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#FDFDFF] dark:bg-[#1A1A24]'
            )}
          >
            <div className="p-2 rounded-lg bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] shrink-0">
              {getIcon(notif.type)}
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {notif.title}
                </h3>
                <span className="text-[11px] text-[#8B8B95] dark:text-[#71717A] shrink-0">
                  {timeAgo(notif.timestamp)}
                </span>
              </div>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                {notif.description}
              </p>
            </div>

            {notif.linkRoute && (
              <Button size="xs" variant="ghost" className="shrink-0" rightIcon={<ArrowRight className="w-3 h-3" />}>
                View
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
