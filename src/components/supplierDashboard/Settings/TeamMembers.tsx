import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Copy, Trash2, X, Check } from "lucide-react";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";

type PermissionKey = | "orders" | "companyDetails" | "documents" | "teamMembers" | "priceLists";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  permissions: Record<PermissionKey, boolean>;
}

type InviteRole = | "Accountant" | "Director" | "Manager" | "Chef" | "Front of House Staff" | "Kitchen Staff" | "Sales Representative" | "Warehouse Staff";

interface InvitePermissions {
  orders: boolean;
  companyDetails: boolean;
  documents: boolean;
  teamMembers: boolean;
  priceLists: boolean;
}

const PERMISSION_COLUMNS: { key: PermissionKey; label: string; description: string; }[] = [
  {
    key: "orders",
    label: "Orders",
    description: "Create, edit, place and view orders.",
  },
  {
    key: "companyDetails",
    label: "Company Details",
    description:
      "Company information, delivery addresses, contacts and notification settings, etc",
  },
  {
    key: "documents",
    label: "Documents",
    description:
      "View and download orders, invoices, credit notes and statements.",
  },
  {
    key: "teamMembers",
    label: "Team Members",
    description:
      "Invite, remove and manage team members and their permissions.",
  },
  {
    key: "priceLists",
    label: "Price Lists",
    description: "Upload, edit and manage price lists.",
  },
];

const MOCK_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Michael Johnson",
    email: "michael@example.com",
    role: "Accountant",
    avatar: "https://i.pravatar.cc/40?img=12",
    permissions: {
      orders: true,
      companyDetails: true,
      documents: true,
      teamMembers: true,
      priceLists: true,
    },
  },
  {
    id: "2",
    name: "Sarah Smith",
    email: "sarah@example.com",
    role: "Operations Manager",
    avatar: "https://i.pravatar.cc/40?img=47",
    permissions: {
      orders: true,
      companyDetails: false,
      documents: true,
      teamMembers: false,
      priceLists: true,
    },
  },
  {
    id: "3",
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Director",
    avatar: "https://i.pravatar.cc/40?img=5",
    permissions: {
      orders: true,
      companyDetails: true,
      documents: true,
      teamMembers: true,
      priceLists: true,
    },
  },
  {
    id: "4",
    name: "Alex Turner",
    email: "alex@example.com",
    role: "Sales Representative",
    avatar: "https://i.pravatar.cc/40?img=60",
    permissions: {
      orders: true,
      companyDetails: false,
      documents: true,
      teamMembers: false,
      priceLists: false,
    },
  },
  {
    id: "5",
    name: "David Miller",
    email: "david@example.com",
    role: "Warehouse Staff",
    avatar: "https://i.pravatar.cc/40?img=33",
    permissions: {
      orders: true,
      companyDetails: false,
      documents: false,
      teamMembers: false,
      priceLists: false,
    },
  },
];

const INVITE_ROLES: InviteRole[] = ["Accountant", "Director", "Manager", "Chef", "Front of House Staff", "Kitchen Staff", "Sales Representative", "Warehouse Staff"];

// Toggle Switch

const Toggle: React.FC<{ checked: boolean; onChange: () => void; ariaLabel?: string; }> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className={cn(
      "relative inline-flex h-5.5 w-10.5 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200",
      checked ? "bg-[#013220]" : "bg-[#D1D5DB]"
    )}
  >
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
      className={cn(
        "inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200",
        checked ? "translate-x-5" : "translate-x-px"
      )}
    />
  </button>
);

// Invite Modal

interface InviteModalProps {
  open: boolean;
  onClose: () => void;
  onInvite: (member: Omit<TeamMember, "id">) => void;
}

