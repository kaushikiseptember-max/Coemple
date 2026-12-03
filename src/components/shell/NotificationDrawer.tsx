import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { timeAgo } from '../../lib/utils';
import { Bell, Flame, FileText, AlertTriangle, UserPlus, CheckCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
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

  const handleNotificationClick = (id: string, linkRoute?: string) => {
    markNotificationRead(id);
    if (linkRoute) {
      onClose();
      navigate(linkRoute);
    }
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Notification Center"
      description="Live workspace alerts, lead detections and proposal activity"
      width="md"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#E7E7EB] dark:border-[#27272F]">
          <span className="text-xs font-semibold text-[#71717A] dark:text-[#A1A1AA]">
            {notifications.filter((n) => !n.read).length} Unread Notifications
          </span>
          <Button
            size="xs"
            variant="ghost"
            onClick={markAllNotificationsRead}
            leftIcon={<CheckCheck className="w-3.5 h-3.5" />}
          >
            Mark all read
          </Button>
        </div>

        {notifications.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#71717A] dark:text-[#A1A1AA]">
            No notifications in your feed.
          </div>
        ) : (
          <div className="space-y-2.5">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif.id, notif.linkRoute)}
                className={cn(
                  'group p-3 rounded-lg border transition-all cursor-pointer',
                  notif.read
                    ? 'border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] opacity-80'
                    : 'border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#FDFDFF] dark:bg-[#1A1A24] shadow-subtle'
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded bg-[#F5F3FF] dark:bg-[#201D38] shrink-0 mt-0.5">
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] truncate">
                        {notif.title}
                      </h4>
                      <span className="text-[10px] text-[#8B8B95] dark:text-[#71717A] shrink-0">
                        {timeAgo(notif.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                      {notif.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
};
