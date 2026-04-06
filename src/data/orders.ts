import { Order } from '../types';

export const mockOrders: Order[] = [
  {
    id: 'ord001',
    customerId: 'u1',
    shopId: 's1',
    shopName: 'Gupta General Store',
    items: [
      {
        product: {
          id: 'p1', shopId: 's1', categoryId: 'c1',
          name: 'Aashirvaad Atta', description: '5 kg chakki fresh atta',
          price: 220, unit: '5 kg', inStock: true,
        },
        quantity: 1,
      },
      {
        product: {
          id: 'p4', shopId: 's1', categoryId: 'c4',
          name: 'Amul Doodh', description: 'Full cream milk',
          price: 32, unit: '500 ml', inStock: true,
        },
        quantity: 2,
      },
    ],
    subtotal: 284,
    platformFee: 5,
    total: 289,
    status: 'ready',
    fulfillmentType: 'pickup',
    createdAt: '2026-04-06T07:30:00Z',
    updatedAt: '2026-04-06T07:55:00Z',
    estimatedPickupTime: '15 mins',
  },
  {
    id: 'ord002',
    customerId: 'u1',
    shopId: 's2',
    shopName: 'Sunita Daily Bazar',
    items: [
      {
        product: {
          id: 'p13', shopId: 's2', categoryId: 'c2',
          name: 'Aalu (Potato)', price: 28, unit: 'kg', inStock: true,
        },
        quantity: 2,
      },
      {
        product: {
          id: 'p17', shopId: 's2', categoryId: 'c3',
          name: 'Kela (Banana)', price: 50, unit: 'dozen', inStock: true,
        },
        quantity: 1,
      },
    ],
    subtotal: 106,
    platformFee: 5,
    total: 111,
    status: 'delivered',
    fulfillmentType: 'pickup',
    createdAt: '2026-04-05T15:00:00Z',
    updatedAt: '2026-04-05T15:30:00Z',
  },
];