const InviteModal: React.FC<InviteModalProps> = ({ open, onClose, onInvite }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<InviteRole | "">("");
  const [perms, setPerms] = useState<InvitePermissions>({
    orders: true,
    companyDetails: true,
    documents: true,
    teamMembers: false,
    priceLists: true,
  });

  const togglePerm = (key: keyof InvitePermissions) =>
    setPerms((p) => ({ ...p, [key]: !p[key] }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !role) return;
    onInvite({
      name: name.trim(),
      email: email.trim(),
      role,
      avatar: `https://i.pravatar.cc/40?u=${Date.now()}`,
      permissions: { ...perms },
    });
    setName("");
    setEmail("");
    setRole("");
    setPerms({
      orders: true,
      companyDetails: true,
      documents: true,
      teamMembers: false,
      priceLists: true,
    });
    onClose();
  };

  const inputCls =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none focus:border-[#013220] transition-colors";

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50"
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-[#E5E7EB] overflow-hidden">
              {/* Header */}
              <div className="flex items-start justify-between px-6 pt-6 pb-0">
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-[#111827]">
                    Invite staff member
                  </h3>
                  <p className="mt-1 font-cormorant text-sm text-[#6B7280]">
                    They'll receive an email invitation to join your supplier account.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-4 mt-0.5 text-[#9CA3AF] hover:text-[#374151] transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-cormorant text-sm font-semibold text-[#111827]">
                    Full Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Johnson"
                    className={inputCls}
                    required
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-cormorant text-sm font-semibold text-[#111827]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@acme.co.uk"
                    className={inputCls}
                    required
                  />
                </div>

                {/* Role dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-cormorant text-sm font-semibold text-[#111827]">
                    Role
                  </label>
                  <div className="relative">
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as InviteRole)}
                      className={cn(inputCls, "appearance-none pr-9 cursor-pointer")}
                      required
                    >
                      <option value="" disabled>Select a role</option>
                      {INVITE_ROLES.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Permissions List */}
                <div className="flex flex-col gap-3 pt-1">
                  <p className="font-cormorant text-sm font-bold text-[#111827]">
                    Permissions
                  </p>
                  <div className="flex flex-col gap-3.5">
                    {PERMISSION_COLUMNS.map(({ key, label, description }) => (
                      <label
                        key={key}
                        className="flex items-start gap-3 cursor-pointer select-none group"
                      >
                        <button
                          type="button"
                          onClick={() => togglePerm(key as keyof InvitePermissions)}
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                            perms[key as keyof InvitePermissions]
                              ? "border-[#013220] bg-[#013220]"
                              : "border-[#D1D5DB] bg-white group-hover:border-gray-400"
                          )}
                        >
                          {perms[key as keyof InvitePermissions] && (
                            <Check className="h-3 w-3 text-white stroke-3" />
                          )}
                        </button>
                        <div className="flex flex-col text-left">
                          <span className="font-cormorant text-sm font-semibold text-[#111827]">
                            {label}
                          </span>
                          <span className="font-cormorant text-xs text-[#6B7280]">
                            {description}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-cormorant text-sm font-medium text-[#374151] px-5 py-2.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB] transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 font-cormorant text-sm font-semibold text-white bg-[#013220] px-5 py-2.5 rounded-lg hover:bg-[#002214] transition"
                  >
                    <Plus className="h-4 w-4" />
                    Send invitation
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export const TeamMembers: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>(MOCK_MEMBERS);
  const [showInvite, setShowInvite] = useState(false);

  const handleToggle = (memberId: string, key: PermissionKey) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? {
            ...m,
            permissions: { ...m.permissions, [key]: !m.permissions[key] },
          }
          : m
      )
    );
  };

  const handleRemove = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleInvite = (member: Omit<TeamMember, "id">) => {
    setMembers((prev) => [...prev, { ...member, id: Date.now().toString() }]);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col gap-0"
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-4">
          <SettingsSection
            title="Team Members"
            subtitle="Manage staff access and permissions."
          />
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 18 }}
            onClick={() => setShowInvite(true)}
            className="shrink-0 inline-flex items-center gap-2 bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="h-4 w-4" />
            Invite staff member
          </motion.button>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto -mx-1">
          <table className="table-fixed w-full min-w-225 border-collapse">
            <colgroup>
              <col className="w-[20%]" />
              <col className="w-[12%]" />
              <col className="w-[10%]" />
              <col className="w-[14%]" />
              <col className="w-[11%]" />
              <col className="w-[12%]" />
              <col className="w-[11%]" />
              <col className="w-[10%]" />
            </colgroup>
            {/* Table Head */}
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#F0F0F0]">
                <th className="px-4 py-3 text-left font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap">
                  Team Member
                </th>
                <th className="px-4 py-3 text-left font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap">
                  Role
                </th>
                {PERMISSION_COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    title={col.description}
                    className="px-4 py-3 text-center font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap"
                  >
                    <div className="flex flex-col items-center">
                      <span>{col.label}</span>
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-center font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              <AnimatePresence>
                {members.length > 0 ? (
                  members.map((member, i) => (
                    <motion.tr
                      key={member.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15, delay: i * 0.03 }}
                      layout
                      className="border-b border-[#F4F4F4] hover:bg-[#FAFAFA] transition-colors"
                    >
                      {/* Member name + avatar */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 min-w-50">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="h-9 w-9 rounded-full object-cover shrink-0"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                member.name
                              )}&background=013220&color=fff&size=40`;
                            }}
                          />
                          <div className="min-w-0">
                            <p className="font-cormorant text-sm font-semibold text-[#111827] truncate">
                              {member.name}
                            </p>
                            <p className="font-cormorant text-xs text-[#9CA3AF] truncate">
                              {member.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-4 py-3">
                        <span className="font-cormorant text-sm text-[#6B7280] whitespace-nowrap">
                          {member.role}
                        </span>
                      </td>

                      {/* Permission toggles */}
                      {PERMISSION_COLUMNS.map((col) => (
                        <td key={col.key} className="px-4 py-3 text-center">
                          <div className="flex justify-center">
                            <Toggle
                              checked={member.permissions[col.key]}
                              onChange={() => handleToggle(member.id, col.key)}
                              ariaLabel={`${member.name} — ${col.label}`}
                            />
                          </div>
                        </td>
                      ))}

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            title="Edit Member"
                            aria-label="Edit Member"
                            className="btn-table-action"
                          >
                            <Pencil className="h-4.5 w-4.5 shrink-0" />
                          </button>

                          <button
                            type="button"
                            title="Copy Details"
                            aria-label="Copy Details"
                            className="btn-table-action"
                          >
                            <Copy className="h-4.5 w-4.5 shrink-0" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemove(member.id)}
                            title="Delete Member"
                            aria-label="Delete Member"
                            className="btn-table-action text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200"
                          >
                            <Trash2 className="h-4.5 w-4.5 shrink-0" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center">
                      <p className="font-cormorant text-base text-[#9CA3AF]">
                        No team members yet. Invite your first staff member.
                      </p>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      <InviteModal
        open={showInvite}
        onClose={() => setShowInvite(false)}
        onInvite={handleInvite}
      />
    </>
  );
};

export default TeamMembers;