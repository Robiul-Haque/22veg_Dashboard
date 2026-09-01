export interface PermissionOption {
  label: string;
  value: string;
  description?: string;
}

export const mockInviteMember = {
  fullName: "",
  email: "",
  role: "",

  permissions: ["orders", "companyDetails", "documents", "favourites", "teamMembers"],
};

export const roleOptions = [
  {
    label: "Accountant",
    value: "Accountant",
  },
  {
    label: "Director",
    value: "Director",
  },
  {
    label: "Manager",
    value: "Manager",
  },
  {
    label: "Chef",
    value: "Chef",
  },
  {
    label: "Front of House Staff",
    value: "Front of House Staff",
  },
  {
    label: "Kitchen Staff",
    value: "Kitchen Staff",
  },
];

export const permissionOptions: PermissionOption[] = [
  {
    label: "Orders",
    value: "orders",
    description: "Create, edit, place and view orders.",
  },
  {
    label: "Company Details",
    value: "companyDetails",
    description:
      "Company information, delivery addresses, contacts and notification settings, etc.",
  },
  {
    label: "Documents",
    value: "documents",
    description:
      "View and download orders, invoices, credit notes and statements.",
  },
  {
    label: "Favourites",
    value: "favourites",
    description: "Manage favorite products, templates, and shopping lists.",
  },
  {
    label: "Team Members",
    value: "teamMembers",
    description: "Invite, remove and manage team members and their permissions.",
  },
];

export const supplierPermissionOptions: PermissionOption[] = [
  {
    label: "Orders",
    value: "orders",
    description: "Create, edit, place and view orders.",
  },
  {
    label: "Company Details",
    value: "companyDetails",
    description:
      "Company information, delivery addresses, contacts and notification settings, etc",
  },
  {
    label: "Documents",
    value: "documents",
    description:
      "View and download orders, invoices, credit notes and statements.",
  },
  {
    label: "Team Members",
    value: "teamMembers",
    description:
      "Invite, remove and manage team members and their permissions.",
  },
  {
    label: "Price Lists",
    value: "priceLists",
    description: "Upload, edit and manage price lists.",
  },
];