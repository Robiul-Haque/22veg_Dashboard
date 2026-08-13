import useNotification from "../../../../hooks/useNotification";
import Button from "../../../ui/Button";
import Loading from "../../../ui/Loading";
import NotificationCard from "./NotificationCard";

export default function Notifications() {
  const { notifications, loading, handleToggle, handleSave } = useNotification();

  if (loading) return <div className="bg-white rounded-2xl p-6"><Loading /></div>;

  return (
    <div className="space-y-2 font-cormorant">
      {/* Header */}
      <div className="flex flex-col gap-1.5 min-w-0">
        <h2 className="text-2xl sm:text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Manage Notification
        </h2>

        <p className="max-w-4xl text-[#64748B] text-sm sm:text-[16px] font-normal leading-6 font-cormorant">
          Manage how and when you receive updates about orders,
          deliveries, payments, and account activity.
        </p>
      </div>

      {/* Header Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Notification List */}
      <div className="flex flex-col">
        {(notifications ?? []).length > 0 ? (
          notifications.map((notification: any, index: number) => (
            <NotificationCard
              key={notification.id ?? index}
              notification={notification}
              isLast={index === notifications.length - 1}
              onToggle={handleToggle}
            />
          ))
        ) : (
          <div className="py-16 text-center text-gray-500">
            No notifications found.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex pt-6 justify-end">
        <Button
          onClick={handleSave}
          className="w-full sm:w-auto"
        >
          <span className="text-sm font-bold text-white">Save Changes</span>
        </Button>
      </div>
    </div>
  );
}