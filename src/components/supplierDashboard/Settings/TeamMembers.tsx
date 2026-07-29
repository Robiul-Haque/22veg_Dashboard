import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Copy, Trash2, X, Check } from "lucide-react";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";

// ─── Types ────────────────────────────────────────────────────────────────────

type PermissionKey =
  | "order"
  | "credit"
  | "invoices"
  | "statements"
  | "manageProduct"
  | "manageTeam";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  permissions: Record<PermissionKey, boolean>;
}

type InviteRole =
  | "Accountant"
  | "Director"
  | "Manager"
  | "Chef"
  | "Front of House Staff"
  | "Kitchen Staff";

interface InvitePermissions {
  manageProducts: boolean;
  manageOrders: boolean;
  manageDelivery: boolean;
  received: boolean;
  manageTeamMembers: boolean;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Michael Johnson",
    email: "michael@example.com",
    role: "Accountant",
    avatar: "https://i.pravatar.cc/40?img=12",
    permissions: { order: true, credit: false, invoices: true, statements: true, manageProduct: true, manageTeam: true },
  },
  {
    id: "2",
    name: "Sarah Smith",
    email: "sarah@example.com",
    role: "Operations Manager",
    avatar: "https://i.pravatar.cc/40?img=47",
    permissions: { order: false, credit: true, invoices: false, statements: false, manageProduct: false, manageTeam: true },
  },
  {
    id: "3",
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Accountant",
    avatar: "https://i.pravatar.cc/40?img=5",
    permissions: { order: true, credit: true, invoices: true, statements: true, manageProduct: true, manageTeam: true },
  },
  {
    id: "4",
    name: "Sarah Smith",
    email: "sarah@example.com",
    role: "Sales Representative",
    avatar: "https://i.pravatar.cc/40?img=47",
    permissions: { order: false, credit: false, invoices: true, statements: false, manageProduct: false, manageTeam: false },
  },
  {
    id: "5",
    name: "Michael Johnson",
    email: "michael@example.com",
    role: "Warehouse Staff",
    avatar: "https://i.pravatar.cc/40?img=12",
    permissions: { order: true, credit: true, invoices: false, statements: true, manageProduct: false, manageTeam: true },
  },
  {
    id: "6",
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Accountant",
    avatar: "https://i.pravatar.cc/40?img=5",
    permissions: { order: true, credit: false, invoices: false, statements: true, manageProduct: false, manageTeam: true },
  },
  {
    id: "7",
    name: "Michael Johnson",
    email: "michael@example.com",
    role: "Operations Manager",
    avatar: "https://i.pravatar.cc/40?img=12",
    permissions: { order: true, credit: true, invoices: true, statements: false, manageProduct: true, manageTeam: false },
  },
  {
    id: "8",
    name: "Sarah Smith",
    email: "sarah@example.com",
    role: "Accountant",
    avatar: "https://i.pravatar.cc/40?img=47",
    permissions: { order: false, credit: true, invoices: false, statements: true, manageProduct: true, manageTeam: false },
  },
  {
    id: "9",
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Accountant",
    avatar: "https://i.pravatar.cc/40?img=5",
    permissions: { order: true, credit: true, invoices: false, statements: false, manageProduct: false, manageTeam: true },
  },
];

const INVITE_ROLES: InviteRole[] = [
  "Accountant",
  "Director",
  "Manager",
  "Chef",
  "Front of House Staff",
  "Kitchen Staff",
];

const PERMISSION_COLUMNS: { key: PermissionKey; label: string }[] = [
  { key: "order", label: "Order" },
  { key: "credit", label: "Credit" },
  { key: "invoices", label: "Invoices" },
  { key: "statements", label: "Statements" },
  { key: "manageProduct", label: "Manage Product" },
  { key: "manageTeam", label: "Manage Team" },
];

// ─── Toggle Switch ────────────────────────────────────────────────────────────

const Toggle: React.FC<{
  checked: boolean;
  onChange: () => void;
  ariaLabel?: string;
}> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className={cn(
      "relative inline-flex h-[22px] w-[42px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200",
      checked ? "bg-[#1DB954]" : "bg-[#D1D5DB]"
    )}
  >
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
      className={cn(
        "inline-block h-[16px] w-[16px] rounded-full bg-white shadow-sm transition-transform duration-200",
        checked ? "translate-x-[20px]" : "translate-x-[1px]"
      )}
    />
  </button>
);

