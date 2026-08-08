const mockTeamMembers = [
  {
    id: "1",
    avatar: "https://i.pravatar.cc/40?img=12",
    fullName: "Michael Johnson",
    email: "michael@example.com",
    role: "Accountant",

    permissions: {
      orders: true,
      companyDetails: true,
      documents: true,
      teamMembers: true,
      favourites: true,
    },
  },

  {
    id: "2",
    avatar: "https://i.pravatar.cc/40?img=47",
    fullName: "Sarah Smith",
    email: "sarah@example.com",
    role: "Operations Manager",

    permissions: {
      orders: true,
      companyDetails: true,
      documents: false,
      teamMembers: true,
      favourites: false,
    },
  },

  {
    id: "3",
    avatar: "https://i.pravatar.cc/40?img=5",
    fullName: "Emma Davis",
    email: "emma@example.com",
    role: "Staff",

    permissions: {
      orders: true,
      companyDetails: false,
      documents: true,
      teamMembers: false,
      favourites: true,
    },
  },

  {
    id: "4",
    avatar: "https://i.pravatar.cc/40?img=68",
    fullName: "James Wilson",
    email: "james@example.com",
    role: "Manager",

    permissions: {
      orders: true,
      companyDetails: true,
      documents: true,
      teamMembers: false,
      favourites: true,
    },
  },

  {
    id: "5",
    avatar: "https://i.pravatar.cc/40?img=33",
    fullName: "Olivia Brown",
    email: "olivia@example.com",
    role: "Accountant",

    permissions: {
      orders: false,
      companyDetails: true,
      documents: true,
      teamMembers: false,
      favourites: false,
    },
  },

  {
    id: "6",
    avatar: "https://i.pravatar.cc/40?img=15",
    fullName: "Daniel Moore",
    email: "daniel@example.com",
    role: "Operations Manager",

    permissions: {
      orders: true,
      companyDetails: false,
      documents: true,
      teamMembers: true,
      favourites: true,
    },
  },
];

export default mockTeamMembers;