import useNotification from "../../../../hooks/useNotification";
import Button from "../../../ui/Button";
import Loading from "../../../ui/Loading";
import NotificationCard from "./NotificationCard";

export default function Notifications() {
  const {
    notifications,
    loading,
    saving,
    handleToggle,
    handleSave,
  } = useNotification();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-8">
        <Loading />
      </div>
    );
  }

  return (
    <div >
      {/* Header */}
      <div className="flex flex-col gap-3">
        <h2 className="text-neutral-900 text-2xl font-semibold font-['Cormorant_Garamond']">
          Manage Notification
        </h2>

        <p className="text-slate-500 text-base font-normal font-['Cormorant_Garamond'] leading-6 max-w-4xl">
          Manage how and when you receive updates about orders,
          deliveries, payments, and account activity.
        </p>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Notification List */}
      <div className="flex flex-col ">
        {(notifications ?? []).length > 0 ? (
          notifications.map((notification: any, index: number) => (
            <div key={notification.id}>
              <NotificationCard
                notification={notification}
                onToggle={handleToggle}
              />

              {index !== notifications.length - 1 && (
                <div className="h-px bg-gray-100 mt-8" />
              )}
            </div>
          ))
        ) : (
          <div className="py-16 text-center text-gray-500">
            No notifications found.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex mt-8 justify-end">
        <Button
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}