// ─── Invite Modal ─────────────────────────────────────────────────────────────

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
    manageProducts: true,
    manageOrders: true,
    manageDelivery: true,
    received: true,
    manageTeamMembers: false,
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
      permissions: {
        order: perms.manageOrders,
        credit: perms.received,
        invoices: perms.manageProducts,
        statements: perms.manageDelivery,
        manageProduct: perms.manageProducts,
        manageTeam: perms.manageTeamMembers,
      },
    });
    setName(""); setEmail(""); setRole(""); 
    setPerms({ manageProducts: true, manageOrders: true, manageDelivery: true, received: true, manageTeamMembers: false });
    onClose();
  };

  const inputCls =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none focus:border-[#013220] transition-colors";

  const PERM_LABELS: { key: keyof InvitePermissions; label: string }[] = [
    { key: "manageProducts", label: "Manage Products" },
    { key: "manageOrders", label: "Manage Orders" },
    { key: "manageDelivery", label: "Manage Delivery" },
    { key: "received", label: "Received" },
    { key: "manageTeamMembers", label: "Manage Team Members" },
  ];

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
            <div className="w-full max-w-[420px] rounded-2xl bg-white shadow-2xl border border-[#E5E7EB] overflow-hidden">
              {/* Header */}
              <div className="flex items-start justify-between px-6 pt-6 pb-0">
                <div>
                  <h3 className="font-cormorant text-[18px] font-semibold text-[#111827]">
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
              <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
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
                        <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Permissions */}
                <div className="flex flex-col gap-2.5">
                  <p className="font-cormorant text-sm font-semibold text-[#111827]">
                    Permissions
                  </p>
                  <div className="flex flex-col gap-2">
                    {PERM_LABELS.map(({ key, label }) => (
                      <label
                        key={key}
                        className="flex items-center gap-3 cursor-pointer select-none"
                      >
                        <button
                          type="button"
                          onClick={() => togglePerm(key)}
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                            perms[key]
                              ? "border-[#16A34A] bg-[#16A34A]"
                              : "border-[#D1D5DB] bg-white"
                          )}
                        >
                          {perms[key] && (
                            <Check className="h-3 w-3 text-white stroke-[3]" />
                          )}
                        </button>
                        <span className="font-cormorant text-sm text-[#374151]">
                          {label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="flex items-center justify-end gap-3 pt-2">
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
          ? { ...m, permissions: { ...m.permissions, [key]: !m.permissions[key] } }
          : m
      )
    );
  };

  const handleRemove = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleInvite = (member: Omit<TeamMember, "id">) => {
    setMembers((prev) => [
      ...prev,
      { ...member, id: Date.now().toString() },
    ]);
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
          <button
            onClick={() => setShowInvite(true)}
            className="shrink-0 inline-flex items-center gap-2 bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            <Plus className="h-4 w-4" />
            Invite staff member
          </button>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto -mx-1">
          <table className="w-full min-w-[900px] border-collapse">
            {/* Table Head */}
            <thead>
              <tr className="bg-[#F9FAFB] border-y border-[#F0F0F0]">
                <th className="px-4 py-3 text-left font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap">
                  Family Member
                </th>
                <th className="px-4 py-3 text-left font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap">
                  Role
                </th>
                {PERMISSION_COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    className="px-4 py-3 text-center font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap"
                  >
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-center font-cormorant text-sm font-semibold text-[#374151]">
                  Action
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
                        <div className="flex items-center gap-3 min-w-[180px]">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="h-9 w-9 rounded-full object-cover shrink-0"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=013220&color=fff&size=40`;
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
                        <div className="flex items-center justify-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 500, damping: 20 }}
                            className="text-[#9CA3AF] hover:text-[#374151] transition-colors"
                            aria-label="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 500, damping: 20 }}
                            className="text-[#9CA3AF] hover:text-[#374151] transition-colors"
                            aria-label="Copy"
                          >
                            <Copy className="h-4 w-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 500, damping: 20 }}
                            onClick={() => handleRemove(member.id)}
                            className="text-[#9CA3AF] hover:text-red-500 transition-colors"
                            aria-label="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="px-4 py-16 text-center">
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
