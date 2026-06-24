import type { MenuItem, MenuCategory } from '@/types'

export const categories: MenuCategory[] = [
  'وجبات رئيسية',
  'مقبلات',
  'سلطات',
  'مشروبات',
  'حلويات',
]

export const menuItems: MenuItem[] = [
  { id: 'm1', name: 'برجر لحم', nameEn: 'Beef Burger', price: 45, category: 'وجبات رئيسية', available: true },
  { id: 'm2', name: 'برجر دجاج', nameEn: 'Chicken Burger', price: 40, category: 'وجبات رئيسية', available: true },
  { id: 'm3', name: 'بيتزا مارغريتا', nameEn: 'Margherita Pizza', price: 55, category: 'وجبات رئيسية', available: true },
  { id: 'm4', name: 'بيتزا بيبروني', nameEn: 'Pepperoni Pizza', price: 65, category: 'وجبات رئيسية', available: true },
  { id: 'm5', name: 'ستيك لحم', nameEn: 'Beef Steak', price: 85, category: 'وجبات رئيسية', available: true },
  { id: 'm6', name: 'دجاج مشوي', nameEn: 'Grilled Chicken', price: 50, category: 'وجبات رئيسية', available: true },
  { id: 'm7', name: 'سمك فيليه', nameEn: 'Fish Fillet', price: 70, category: 'وجبات رئيسية', available: true },
  { id: 'm8', name: 'باستا كاربونارا', nameEn: 'Carbonara Pasta', price: 55, category: 'وجبات رئيسية', available: false },

  { id: 'a1', name: 'بطاطس مقلية', nameEn: 'French Fries', price: 15, category: 'مقبلات', available: true },
  { id: 'a2', name: 'حلقات بصل', nameEn: 'Onion Rings', price: 18, category: 'مقبلات', available: true },
  { id: 'a3', name: 'موزاريلا ستيكس', nameEn: 'Mozzarella Sticks', price: 22, category: 'مقبلات', available: true },
  { id: 'a4', name: 'ناجتس دجاج', nameEn: 'Chicken Nuggets', price: 20, category: 'مقبلات', available: true },
  { id: 'a5', name: 'جمبري مقلي', nameEn: 'Fried Shrimp', price: 35, category: 'مقبلات', available: true },

  { id: 's1', name: 'سلطة سيزر', nameEn: 'Caesar Salad', price: 25, category: 'سلطات', available: true },
  { id: 's2', name: 'سلطة يونانية', nameEn: 'Greek Salad', price: 22, category: 'سلطات', available: true },
  { id: 's3', name: 'سلطة فواكه', nameEn: 'Fruit Salad', price: 20, category: 'سلطات', available: true },

  { id: 'd1', name: 'كوكا كولا', nameEn: 'Coca Cola', price: 8, category: 'مشروبات', available: true },
  { id: 'd2', name: 'عصير برتقال', nameEn: 'Orange Juice', price: 12, category: 'مشروبات', available: true },
  { id: 'd3', name: 'شاي مثلج', nameEn: 'Iced Tea', price: 10, category: 'مشروبات', available: true },
  { id: 'd4', name: 'قهوة', nameEn: 'Coffee', price: 10, category: 'مشروبات', available: true },
  { id: 'd5', name: 'ماء', nameEn: 'Water', price: 5, category: 'مشروبات', available: true },
  { id: 'd6', name: 'شاي', nameEn: 'Tea', price: 7, category: 'مشروبات', available: true },

  { id: 'sw1', name: 'تشيز كيك', nameEn: 'Cheesecake', price: 25, category: 'حلويات', available: true },
  { id: 'sw2', name: 'براوني', nameEn: 'Brownie', price: 20, category: 'حلويات', available: true },
  { id: 'sw3', name: 'آيس كريم', nameEn: 'Ice Cream', price: 15, category: 'حلويات', available: true },
  { id: 'sw4', name: 'كنافة', nameEn: 'Kanafeh', price: 22, category: 'حلويات', available: true },
]
