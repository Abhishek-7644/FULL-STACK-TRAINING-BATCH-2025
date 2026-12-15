
import { getProductImage } from './fiamaImages';

const products = [
  { id: 1, name: 'Premium Joyful', price: '$16', category: 'Flower Bouquet' },
  { id: 2, name: 'Pink Flower Tree', price: '$18', oldPrice: '$21', category: 'Pink Flowers' },
  { id: 3, name: 'Red Rose Bouquet', price: '$16', category: 'Rose Bouquet' },
  { id: 4, name: 'Pink Flower Tree', price: '$22', oldPrice: '$25', category: 'Pink Flowers' },
  { id: 5, name: 'Red Rose Bouquet', price: '$16', category: 'Rose Bouquet' },
  { id: 6, name: 'Pink Flower Tree', price: '$18', oldPrice: '$21', category: 'Pink Flowers' },
  { id: 7, name: 'Premium Joyful', price: '$16', category: 'Flower Bouquet' },
  { id: 8, name: 'Pink Flower Tree', price: '$18', oldPrice: '$21', category: 'Pink Flowers' },
  { id: 9, name: 'Red Rose Bouquet', price: '$16', category: 'Rose Bouquet' },
];

export default products.map((product) => ({
  ...product,
  image: getProductImage(product.id),
}));
