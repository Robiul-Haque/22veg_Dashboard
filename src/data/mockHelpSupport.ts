const mockHelpSupport = {
  tickets: [
    {
      id: "SUP-2045",
      title: "Payment failed for invoice INV-8821",
      category: "Billing",
      createdAt: "2 Jun 2026",
      lastReply: "1 hour ago",
      status: "Waiting for Your Reply",
    },
    {
      id: "SUP-2041",
      title: "Missing items in order #ORD-44120",
      category: "Orders",
      createdAt: "31 May 2026",
      lastReply: "Yesterday",
      status: "Waiting for Support",
    },
    {
      id: "SUP-2032",
      title: "Credit request for damaged produce",
      category: "Credit Requests",
      createdAt: "25 May 2026",
      lastReply: "3 days ago",
      status: "Resolved",
    },
    {
      id: "SUP-2018",
      title: "Cannot log in from mobile app",
      category: "Technical",
      createdAt: "12 May 2026",
      lastReply: "2 weeks ago",
      status: "Closed",
    },
  ],

  activeTicketId: "SUP-2045",

  conversation: {
    id: "SUP-2045",
    title: "Payment failed for invoice INV-8821",
    createdAt: "2 Jun 2026",
    status: "Waiting for Your Reply",

    messages: [
      {
        id: 1,
        sender: "me",
        type: "text",
        message:
          "We tried paying invoice INV-8821 twice this morning and the card was declined even though funds are available. Could you check on your end?",
        time: "09:14",
        delivered: true,
      },

      {
        id: 2,
        sender: "support",
        type: "text",
        avatar: "AC",
        message:
          "Thanks for the details. I've pulled the gateway logs — looks like an AVS mismatch. Could you confirm the billing postcode on file matches the card?",
      },

      {
        id: 3,
        sender: "support",
        type: "file",
        avatar: "AC",
        message:
          "I've attached a short guide on updating your billing address.",
        file: {
          name: "billing-address-guide.pdf",
          size: "248 KB",
        },
      },
    ],
  },
};

export default mockHelpSupport;