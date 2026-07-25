import PermissionSwitch from "../../../ui/PermissionSwitch";

type Props = {
    notification: any;
    onToggle: (id: number) => void;
};

export default function NotificationCard({
    notification,
    onToggle,
}: Props) {
    if (!notification) return null;

    return (
        <div className="flex justify-between items-center gap-6">
            <div className="flex flex-col justify-center items-start gap-2 flex-1">
                <h3 className="text-neutral-900 text-xl font-medium font-['Urbanist'] leading-8">
                    {notification?.title ?? "-"}
                </h3>

                <p className="text-zinc-800 text-base font-normal font-['Urbanist'] leading-6">
                    {notification?.description ?? "-"}
                </p>
            </div>

            <PermissionSwitch
                checked={notification.enabled}
                onChange={() => onToggle(notification.id)}
            />
        </div>
    );
}