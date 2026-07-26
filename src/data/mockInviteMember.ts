export const mockInviteMember = {
  fullName: "",
  email: "",
  role: "",

  permissions: [
    "manageProducts",
    "manageOrders",
    "manageDelivery",
  ],
};

export const roleOptions = [
  {
    label: "Admin",
    value: "admin",
  },
  {
    label: "Manager",
    value: "manager",
  },
  {
    label: "Staff",
    value: "staff",
  },
];

export const permissionOptions = [
  {
    label: "Manage Products",
    value: "manageProducts",
  },
  {
    label: "Manage Orders",
    value: "manageOrders",
  },
  {
    label: "Manage Delivery",
    value: "manageDelivery",
  },
  {
    label: "Received",
    value: "received",
  },
  {
    label: "Manage Team Members",
    value: "manageTeamMembers",
  },
];
