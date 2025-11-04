// Use pure JavaScript UUID generator - no native modules required
import { v4 as uuidv4 } from './uuid';

// Generate default items - using a function to ensure crypto is available
export const getDefaultItems = () => [
  {
    id: uuidv4(),
    name: 'Espresso',
    price: 3.00,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Cappuccino',
    price: 4.50,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Latte',
    price: 4.75,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Americano',
    price: 3.50,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Mocha',
    price: 5.00,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Iced Coffee',
    price: 3.75,
    category: 'Cool',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Cold Brew',
    price: 4.25,
    category: 'Cool',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Iced Latte',
    price: 4.75,
    category: 'Cool',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Frappuccino',
    price: 5.50,
    category: 'Cool',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Iced Tea',
    price: 3.00,
    category: 'Cool',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Green Tea',
    price: 3.25,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
  {
    id: uuidv4(),
    name: 'Hot Chocolate',
    price: 4.00,
    category: 'Hot',
    imageUri: 'placeholder',
    isBestSelling: false,
  },
];

// Export the function - don't call it at module load time
// This ensures crypto polyfill is loaded before UUID generation


