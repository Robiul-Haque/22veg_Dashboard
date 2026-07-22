import { Bell, Plus } from "lucide-react";

interface Props {
  userName?: string;
  onCreateOrder?: () => void;
  onNotification?: () => void;
}

const WelcomeHeader = ({
  userName = "Sarah",
  onCreateOrder,
  onNotification,
}: Props) => {
  return (
    <section className="rounded-3xl bg-white p-6">

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}

        <div>

          <h1 className="text-[32px] font-medium text-neutral-950">
            Welcome back, {userName}!
          </h1>

          <p className="mt-1 text-base text-slate-500">
            Here is your activity up to date.
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          <button
            onClick={onCreateOrder}
            className="flex h-10 items-center gap-2 rounded-md bg-forest-green px-5 text-sm font-medium text-white transition hover:bg-forest-green-hover"
          >
            <Plus size={16} />

            Create New Order
          </button>

          <button
            onClick={onNotification}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200"
          >
            <Bell size={20} />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>

        </div>

      </div>

    </section>
  );
};

export default WelcomeHeader;