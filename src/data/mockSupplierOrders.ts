import type { SupplierOrder } from '../types/supplierOrder';

export const MOCK_SUPPLIER_ORDERS: SupplierOrder[] = [
  {
    id: '1200',
    orderNumber: '#1200',
    placedDate: 'Monday 19, 2026',
    placedTime: '12:12pm on 27/05/2026',
    itemsCount: 6,
    status: 'Placed in the last 24hrs',
    totalPrice: 145.50,
    client: {
      name: 'Sample Venue',
      address: 'London Road, E3 1RT',
      phone: '+44 (0)20 7946 0998',
      email: 'orders@samplevenue.co.uk'
    },
    delivery: {
      date: 'Apr 5, 2026',
      time: '3:00 pm',
      address: 'London Road, E3 1RT',
      notes: 'Please use side entrance'
    },
    statusNote: 'Order placed at 12:12pm on 27/05/2026, please review the details and get ready for delivery.',
    items: [
      { id: 'item-1', name: 'Artichoke (Globe)', quantityDescription: '10 x 1kg', quantity: 10, unitPrice: 1.425, totalPrice: 14.25 },
      { id: 'item-2', name: 'Avocado (Hass)', quantityDescription: '12 x 1kg', quantity: 12, unitPrice: 0.708, totalPrice: 8.50 },
      { id: 'item-3', name: 'Quinoa Salad (Chilled)', quantityDescription: '2 x 1.5kg', quantity: 2, unitPrice: 12.45, totalPrice: 24.90 },
      { id: 'item-4', name: 'Quinoa Salad (Chilled)', quantityDescription: '2 x 1.5kg', quantity: 2, unitPrice: 12.45, totalPrice: 24.90 },
      { id: 'item-5', name: 'Quinoa Salad (Chilled)', quantityDescription: '2 x 1.5kg', quantity: 2, unitPrice: 12.45, totalPrice: 24.90 },
      { id: 'item-6', name: 'Quinoa Salad (Chilled)', quantityDescription: '2 x 1.5kg', quantity: 2, unitPrice: 12.45, totalPrice: 24.90 }
    ]
  },
  {
    id: '72648252',
    orderNumber: '#72648252',
    placedDate: '05 Feb, 2025',
    placedTime: '09:30am on 05/02/2025',
    itemsCount: 12,
    status: 'Placed in the last 24hrs',
    totalPrice: 22.00,
    client: {
      name: 'David Johnson',
      address: '42 Baker Street, W1U 8ED',
      phone: '+44 7700 900123',
      email: 'david.j@gourmetbistro.com'
    },
    delivery: {
      date: '06 Feb, 2025',
      time: '10:00 am',
      address: '42 Baker Street, W1U 8ED',
      notes: 'Deliver directly to kitchen receiving bay'
    },
    statusNote: 'Order placed at 12:12am on 27/06/2026, please review the details and get ready for delivery.',
    items: [
      { id: 'i1', name: 'Potatoes (Mars Piper)', quantityDescription: '10 x 1kg', quantity: 10, unitPrice: 1.50, totalPrice: 15.00 },
      { id: 'i2', name: 'Carrots (Washed)', quantityDescription: '5 x 1kg', quantity: 5, unitPrice: 1.40, totalPrice: 7.00 }
    ]
  },
  {
    id: '72648254',
    orderNumber: '#72648254',
    placedDate: '07 Feb, 2025',
    placedTime: '02:15pm on 07/02/2025',
    itemsCount: 20,
    status: 'Out for Delivery',
    totalPrice: 45.00,
    client: {
      name: 'Michael Smith',
      address: '88 City Road, EC1V 2NX',
      phone: '+44 7700 900789',
      email: 'm.smith@cityeats.com'
    },
    delivery: {
      date: 'Today',
      time: '2:30 pm',
      address: '88 City Road, EC1V 2NX',
      notes: 'Call reception on arrival'
    },
    statusNote: 'Driver assigned. Order is scheduled for delivery shortly.',
    items: [
      { id: 'i5', name: 'Ripe Tomatoes (Vine)', quantityDescription: '15 x 1kg', quantity: 15, unitPrice: 2.00, totalPrice: 30.00 },
      { id: 'i6', name: 'Bell Peppers (Mixed)', quantityDescription: '5 x 1kg', quantity: 5, unitPrice: 3.00, totalPrice: 15.00 }
    ]
  },
  {
    id: '72648255',
    orderNumber: '#72648255',
    placedDate: '08 Feb, 2025',
    placedTime: '11:00am on 08/02/2025',
    itemsCount: 30,
    status: 'Delivered',
    totalPrice: 75.00,
    client: {
      name: 'Sarah Brown',
      address: '15 High Street, N1 9AL',
      phone: '+44 7700 900321',
      email: 'sarah@thefarmhouse.org'
    },
    delivery: {
      date: '08 Feb, 2025',
      time: '1:45 pm',
      address: '15 High Street, N1 9AL',
      notes: 'Signed off by Head Chef'
    },
    statusNote: 'Order successfully delivered and signed for on 08 Feb, 2025.',
    items: [
      { id: 'i7', name: 'Button Mushrooms', quantityDescription: '10 x 1kg', quantity: 10, unitPrice: 4.50, totalPrice: 45.00 },
      { id: 'i8', name: 'White Onions (Diced)', quantityDescription: '20 x 1kg', quantity: 20, unitPrice: 1.50, totalPrice: 30.00 }
    ]
  },
  {
    id: '72648253',
    orderNumber: '#72648253',
    placedDate: '06 Feb, 2025',
    placedTime: '04:30pm on 06/02/2025',
    itemsCount: 8,
    status: 'Credit Requested',
    totalPrice: 15.50,
    client: {
      name: 'Emily Clark',
      address: '10 Greenhouse Lane, SE1 4TR',
      phone: '+44 7700 900456',
      email: 'emily.c@greenhousecafe.co.uk'
    },
    delivery: {
      date: '07 Feb, 2025',
      time: '11:30 am',
      address: '10 Greenhouse Lane, SE1 4TR',
      notes: 'Credit requested for damaged spinach box'
    },
    statusNote: 'Credit adjustment requested by client venue. Please review item photos and approve.',
    items: [
      { id: 'i3', name: 'Organic Spinach', quantityDescription: '3 x 1kg', quantity: 3, unitPrice: 3.50, totalPrice: 10.50 },
      { id: 'i4', name: 'Cucumbers (Sliced)', quantityDescription: '5 Units', quantity: 5, unitPrice: 1.00, totalPrice: 5.00 }
    ]
  },
  {
    id: '72648257',
    orderNumber: '#72648257',
    placedDate: '10 Feb, 2025',
    placedTime: '08:15am on 10/02/2025',
    itemsCount: 26,
    status: 'Delivered',
    totalPrice: 90.00,
    client: {
      name: 'Emma Johnson',
      address: '27 Artisan Row, E1 6AN',
      phone: '+44 7700 900654',
      email: 'emma@artisankitchen.co.uk'
    },
    delivery: {
      date: '10 Feb, 2025',
      time: '10:30 am',
      address: '27 Artisan Row, E1 6AN',
      notes: 'Delivered to goods lift'
    },
    statusNote: 'Order delivered in full.',
    items: [
      { id: 'i9', name: 'Zucchini (Grated)', quantityDescription: '15 x 1kg', quantity: 15, unitPrice: 4.00, totalPrice: 60.00 },
      { id: 'i10', name: 'Fresh Broccoli', quantityDescription: '10 x 1kg', quantity: 10, unitPrice: 3.00, totalPrice: 30.00 }
    ]
  },
  {
    id: '82649361',
    orderNumber: '#82649361',
    placedDate: '07 Feb, 2025',
    placedTime: '01:00pm on 07/02/2025',
    itemsCount: 5,
    status: 'Credit Requested',
    totalPrice: 20.00,
    client: {
      name: 'John Doe',
      address: '5 Bistro Central Way, NW1 2DB',
      phone: '+44 7700 900222',
      email: 'johndoe@bistrocentral.com'
    },
    delivery: {
      date: '08 Feb, 2025',
      time: '09:00 am',
      address: '5 Bistro Central Way, NW1 2DB',
      notes: 'Awaiting credit verification'
    },
    statusNote: 'Client submitted a £20.00 credit claim for missing garlic bulbs.',
    items: [
      { id: 'i14', name: 'Garlic Bulbs', quantityDescription: '5 Pack', quantity: 5, unitPrice: 4.00, totalPrice: 20.00 }
    ]
  }
];
