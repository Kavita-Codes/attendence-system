import { AlertTriangle, Bell, CheckCircle2 } from "lucide-react";
import Button from "../../components/Button";
import { Card } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/helpers";

const StudentNotifications = () => {
  const { user } = useAuth();
  const { notificationsForStudent, markNotificationRead } = useData();
  const { showToast } = useToast();

  const items = [...notificationsForStudent(user?.id)].sort((a, b) =>
    a.date < b.date ? 1 : -1
  );

  const handleRead = (item) => {
    markNotificationRead(item.id);
    showToast("Marked as read");
  };

  return (
    <>
      <PageHeader title="Notifications" subtitle={`${items.length} alerts and updates`} />

      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex items-start gap-3">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  item.type === "alert"
                    ? "bg-red-50 text-red-600 dark:bg-[#251212] dark:text-red-400"
                    : "bg-green-50 text-green-700 dark:bg-[#12251a] dark:text-green-400"
                }`}
              >
                {item.type === "alert" ? <AlertTriangle size={17} /> : <Bell size={17} />}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-[14px] font-medium text-slate-900 dark:text-white">
                    {item.title}
                  </p>
                  {!item.read && (
                    <span className="rounded-full bg-green-600 px-2 py-0.5 text-[11px] font-medium text-white">
                      New
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-slate-500 dark:text-slate-400">{item.message}</p>
                <p className="text-[12px] text-slate-400">{formatDate(item.date)}</p>
              </div>
              {!item.read && (
                <Button variant="subtle" onClick={() => handleRead(item)}>
                  <CheckCircle2 size={15} />
                  Mark read
                </Button>
              )}
            </div>
          </Card>
        ))}

        {items.length === 0 && (
          <Card className="p-8 text-center text-[14px] text-slate-400">
            No notifications yet.
          </Card>
        )}
      </div>
    </>
  );
};

export default StudentNotifications;
