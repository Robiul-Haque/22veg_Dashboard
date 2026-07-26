import { CirclePlus } from "lucide-react";
import Button from "../../../ui/Button";

export default function SupportHeader({
  onNewTicket,
}: any) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">
          Help & Support
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          View your support tickets, chat with our support team, and create new
          support requests.
        </p>
      </div>

      <Button
        onClick={onNewTicket}
        className="inline-flex items-center gap-2"
      >
        <CirclePlus className="h-5 w-5" />
        New Ticket
      </Button>
    </div>
  );
}