import type { Product } from '../types/product'

// Temporary shared product image until individual product photography is available.
export const sharedProductImage = './images/fried-chicken.png'

export const products: Product[] = [
  { id: 1, name: 'Hot Crispy Chicken', description: 'Golden, crunchy fried chicken packed with bold spices.', price: 299, category: 'Chicken', image: sharedProductImage },
  { id: 2, name: 'Crispy Chicken Wings', description: 'Juicy wings with an extra-crispy seasoned coating.', price: 249, category: 'Chicken', image: sharedProductImage },
  { id: 3, name: 'King Chicken Bucket', description: 'A generous feast of our signature crispy chicken.', price: 699, category: 'Buckets', image: sharedProductImage },
  { id: 4, name: 'Fiery Chicken Burger', description: 'Crispy chicken, fresh toppings and fiery house sauce.', price: 199, category: 'Burgers', image: sharedProductImage },
  { id: 5, name: 'Classic Chicken Burger', description: 'Classic crispy chicken with creamy mayonnaise.', price: 179, category: 'Burgers', image: sharedProductImage },
  { id: 6, name: 'Loaded Chicken Fries', description: 'Crispy fries topped with chicken, cheese and sauces.', price: 229, category: 'Sides', image: sharedProductImage },
  { id: 7, name: 'Chicken Popcorn', description: 'Bite-sized crispy chicken, perfect for sharing.', price: 159, category: 'Sides', image: sharedProductImage },
  { id: 8, name: 'Family Chicken Feast', description: 'A crowd-pleasing selection for the whole family.', price: 999, category: 'Buckets', image: sharedProductImage },
  { id: 9, name: 'Spicy Chicken Wrap', description: 'Crispy chicken and fresh salad wrapped in soft bread.', price: 189, category: 'Wraps', image: sharedProductImage },
  { id: 10, name: 'Crispy Chicken Combo', description: 'Chicken, fries and a refreshing drink in one combo.', price: 349, category: 'Combos', image: sharedProductImage },
]

