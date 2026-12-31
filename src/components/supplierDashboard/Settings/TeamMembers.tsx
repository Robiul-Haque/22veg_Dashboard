import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Copy, Trash2, X, Check } from "lucide-react";
import { toast } from "sonner";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";
import { showErrorToast } from "../../../utils/toastError";
import {
  useGetTeamMembersQuery,
  useInviteTeamMemberMutation,
  useUpdateTeamMemberMutation,
  useDeleteTeamMemberMutation,
} from "../../../redux/features/settings/supplierSettingsApi";
import type { TeamMemberItem } from "../../../types/supplierSettings";
import { normalizePermissions } from "../../../utils/permissions";

type PermissionKey = "orders" | "companyDetails" | "documents" | "teamMembers" | "priceLists";

type InviteRole =
  | "Managing Director"
  | "Operations Manager"
  | "Sales Representative"
  | "Warehouse Supervisor"
  | "Accountant"
  | "Driver / Dispatch"
  | "Logistics Coordinator";

const INVITE_ROLES: InviteRole[] = [
  "Managing Director",
  "Operations Manager",
  "Sales Representative",
  "Warehouse Supervisor",
  "Accountant",
  "Driver / Dispatch",
  "Logistics Coordinator",
];

const PERMISSION_COLUMNS: { key: PermissionKey; label: string; description: string }[] = [
  {
    key: "orders",
    label: "Orders",
    description: "Create, edit, dispatch, and review orders.",
  },
  {
    key: "companyDetails",
    label: "Company Details",
    description: "Company information, delivery addresses, and contacts.",
  },
  {
    key: "documents",
    label: "Documents",
    description: "View and download invoices, credit notes, and statements.",
  },
  {
    key: "teamMembers",
    label: "Team Members",
    description: "Invite, manage, and remove team members.",
  },
  {
    key: "priceLists",
    label: "Price Lists",
    description: "Upload, edit, and publish wholesale price catalogs.",
  },
];

