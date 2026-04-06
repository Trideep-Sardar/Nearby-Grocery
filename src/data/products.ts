import { Product } from '../types';

export const mockProducts: Product[] = [
  // Gupta General Store (s1)
  { id: 'p1', shopId: 's1', categoryId: 'c1', name: 'Aashirvaad Atta', description: '5 kg chakki fresh atta', price: 220, unit: '5 kg', inStock: true, isPopular: true },
  { id: 'p2', shopId: 's1', categoryId: 'c1', name: 'Toor Dal', description: 'Premium toor dal', price: 115, unit: 'kg', inStock: true },
  { id: 'p3', shopId: 's1', categoryId: 'c1', name: 'Chana Dal', description: 'Roasted chana dal', price: 90, unit: 'kg', inStock: true },
  { id: 'p4', shopId: 's1', categoryId: 'c4', name: 'Amul Doodh', description: 'Full cream milk', price: 32, unit: '500 ml', inStock: true, isPopular: true },
  { id: 'p5', shopId: 's1', categoryId: 'c4', name: 'Amul Butter', description: 'Pasteurised butter', price: 55, unit: '100 g', inStock: true },
  { id: 'p6', shopId: 's1', categoryId: 'c4', name: 'Dahi (Curd)', description: 'Fresh homemade curd', price: 40, unit: '400 g', inStock: false },
  { id: 'p7', shopId: 's1', categoryId: 'c6', name: 'MDH Garam Masala', description: 'Authentic garam masala blend', price: 55, unit: '100 g', inStock: true },
  { id: 'p8', shopId: 's1', categoryId: 'c6', name: 'Lal Mirch Powder', description: 'Kashmiri red chilli powder', price: 60, unit: '200 g', inStock: true },
  { id: 'p9', shopId: 's1', categoryId: 'c7', name: 'Fortune Soyabean Oil', description: 'Heart-healthy cooking oil', price: 140, unit: 'litre', inStock: true, isPopular: true },
  { id: 'p10', shopId: 's1', categoryId: 'c7', name: 'Patanjali Desi Ghee', description: 'Pure cow ghee', price: 310, unit: '500 ml', inStock: true },
  { id: 'p11', shopId: 's1', categoryId: 'c8', name: 'India Gate Basmati', description: 'Long grain premium basmati', price: 180, unit: 'kg', inStock: true },
  { id: 'p12', shopId: 's1', categoryId: 'c8', name: 'Poha (Chivda)', description: 'Thick white poha', price: 45, unit: '500 g', inStock: true },
  // Sunita Daily Bazar (s2)
  { id: 'p13', shopId: 's2', categoryId: 'c2', name: 'Aalu (Potato)', description: 'Fresh farm potatoes', price: 28, unit: 'kg', inStock: true, isPopular: true },
  { id: 'p14', shopId: 's2', categoryId: 'c2', name: 'Pyaz (Onion)', description: 'Fresh red onions', price: 35, unit: 'kg', inStock: true },
  { id: 'p15', shopId: 's2', categoryId: 'c2', name: 'Tamatar (Tomato)', description: 'Juicy red tomatoes', price: 30, unit: 'kg', inStock: true },
  { id: 'p16', shopId: 's2', categoryId: 'c2', name: 'Palak (Spinach)', description: 'Fresh green spinach', price: 20, unit: 'bunch', inStock: true },
  { id: 'p17', shopId: 's2', categoryId: 'c3', name: 'Kela (Banana)', description: 'Ripe Robusta bananas', price: 50, unit: 'dozen', inStock: true, isPopular: true },
  { id: 'p18', shopId: 's2', categoryId: 'c3', name: 'Seb (Apple)', description: 'Shimla apples', price: 150, unit: 'kg', inStock: true },
  { id: 'p19', shopId: 's2', categoryId: 'c5', name: 'Haldiram Bhujia', description: 'Crispy sev bhujia', price: 30, unit: '150 g', inStock: true },
  { id: 'p20', shopId: 's2', categoryId: 'c5', name: 'Kurkure Masala Munch', description: 'Tangy masala flavour', price: 20, unit: '90 g', inStock: true },
  { id: 'p21', shopId: 's2', categoryId: 'c9', name: 'Frooti Mango Drink', description: 'Real mango taste', price: 20, unit: '250 ml', inStock: true },
  { id: 'p22', shopId: 's2', categoryId: 'c9', name: 'Paperboat Aam Panna', description: 'Raw mango drink', price: 25, unit: '250 ml', inStock: false },
  { id: 'p23', shopId: 's2', categoryId: 'c10', name: 'Vim Dishwash Bar', description: 'Lemon dishwash bar', price: 20, unit: 'piece', inStock: true },
  { id: 'p24', shopId: 's2', categoryId: 'c10', name: 'Surf Excel Quick Wash', description: 'Detergent powder', price: 75, unit: '500 g', inStock: true },
  // Sharma Kirana Mart (s3)
  { id: 'p25', shopId: 's3', categoryId: 'c1', name: 'Sharbati Atta', description: 'Whole wheat chakki atta', price: 195, unit: '5 kg', inStock: true },
  { id: 'p26', shopId: 's3', categoryId: 'c4', name: 'Mother Dairy Paneer', description: 'Fresh cottage cheese', price: 85, unit: '200 g', inStock: true, isPopular: true },
  { id: 'p27', shopId: 's3', categoryId: 'c5', name: 'Parle-G Biscuit', description: 'Glucose biscuits', price: 10, unit: '100 g', inStock: true },
  { id: 'p28', shopId: 's3', categoryId: 'c6', name: 'Everest Sabji Masala', description: 'All-purpose vegetable masala', price: 50, unit: '100 g', inStock: true },
  { id: 'p29', shopId: 's3', categoryId: 'c7', name: 'Dhara Mustard Oil', description: 'Kachi ghani mustard oil', price: 160, unit: 'litre', inStock: true },
  { id: 'p30', shopId: 's3', categoryId: 'c8', name: 'Kolam Rice', description: 'Daily use medium grain rice', price: 55, unit: 'kg', inStock: true },
];
