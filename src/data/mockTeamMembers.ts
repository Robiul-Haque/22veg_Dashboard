const mockTeamMembers = [
  {
    id: "1",
    avatar: "https://placehold.co/40x40",
    fullName: "Michael Johnson",
    email: "michael@example.com",
    role: "Accountant",

    permissions: {
      order: true,
      credit: false,
      invoices: true,
      statements: true,
      manageProduct: true,
      manageTeam: true,
    },
  },

  {
    id: "2",
    avatar: "https://placehold.co/40x40",
    fullName: "Sarah Smith",
    email: "sarah@example.com",
    role: "Operations Manager",

    permissions: {
      order: false,
      credit: true,
      invoices: false,
      statements: false,
      manageProduct: false,
      manageTeam: true,
    },
  },

  {
    id: "3",
    avatar: "https://placehold.co/40x40",
    fullName: "Emma Davis",
    email: "emma@example.com",
    role: "Sales Representative",

    permissions: {
      order: true,
      credit: true,
      invoices: true,
      statements: true,
      manageProduct: true,
      manageTeam: true,
    },
  },

  {
    id: "4",
    avatar: "https://placehold.co/40x40",
    fullName: "James Wilson",
    email: "james@example.com",
    role: "Warehouse Staff",

    permissions: {
      order: false,
      credit: false,
      invoices: true,
      statements: false,
      manageProduct: true,
      manageTeam: false,
    },
  },

  {
    id: "5",
    avatar: "https://placehold.co/40x40",
    fullName: "Olivia Brown",
    email: "olivia@example.com",
    role: "Accountant",

    permissions: {
      order: true,
      credit: true,
      invoices: false,
      statements: true,
      manageProduct: false,
      manageTeam: false,
    },
  },

  {
    id: "6",
    avatar: "https://placehold.co/40x40",
    fullName: "Daniel Moore",
    email: "daniel@example.com",
    role: "Operations Manager",

    permissions: {
      order: true,
      credit: false,
      invoices: true,
      statements: false,
      manageProduct: true,
      manageTeam: true,
    },
  },

  {
    id: "7",
    avatar: "https://placehold.co/40x40",
    fullName: "Sophia Taylor",
    email: "sophia@example.com",
    role: "Sales Representative",

    permissions: {
      order: false,
      credit: true,
      invoices: true,
      statements: true,
      manageProduct: false,
      manageTeam: true,
    },
  },

  {
    id: "8",
    avatar: "https://placehold.co/40x40",
    fullName: "William Martin",
    email: "william@example.com",
    role: "Warehouse Staff",

    permissions: {
      order: true,
      credit: false,
      invoices: false,
      statements: true,
      manageProduct: true,
      manageTeam: false,
    },
  },

  {
    id: "9",
    avatar: "https://placehold.co/40x40",
    fullName: "Emily Clark",
    email: "emily@example.com",
    role: "Accountant",

    permissions: {
      order: true,
      credit: true,
      invoices: false,
      statements: false,
      manageProduct: true,
      manageTeam: true,
    },
  },
];

export default mockTeamMembers;