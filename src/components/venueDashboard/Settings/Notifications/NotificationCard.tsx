import PermissionSwitch from "../../../ui/PermissionSwitch";

type Props = {
    notification: any;
    isLast?: boolean;
    onToggle: (id: number) => void;
};

export default function NotificationCard({ notification, isLast = false, onToggle }: Props) {
    if (!notification) return null;

    return (
        <div className={`flex items-center justify-between gap-6 py-3.5 ${!isLast ? "border-b border-[#F4F4F4]" : ""}`}>
            <div className="flex flex-col justify-center items-start gap-1 flex-1 min-w-0">
                <h3 className="text-neutral-dark text-base sm:text-lg font-semibold font-cormorant leading-tight">
                    {notification?.title ?? "-"}
                </h3>

                <p className="text-[#64748B] text-sm font-normal font-cormorant leading-snug">
                    {notification?.description ?? "-"}
                </p>
            </div>

            <PermissionSwitch
                checked={Boolean(notification.enabled)}
                onChange={() => onToggle(notification.id)}
            />
        </div>
    );
}