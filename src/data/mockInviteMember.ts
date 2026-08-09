export interface PermissionOption {
  label: string;
  value: string;
  description?: string;
}

export const mockInviteMember = {
  fullName: "",
  email: "",
  role: "",

  permissions: ["manageProducts", "manageOrders", "manageDelivery", "received", "manageTeamMembers"],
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
    label: "Manage Products",
    value: "manageProducts",
    description: "Create, edit, and manage venue products",
  },
  {
    label: "Manage Orders",
    value: "manageOrders",
    description: "View and update customer order status",
  },
  {
    label: "Manage Delivery",
    value: "manageDelivery",
    description: "Manage delivery schedules and fulfillment",
  },
  {
    label: "Received",
    value: "received",
    description: "Confirm and process received inventory items",
  },
  {
    label: "Manage Team Members",
    value: "manageTeamMembers",
    description: "Invite, update roles, and manage staff permissions",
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