// Toggle Switch
const Toggle: React.FC<{
  checked: boolean;
  onChange: () => void;
  ariaLabel?: string;
  disabled?: boolean;
}> = ({ checked, onChange, ariaLabel, disabled }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    disabled={disabled}
    onClick={onChange}
    className={cn(
      "relative inline-flex h-5.5 w-10.5 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 disabled:opacity-50",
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
  onInvite: (payload: {
    fullName: string;
    email: string;
    position: string;
    permissions: Record<string, boolean>;
  }) => Promise<void>;
  isLoading: boolean;
}

const InviteModal: React.FC<InviteModalProps> = ({ open, onClose, onInvite, isLoading }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<string>("");
  const [perms, setPerms] = useState<Record<PermissionKey, boolean>>({
    orders: true,
    companyDetails: false,
    documents: true,
    teamMembers: false,
    priceLists: true,
  });

  const togglePerm = (key: PermissionKey) =>
    setPerms((p) => ({ ...p, [key]: !p[key] }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !role) {
      toast.error("Please complete all required fields");
      return;
    }

    try {
      await onInvite({
        fullName: name.trim(),
        email: email.trim().toLowerCase(),
        position: role,
        permissions: { ...perms },
      });
      setName("");
      setEmail("");
      setRole("");
      setPerms({
        orders: true,
        companyDetails: false,
        documents: true,
        teamMembers: false,
        priceLists: true,
      });
      onClose();
    } catch {
      // Handled in parent
    }
  };

  const inputCls =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none focus:border-[#013220] transition-colors";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50"
          />

          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-[#E5E7EB] overflow-hidden">
              <div className="flex items-start justify-between px-6 pt-6 pb-0">
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-[#111827]">
                    Invite Staff Member
                  </h3>
                  <p className="mt-1 font-cormorant text-sm text-[#6B7280]">
                    They will receive access to manage supplier dashboard features.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-4 mt-0.5 text-[#9CA3AF] hover:text-[#374151] transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
                <div className="flex flex-col gap-1.5">
                  <label className="font-cormorant text-sm font-semibold text-[#111827]">
                    Full Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className={inputCls}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-cormorant text-sm font-semibold text-[#111827]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. alex@supplier.co.uk"
                    className={inputCls}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-cormorant text-sm font-semibold text-[#111827]">
                    Role / Position
                  </label>
                  <div className="relative">
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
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
                          onClick={() => togglePerm(key)}
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                            perms[key]
                              ? "border-[#013220] bg-[#013220]"
                              : "border-[#D1D5DB] bg-white group-hover:border-gray-400"
                          )}
                        >
                          {perms[key] && (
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

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-cormorant text-sm font-medium text-[#374151] px-5 py-2.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 font-cormorant text-sm font-semibold text-white bg-[#013220] hover:bg-[#002214] px-5 py-2.5 rounded-lg transition disabled:opacity-50 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    {isLoading ? "Sending..." : "Send Invitation"}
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

export const TeamMembers: React.FC = () => {
  const { data: response, isLoading } = useGetTeamMembersQuery();
  const [inviteMember, { isLoading: inviting }] = useInviteTeamMemberMutation();
  const [updateMember] = useUpdateTeamMemberMutation();
  const [deleteMember] = useDeleteTeamMemberMutation();

  const [showInvite, setShowInvite] = useState(false);

  const members: TeamMemberItem[] = response?.data || [];

  const handleToggle = async (member: TeamMemberItem, key: PermissionKey) => {
    const currentPerms = normalizePermissions(member.permissions);
    const updatedPerms = {
      ...currentPerms,
      [key]: !currentPerms[key],
    };

    try {
      await updateMember({
        id: member.id,
        data: { permissions: updatedPerms },
      }).unwrap();
      toast.success(`Updated permissions for ${member.fullName}`);
    } catch (error) {
      showErrorToast(error, "Failed to update permission");
    }
  };

  const handleRemove = async (member: TeamMemberItem) => {
    if (!confirm(`Are you sure you want to remove ${member.fullName}?`)) return;

    try {
      await deleteMember(member.id).unwrap();
      toast.success("Team member removed successfully");
    } catch (error) {
      showErrorToast(error, "Failed to remove team member");
    }
  };

  const handleInviteSubmit = async (payload: {
    fullName: string;
    email: string;
    position: string;
    permissions: Record<string, boolean>;
  }) => {
    try {
      await inviteMember(payload).unwrap();
      toast.success(`Invitation sent to ${payload.email}`);
    } catch (error) {
      showErrorToast(error, "Failed to invite team member");
      throw error;
    }
  };

  const handleCopy = (member: TeamMemberItem) => {
    const text = `${member.fullName} (${member.email}) - ${member.position || "Staff"}`;
    navigator.clipboard.writeText(text);
    toast.success("Member details copied to clipboard!");
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col gap-0 text-left font-cormorant"
      >
        <div className="flex items-start justify-between gap-4">
          <SettingsSection
            title="Team Members"
            subtitle="Manage staff access, permissions, and roles."
          />
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 18 }}
            onClick={() => setShowInvite(true)}
            className="shrink-0 inline-flex items-center gap-2 bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="h-4 w-4" />
            Invite Staff Member
          </motion.button>
        </div>

        <div className="mt-6 overflow-x-auto -mx-1">
          <table className="table-fixed w-full min-w-225 border-collapse">
            <colgroup>
              <col className="w-[20%]" />
              <col className="w-[13%]" />
              <col className="w-[10%]" />
              <col className="w-[13%]" />
              <col className="w-[11%]" />
              <col className="w-[11%]" />
              <col className="w-[11%]" />
              <col className="w-[11%]" />
            </colgroup>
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
                    <span>{col.label}</span>
                  </th>
                ))}
                <th className="px-4 pr-6 sm:pr-8 py-3 text-right font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence>
                {members.length > 0 ? (
                  members.map((member, i) => {
                    const perms = normalizePermissions(member.permissions);
                    return (
                      <motion.tr
                        key={member.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15, delay: i * 0.03 }}
                        layout
                        className="border-b border-[#F4F4F4] hover:bg-[#FAFAFA] transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3 min-w-50">
                            <img
                              src={
                                member.avatar ||
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                  member.fullName
                                )}&background=013220&color=fff&size=40`
                              }
                              alt={member.fullName}
                              className="h-9 w-9 rounded-full object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-cormorant text-sm font-semibold text-[#111827] truncate">
                                {member.fullName}
                              </p>
                              <p className="font-cormorant text-xs text-[#9CA3AF] truncate">
                                {member.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <span className="font-cormorant text-sm text-[#6B7280] whitespace-nowrap">
                            {member.position || "Staff"}
                          </span>
                        </td>

                        {PERMISSION_COLUMNS.map((col) => (
                          <td key={col.key} className="px-4 py-3 text-center">
                            <div className="flex justify-center">
                              <Toggle
                                checked={Boolean(perms[col.key])}
                                onChange={() => handleToggle(member, col.key)}
                                ariaLabel={`${member.fullName} — ${col.label}`}
                              />
                            </div>
                          </td>
                        ))}

                        <td className="px-4 pr-6 sm:pr-8 py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleCopy(member)}
                              title="Copy Details"
                              aria-label="Copy Details"
                              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#013220] transition cursor-pointer"
                            >
                              <Copy className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleRemove(member)}
                              title="Delete Member"
                              aria-label="Delete Member"
                              className="p-1.5 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center">
                      <p className="font-cormorant text-base text-[#9CA3AF]">
                        No team members invited yet. Click "Invite Staff Member" to add one.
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
        onInvite={handleInviteSubmit}
        isLoading={inviting}
      />
    </>
  );
};

export default TeamMembers;