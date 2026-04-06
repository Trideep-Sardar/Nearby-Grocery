import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Ravi Kumar',
    phone: '9876543210',
    email: 'ravi@example.com',
    address: '12, Shanti Nagar, Bhopal',
    role: 'customer',
  },
  {
    id: 'u2',
    name: 'Priya Sharma',
    phone: '9823456789',
    email: 'priya@example.com',
    address: '45, Gandhi Road, Indore',
    role: 'customer',
  },
  {
    id: 'o1',
    name: 'Ramesh Gupta',
    phone: '9812345678',
    email: 'ramesh@kiranashop.in',
    role: 'owner',
  },
  {
    id: 'o2',
    name: 'Sunita Verma',
    phone: '9834567890',
    email: 'sunita@dailybazar.in',
    role: 'owner',
  },
];

// Default test credentials
export const TEST_CUSTOMER = { phone: '9876543210', pin: '1234' };
export const TEST_OWNER = { phone: '9812345678', pin: '5678' };
