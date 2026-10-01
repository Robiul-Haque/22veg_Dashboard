import { useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import mockTeamMembers from "../data/mockTeamMembers";
import {
  useGetTeamMembersQuery,
  useUpdateTeamMemberMutation,
  useDeleteTeamMemberMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { TeamMemberItem } from "../types/supplierSettings";

export default function useTeamMembers() {
  const { data: response, isLoading: loading, refetch: fetchTeamMembers } = useGetTeamMembersQuery();
  const [updateMemberMutation, { isLoading: updating }] = useUpdateTeamMemberMutation();
  const [deleteMemberMutation, { isLoading: deleting }] = useDeleteTeamMemberMutation();

  const [localPermissions, setLocalPermissions] = useState<Record<string, Record<string, boolean>>>({});
  const [prevData, setPrevData] = useState<TeamMemberItem[] | null>(null);

  if (response?.data && response.data !== prevData) {
    setPrevData(response.data);
    setLocalPermissions({});
  }

  const rawMembers =
    response?.data && response.data.length > 0
      ? response.data
      : (mockTeamMembers as unknown as TeamMemberItem[]);
  const teamMembers = rawMembers.map((member) => ({
    ...member,
    role: member.position || member.role || "Staff",
    permissions: {
      orders: true,
      companyDetails: true,
      documents: true,
      favourites: true,
      teamMembers: false,
      ...(member.permissions || {}),
      ...(localPermissions[member.id] || {}),
    },
  }));

  const handlePermissionChange = (
    memberId: string,
    permission: string,
    value: boolean
  ) => {
    setLocalPermissions((prev) => {
      const current = teamMembers.find((m) => m.id === memberId)?.permissions || {};
      return {
        ...prev,
        [memberId]: {
          ...current,
          [permission]: value,
        },
      };
    });
  };

  const handleSubmit = async (): Promise<boolean> => {
    try {
      const memberIds = Object.keys(localPermissions);
      if (memberIds.length === 0) {
        toast.info("No permission changes to save");
        return true;
      }

      await Promise.all(
        memberIds.map((memberId) =>
          updateMemberMutation({
            id: memberId,
            data: { permissions: localPermissions[memberId] },
          }).unwrap()
        )
      );

      setLocalPermissions({});
      toast.success("Team permissions updated successfully!");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to update team permissions");
      return false;
    }
  };

  const handleDeleteMember = async (memberId: string): Promise<boolean> => {
    try {
      await deleteMemberMutation(memberId).unwrap();
      toast.success("Team member removed successfully");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to remove team member");
      return false;
    }
  };

  return {
    loading,
    saving: updating || deleting,
    teamMembers,
    handlePermissionChange,
    handleSubmit,
    handleDeleteMember,
    fetchTeamMembers,
  };
}