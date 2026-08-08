export const mockInviteMember = {
  fullName: "",
  email: "",
  role: "",

  permissions: [
    "orders",
    "companyDetails",
    "documents",
    "teamMembers",
    "favourites",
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
    label: "Orders",
    value: "orders",
    description: "Create, edit, place and view orders.",
  },
  {
    label: "Company Details",
    value: "companyDetails",
    description: "Company information, delivery addresses, contacts, VAT number, PO settings & notification preferences.",
  },
  {
    label: "Documents",
    value: "documents",
    description: "View and download orders, invoices, credit notes and statements.",
  },
  {
    label: "Team Members",
    value: "teamMembers",
    description: "Invite, remove and manage team members and their permissions.",
  },
  {
    label: "Favourites",
    value: "favourites",
    description: "Manage favourite suppliers, favourite products, create, edit and delete order templates.",
  },
];
